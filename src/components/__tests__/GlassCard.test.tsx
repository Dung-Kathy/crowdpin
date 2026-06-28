import React from 'react';
import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';
import { GlassCard } from '../GlassCard';

describe('GlassCard', () => {
  it('renders children content', () => {
    render(
      <GlassCard>
        <Text>Test content</Text>
      </GlassCard>
    );
    expect(screen.getByText('Test content')).toBeTruthy();
  });

  it('renders multiple children', () => {
    render(
      <GlassCard>
        <Text>First</Text>
        <Text>Second</Text>
      </GlassCard>
    );
    expect(screen.getByText('First')).toBeTruthy();
    expect(screen.getByText('Second')).toBeTruthy();
  });

  it('renders as a View wrapper around its children', () => {
    const tree = render(
      <GlassCard>
        <Text>Inside</Text>
      </GlassCard>
    );
    const json = tree.toJSON();
    expect(json).not.toBeNull();
    expect((json as any).type).toBe('View');
    expect((json as any).children).toBeDefined();
  });

  it('applies card styles including border and shadow', () => {
    const tree = render(
      <GlassCard>
        <Text>Styled</Text>
      </GlassCard>
    );
    const json = tree.toJSON() as any;
    const style = Array.isArray(json.props.style)
      ? Object.assign({}, ...json.props.style.filter(Boolean))
      : json.props.style;
    expect(style.borderWidth).toBe(1);
    expect(style.shadowOpacity).toBe(0.16);
    expect(style.shadowRadius).toBe(24);
  });

  it('merges custom style prop', () => {
    const tree = render(
      <GlassCard style={{ padding: 42 }}>
        <Text>Custom</Text>
      </GlassCard>
    );
    const json = tree.toJSON() as any;
    const styles = json.props.style;
    expect(Array.isArray(styles)).toBe(true);
    const flatStyle = Object.assign({}, ...styles.filter(Boolean));
    expect(flatStyle.padding).toBe(42);
  });
});
