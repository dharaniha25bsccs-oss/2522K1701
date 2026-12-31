/**
 * DigitalDetox — Reusable Component & Layout Styles
 */

import { StyleSheet } from 'react-native';
import { colors } from './colors';
import { spacing, borderRadius, shadows } from './spacing';
import { typography } from './typography';

export const reusableStyles = StyleSheet.create({
  // Screen & Layout Containers
  screen: {
    flex: 1,
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.screenPadding,
  },
  section: {
    marginBottom: spacing.sectionGap,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Cards
  card: {
    backgroundColor: colors.card.default,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.card.border,
    ...shadows.sm,
  },
  cardElevated: {
    backgroundColor: colors.card.default,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.md,
  },
  cardCalmGreen: {
    backgroundColor: colors.card.tintedGreen,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primaryLight,
  },
  cardSereneBlue: {
    backgroundColor: colors.card.tintedBlue,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.secondaryLight,
  },

  // Buttons
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  buttonPrimaryText: {
    ...typography.button,
    color: colors.text.inverse,
  },
  buttonSecondary: {
    backgroundColor: colors.secondaryLight,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondaryText: {
    ...typography.button,
    color: colors.secondaryDark,
  },
  buttonGhost: {
    backgroundColor: 'transparent',
    borderRadius: borderRadius.full,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonGhostText: {
    ...typography.button,
    color: colors.primary,
  },

  // Inputs
  input: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    ...typography.body,
  },

  // Badges & Pills
  pillGreen: {
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.sm,
    alignSelf: 'flex-start',
  },
  pillBlue: {
    backgroundColor: colors.secondaryLight,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.sm,
    alignSelf: 'flex-start',
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: colors.border.light,
    marginVertical: spacing.md,
  },
});
