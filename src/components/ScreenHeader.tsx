import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '../theme/theme';

type ScreenHeaderProps = {
  title: string;
  eyebrow?: string;
  style?: ViewStyle;
};

export function ScreenHeader({ title, eyebrow, style }: ScreenHeaderProps) {
  return (
    <View style={[styles.header, style]}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 20,
    marginBottom: 22
  },
  eyebrow: {
    color: theme.colors.accent,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10
  },
  title: {
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: '800',
    lineHeight: 40
  }
});
