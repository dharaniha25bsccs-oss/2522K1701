import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import theme from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  style?: ViewStyle;
}

/**
 * Reusable themed button component supporting primary, secondary, and ghost variants.
 */
export const AppButton: React.FC<AppButtonProps> = ({
  title,
  variant = 'primary',
  style,
  disabled,
  ...rest
}) => {
  const containerStyle =
    variant === 'primary'
      ? styles.primary
      : variant === 'secondary'
      ? styles.secondary
      : styles.ghost;

  const textStyle =
    variant === 'primary'
      ? styles.primaryText
      : variant === 'secondary'
      ? styles.secondaryText
      : styles.ghostText;

  return (
    <TouchableOpacity
      style={[containerStyle, disabled && styles.disabled, style]}
      activeOpacity={0.85}
      disabled={disabled}
      {...rest}
    >
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  primary: {
    ...theme.styles.buttonPrimary,
    paddingVertical: theme.spacing.md,
  },
  primaryText: {
    ...theme.styles.buttonPrimaryText,
  },
  secondary: {
    ...theme.styles.buttonSecondary,
    paddingVertical: theme.spacing.md,
  },
  secondaryText: {
    ...theme.styles.buttonSecondaryText,
  },
  ghost: {
    ...theme.styles.buttonGhost,
  },
  ghostText: {
    ...theme.styles.buttonGhostText,
  },
  disabled: {
    opacity: 0.55,
  },
});

export default AppButton;
