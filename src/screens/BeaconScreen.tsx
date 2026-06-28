import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';
import { ScreenLayout } from '../components/ScreenLayout';
import { ScreenHeader } from '../components/ScreenHeader';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';
import { triggerSuccess } from '../lib/haptics';

export function BeaconScreen() {
  return (
    <ScreenLayout>
      <ScreenHeader title="I'M HERE" />
      <Text style={styles.subtitle}>Your group will see your flashing beacon and directional pulse.</Text>
      <GlassCard style={styles.beaconCard}>
        <View style={styles.pulse} />
        <Text style={styles.avatar}>🎧</Text>
        <Text style={styles.name}>You are glowing</Text>
      </GlassCard>
      <GlassCard style={styles.statsCard}>
        <Text style={styles.statsLabel}>Active signals</Text>
        <Text style={styles.statsValue}>Flashing avatar · Beacon pulse · Vibration alert</Text>
      </GlassCard>
      <GradientButton
        label="Stop beacon"
        variant="danger"
        style={styles.deactivateButton}
        onPress={() => triggerSuccess()}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    color: theme.colors.textSubtle,
    fontSize: 16,
    lineHeight: 24,
    marginTop: -10,
    marginBottom: 20
  },
  beaconCard: {
    marginTop: 24,
    height: 260,
    justifyContent: 'center',
    alignItems: 'center'
  },
  pulse: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(30,215,96,0.18)'
  },
  avatar: {
    fontSize: 72,
    zIndex: 1,
    marginBottom: 18
  },
  name: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '800',
    zIndex: 1
  },
  statsCard: {
    marginTop: 24,
    backgroundColor: theme.colors.surface,
    padding: 22
  },
  statsLabel: {
    color: theme.colors.textSubtle,
    marginBottom: 10
  },
  statsValue: {
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 24
  },
  deactivateButton: {
    marginTop: 28
  }
});
