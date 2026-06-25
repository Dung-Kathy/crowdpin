import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { theme } from '../theme/theme';

type GradientButtonProps = {
  label: string;
  onPress: () => void;
  primary?: boolean;
};

export function GradientButton({ label, onPress, primary = true }: GradientButtonProps) {
  return (
    <Pressable style={[styles.button, primary ? styles.primary : styles.secondary]} onPress={onPress}>
      <Text style={[styles.label, primary ? styles.primaryText : styles.secondaryText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    borderRadius: theme.radii.pill,
    alignItems: 'center',
    justifyContent: 'center'
  },
  primary: {
    backgroundColor: theme.colors.primary
  },
  secondary: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: theme.colors.border
  },
  label: {
    fontWeight: '700'
  },
  primaryText: {
    color: '#fff'
  },
  secondaryText: {
    color: theme.colors.text
  }
});
