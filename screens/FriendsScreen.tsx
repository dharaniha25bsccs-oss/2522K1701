import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Friends'>;

interface GroupChallenge {
  id: string;
  title: string;
  participants: number;
  joined: boolean;
}

interface LeaderboardEntry {
  id: string;
  name: string;
  completedChallenges: number;
  points: number;
  isCurrentUser?: boolean;
}

const INITIAL_GROUP_CHALLENGES: GroupChallenge[] = [
  {
    id: 'weekend-unplug',
    title: 'Weekend Unplug (4h/day)',
    participants: 12,
    joined: true,
  },
  {
    id: 'reading-club',
    title: 'Evening Reading Club',
    participants: 8,
    joined: false,
  },
];

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', name: 'Maya Lin', completedChallenges: 14, points: 520 },
  {
    id: '2',
    name: 'You',
    completedChallenges: 11,
    points: 410,
    isCurrentUser: true,
  },
  { id: '3', name: 'Liam Patel', completedChallenges: 9, points: 340 },
  { id: '4', name: 'Sofia Chen', completedChallenges: 7, points: 260 },
];

/**
 * MindfulMe — Friends & Group Challenges Screen
 * Invite friends, join group detox challenges, and compare progress on a leaderboard.
 */
export const FriendsScreen: React.FC<Props> = () => {
  const { user } = useAuth();
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteFeedback, setInviteFeedback] = useState<string | null>(null);
  const [groupChallenges, setGroupChallenges] = useState<GroupChallenge[]>(
    INITIAL_GROUP_CHALLENGES
  );

  const handleInvite = () => {
    const trimmed = inviteEmail.trim();
    if (!trimmed) return;
    setInviteFeedback(`Invitation sent to ${trimmed}!`);
    setInviteEmail('');
  };

  const toggleGroupChallenge = (id: string) => {
    setGroupChallenges((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              joined: !item.joined,
              participants: item.joined
                ? item.participants - 1
                : item.participants + 1,
            }
          : item
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Invite Friends */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Invite Friends</Text>
          <Text style={styles.sectionSubtitle}>
            Detoxing together makes mindful habits stick.
          </Text>
          <View style={styles.inviteRow}>
            <TextInput
              style={styles.inviteInput}
              placeholder="Friend's email address"
              placeholderTextColor={theme.colors.text.muted}
              value={inviteEmail}
              onChangeText={setInviteEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.inviteButton} onPress={handleInvite}>
              <Text style={styles.inviteButtonText}>Invite</Text>
            </TouchableOpacity>
          </View>
          {!!inviteFeedback && (
            <Text style={styles.feedbackText}>{inviteFeedback}</Text>
          )}
        </View>

        {/* Group Detox Challenges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Group Detox Challenges</Text>
          <View style={styles.list}>
            {groupChallenges.map((challenge) => (
              <View key={challenge.id} style={styles.card}>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{challenge.title}</Text>
                  <Text style={styles.cardSubtitle}>
                    {challenge.participants} friends participating
                  </Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.joinButton,
                    challenge.joined && styles.joinButtonActive,
                  ]}
                  onPress={() => toggleGroupChallenge(challenge.id)}
                >
                  <Text
                    style={[
                      styles.joinButtonText,
                      challenge.joined && styles.joinButtonTextActive,
                    ]}
                  >
                    {challenge.joined ? 'Joined ✓' : 'Join'}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Leaderboard */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Friends Leaderboard</Text>
          <View style={styles.list}>
            {INITIAL_LEADERBOARD.map((entry, index) => (
              <View
                key={entry.id}
                style={[
                  styles.leaderCard,
                  entry.isCurrentUser && theme.styles.cardCalmGreen,
                ]}
              >
                <View style={styles.rankBadge}>
                  <Text style={styles.rankText}>#{index + 1}</Text>
                </View>
                <View style={styles.leaderInfo}>
                  <Text style={styles.leaderName}>
                    {entry.isCurrentUser ? user?.name ?? 'You' : entry.name}
                  </Text>
                  <Text style={styles.leaderStats}>
                    {entry.completedChallenges} challenges completed
                  </Text>
                </View>
                <Text style={styles.leaderPoints}>{entry.points} pts</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPadding,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.xxs,
  },
  sectionSubtitle: {
    ...theme.typography.bodySecondary,
    marginBottom: theme.spacing.sm,
  },
  inviteRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  inviteInput: {
    ...theme.styles.input,
    flex: 1,
  },
  inviteButton: {
    ...theme.styles.buttonPrimary,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  inviteButtonText: {
    ...theme.styles.buttonPrimaryText,
  },
  feedbackText: {
    ...theme.typography.caption,
    color: theme.colors.status.success,
    marginTop: theme.spacing.xs,
    fontWeight: theme.fontWeights.semibold,
  },
  list: {
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xs,
  },
  card: {
    ...theme.styles.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardInfo: {
    flex: 1,
    paddingRight: theme.spacing.sm,
  },
  cardTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xxs,
  },
  cardSubtitle: {
    ...theme.typography.caption,
  },
  joinButton: {
    ...theme.styles.buttonSecondary,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
  },
  joinButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  joinButtonText: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
    fontWeight: theme.fontWeights.semibold,
  },
  joinButtonTextActive: {
    color: theme.colors.white,
  },
  leaderCard: {
    ...theme.styles.card,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankBadge: {
    width: 34,
    height: 34,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  rankText: {
    ...theme.typography.caption,
    color: theme.colors.secondaryDark,
    fontWeight: theme.fontWeights.bold,
  },
  leaderInfo: {
    flex: 1,
  },
  leaderName: {
    ...theme.typography.h3,
  },
  leaderStats: {
    ...theme.typography.caption,
  },
  leaderPoints: {
    ...theme.typography.h3,
    color: theme.colors.primary,
  },
});

export default FriendsScreen;
