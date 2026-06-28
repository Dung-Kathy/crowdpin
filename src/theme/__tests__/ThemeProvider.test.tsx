import React from 'react';
import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { ThemeProvider } from '../ThemeProvider';
import { theme } from '../theme';

describe('ThemeProvider', () => {
  it('renders children', () => {
    render(
      <ThemeProvider>
        <Text>Hello CrowdPin</Text>
      </ThemeProvider>
    );
    expect(screen.getByText('Hello CrowdPin')).toBeTruthy();
  });

  it('wraps children in a View with theme background color', () => {
    const tree = render(
      <ThemeProvider>
        <Text>Themed child</Text>
      </ThemeProvider>
    );
    const json = tree.toJSON() as any;
    expect(json.type).toBe('View');
    expect(json.props.style).toEqual(
      expect.objectContaining({
        flex: 1,
        backgroundColor: theme.colors.background,
      })
    );
  });

  it('renders multiple children', () => {
    render(
      <ThemeProvider>
        <Text>A</Text>
        <Text>B</Text>
      </ThemeProvider>
    );
    expect(screen.getByText('A')).toBeTruthy();
    expect(screen.getByText('B')).toBeTruthy();
  });
});
