import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { GradientButton } from '../GradientButton';
import { theme } from '../../theme/theme';

describe('GradientButton', () => {
  it('renders the label text', () => {
    render(<GradientButton label="Start" onPress={jest.fn()} />);
    expect(screen.getByText('Start')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    render(<GradientButton label="Press me" onPress={onPress} />);
    fireEvent.press(screen.getByText('Press me'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('defaults to primary style with primary background', () => {
    const tree = render(<GradientButton label="Primary" onPress={jest.fn()} />);
    const json = tree.toJSON() as any;
    const styles = json.props.style;
    const flatStyle = Array.isArray(styles)
      ? Object.assign({}, ...styles.flat().filter(Boolean))
      : styles;
    expect(flatStyle.backgroundColor).toBe(theme.colors.primary);
  });

  it('applies secondary style when primary=false', () => {
    const tree = render(<GradientButton label="Secondary" onPress={jest.fn()} primary={false} />);
    const json = tree.toJSON() as any;
    const styles = json.props.style;
    const flatStyle = Array.isArray(styles)
      ? Object.assign({}, ...styles.flat().filter(Boolean))
      : styles;
    expect(flatStyle.borderWidth).toBe(1);
    expect(flatStyle.borderColor).toBe(theme.colors.border);
  });

  it('applies white text color for primary button', () => {
    const tree = render(<GradientButton label="White text" onPress={jest.fn()} primary />);
    const json = tree.toJSON() as any;
    const textEl = json.children[0];
    const textStyles = Array.isArray(textEl.props.style)
      ? Object.assign({}, ...textEl.props.style.flat().filter(Boolean))
      : textEl.props.style;
    expect(textStyles.color).toBe('#fff');
  });

  it('applies theme text color for secondary button', () => {
    const tree = render(<GradientButton label="Sec text" onPress={jest.fn()} primary={false} />);
    const json = tree.toJSON() as any;
    const textEl = json.children[0];
    const textStyles = Array.isArray(textEl.props.style)
      ? Object.assign({}, ...textEl.props.style.flat().filter(Boolean))
      : textEl.props.style;
    expect(textStyles.color).toBe(theme.colors.text);
  });

  it('calls onPress handler each time it is pressed', () => {
    const onPress = jest.fn();
    render(<GradientButton label="Multi" onPress={onPress} />);
    fireEvent.press(screen.getByText('Multi'));
    fireEvent.press(screen.getByText('Multi'));
    fireEvent.press(screen.getByText('Multi'));
    expect(onPress).toHaveBeenCalledTimes(3);
  });
});
