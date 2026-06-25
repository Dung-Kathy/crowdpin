import React, { ReactNode } from 'react';
import { View } from 'react-native';
import { theme } from './theme';

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  return <View style={{ flex: 1, backgroundColor: theme.colors.background }}>{children}</View>;
}
