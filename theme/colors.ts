/**
 * DigitalDetox — Calming Color Palette
 * Designed for mental well-being, focus, and reduced visual fatigue.
 * Built around soft greens, serene blues, and clean whites.
 */

export const colors = {
  // Primary & Accent (Calming Green & Serene Blue)
  primary: '#3A7D6B',        // Sage Eucalyptus — grounding, natural, calm
  primaryLight: '#E6F2EE',   // Soft Mint Mist — subtle highlights & active states
  primaryDark: '#26574A',    // Deep Forest — pressed states & high-contrast accents

  secondary: '#4A89AA',      // Serene Ocean Blue — clarity, breath, focus
  secondaryLight: '#E8F3F8', // Morning Sky — gentle info & secondary surfaces
  secondaryDark: '#2F627D',  // Deep Slate Blue — secondary pressed states

  // Neutrals & Whites
  white: '#FFFFFF',
  offWhite: '#F7FAF9',       // Soft Cloud — primary screen background
  surfaceAlt: '#EEF4F2',     // Pale Sage Tint — secondary background / inputs

  // Background Colours
  background: {
    primary: '#F7FAF9',      // Main app canvas (easy on the eyes)
    secondary: '#EEF4F2',    // Subtle section or grouped list background
    elevated: '#FFFFFF',     // Modals, bottom sheets, and floating headers
    overlay: 'rgba(26, 46, 42, 0.45)', // Softened dark-sage backdrop
  },

  // Card Colours
  card: {
    default: '#FFFFFF',      // Clean white card surface
    tintedGreen: '#EFF7F4',  // Calm / Mindfulness / Focus session card
    tintedBlue: '#EFF6FA',   // Screen-time / Analytics / Breathing card
    border: '#DCE8E4',       // Hairline border for subtle definition
  },

  // Text Colours
  text: {
    primary: '#1A2E2A',      // Deep Pine Charcoal — softer than pure black
    secondary: '#526B65',    // Muted Sage Gray — subtitles & descriptions
    muted: '#849B95',        // Soft Mist — placeholders & timestamps
    inverse: '#FFFFFF',      // Text on primary/secondary filled buttons
    accent: '#3A7D6B',       // Interactive links & highlighted stats
  },

  // Semantic & Status Colours (softened for mental well-being)
  status: {
    success: '#4CAF82',      // Gentle Emerald — goals met, streaks
    successBg: '#E9F7F0',
    warning: '#E09F5A',      // Warm Amber — gentle screen-time nudge
    warningBg: '#FDF4EA',
    error: '#D96B6B',        // Soft Coral — limit reached (non-alarming)
    errorBg: '#FBEFEF',
    info: '#4A89AA',         // Serene Blue — tips & insights
    infoBg: '#E8F3F8',
  },

  // Dividers & Borders
  border: {
    light: '#E6EFEC',
    medium: '#CFE0DA',
    focus: '#3A7D6B',
  },
} as const;

export type Colors = typeof colors;
