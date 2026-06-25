import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { theme } from '../theme/theme';

type GlassCardProps = {
  children: ReactNode;
  style?: object;
};

export function GlassCard({ children, style }: GlassCardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 }
  }
});
