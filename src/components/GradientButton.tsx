import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { theme } from '../theme/theme';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

type GradientButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  style?: ViewStyle;
};

export function GradientButton({ label, onPress, variant = 'primary', style }: GradientButtonProps) {
  return (
    <Pressable style={[styles.button, variantStyles[variant], style]} onPress={onPress}>
      <Text style={[styles.label, variant === 'secondary' ? styles.secondaryText : styles.lightText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const variantStyles: Record<ButtonVariant, ViewStyle> = {
  primary: { backgroundColor: theme.colors.primary },
  secondary: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  danger: { backgroundColor: theme.colors.danger }
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    borderRadius: theme.radii.pill,
    alignItems: 'center',
    justifyContent: 'center'
  },
  label: {
    fontWeight: '700'
  },
  lightText: {
    color: '#fff'
  },
  secondaryText: {
    color: theme.colors.text
  }
});
