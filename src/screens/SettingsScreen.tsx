import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { theme } from '../theme/theme';
import { ScreenLayout } from '../components/ScreenLayout';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';
import { triggerError } from '../lib/haptics';

export function SettingsScreen() {
  return (
    <ScreenLayout>
      <Text style={styles.title}>Emergency mode</Text>
      <Text style={styles.subtitle}>Send your location, direction, and battery status to the group instantly.</Text>
      <GlassCard style={styles.alertCard}>
        <Text style={styles.alertTitle}>SOS ready</Text>
        <Text style={styles.alertText}>Beacon and alert gesture will notify nearby friends and group members.</Text>
      </GlassCard>
      <GradientButton label="Send SOS" variant="danger" onPress={() => triggerError()} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: '800',
    marginTop: 20,
    marginBottom: 12
  },
  subtitle: {
    color: theme.colors.textSubtle,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30
  },
  alertCard: {
    padding: 24,
    marginBottom: 18
  },
  alertTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10
  },
  alertText: {
    color: theme.colors.textSubtle,
    lineHeight: 22
  }
});
