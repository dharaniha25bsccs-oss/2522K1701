import assert from 'assert';
import {
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from '../utils/validation';
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../services/authService';
import {
  calculateTotalMinutes,
  formatHoursMinutes,
  getInitialScreenTime,
} from '../services/screenTimeService';
import {
  isWithinBlockingHours,
  parseTimeToMinutes,
} from '../services/appBlockingService';
import { generateRecommendations } from '../services/recommendationService';
import {
  getUserRecords,
  saveUserProfile,
  saveUserRecord,
} from '../services/databaseService';

async function runTests() {
  // 1. Form Validation Tests
  assert.strictEqual(validateEmail(''), 'Email address is required.');
  assert.strictEqual(
    validateEmail('invalid-email'),
    'Please enter a valid email address.'
  );
  assert.strictEqual(validateEmail('alex@mindfulme.app'), undefined);

  assert.strictEqual(validatePassword('123'), 'Password must be at least 6 characters.');
  assert.strictEqual(validatePassword('secret123'), undefined);

  assert.strictEqual(validateName('   '), 'Full name is required.');
  assert.strictEqual(validateName('Alex Rivera'), undefined);

  assert.strictEqual(
    validateConfirmPassword('secret123', 'different'),
    'Passwords do not match.'
  );
  assert.strictEqual(validateConfirmPassword('secret123', 'secret123'), undefined);

  // 2. Authentication Tests (Registration, Login, Logout, Error Handling)
  const user = await registerUser({
    name: 'Alex Rivera',
    email: 'alex@mindfulme.app',
    password: 'password123',
  });
  assert.strictEqual(user.email, 'alex@mindfulme.app');
  assert.strictEqual((await getCurrentUser())?.name, 'Alex Rivera');

  await assert.rejects(
    () =>
      registerUser({
        name: 'Alex Duplicate',
        email: 'alex@mindfulme.app',
        password: 'password123',
      }),
    /already exists/
  );

  await logoutUser();
  assert.strictEqual(await getCurrentUser(), null);

  await assert.rejects(
    () => loginUser('alex@mindfulme.app', 'wrongpass'),
    /Invalid email or password/
  );

  const loggedIn = await loginUser('alex@mindfulme.app', 'password123');
  assert.strictEqual(loggedIn.email, 'alex@mindfulme.app');

  // 3. Screen-Time Tracking Tests
  assert.strictEqual(formatHoursMinutes(105), '1h 45m');
  assert.strictEqual(formatHoursMinutes(60), '1h 00m');
  const initialScreenTime = getInitialScreenTime();
  assert.strictEqual(
    calculateTotalMinutes(initialScreenTime.apps),
    initialScreenTime.totalMinutes
  );

  // 4. App Blocking Schedule Tests
  assert.strictEqual(parseTimeToMinutes('22:30'), 1350);
  const nightTime = new Date(2026, 0, 1, 23, 15);
  assert.strictEqual(isWithinBlockingHours('22:00', '07:00', nightTime), true);
  const midday = new Date(2026, 0, 1, 13, 0);
  assert.strictEqual(isWithinBlockingHours('22:00', '07:00', midday), false);

  // 5. Personal Recommendations Tests
  const recs = generateRecommendations({
    avgScreenHours: 2.5,
    topDistractingApp: 'Instagram',
    recentMood: 'Stressed',
    avgSleepHours: 6.8,
  });
  assert.ok(recs.length >= 3);

  // 6. Database Service Privacy Guard Tests
  await assert.rejects(
    () => saveUserProfile('', { name: 'Test', email: 'test@example.com' }),
    /Authenticated userId is required/
  );
  await assert.rejects(
    () => saveUserRecord('', 'moodEntries', 'm1', { mood: 'Calm' }),
    /Authenticated userId is required/
  );
  await assert.rejects(
    () => getUserRecords('', 'sleepRecords'),
    /Authenticated userId is required/
  );

  console.log('All MindfulMe feature tests passed!');
}

runTests().catch((err) => {
  console.error('Test failed:', err);
  process.exit(1);
});
