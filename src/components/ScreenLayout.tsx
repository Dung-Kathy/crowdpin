import React, { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { theme } from '../theme/theme';

type ScreenLayoutProps = {
  children: ReactNode;
  style?: ViewStyle;
};

export function ScreenLayout({ children, style }: ScreenLayoutProps) {
  return <View style={[styles.page, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 24,
    backgroundColor: theme.colors.background
  }
});
