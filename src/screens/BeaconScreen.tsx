import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme/theme';

export function BeaconScreen() {
  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>I'M HERE</Text>
        <Text style={styles.subtitle}>Your group will see your flashing beacon and directional pulse.</Text>
      </View>
      <View style={styles.beaconCard}>
        <View style={styles.pulse} />
        <Text style={styles.avatar}>🎧</Text>
        <Text style={styles.name}>You are glowing</Text>
      </View>
      <View style={styles.statsCard}>
        <Text style={styles.statsLabel}>Active signals</Text>
        <Text style={styles.statsValue}>Flashing avatar · Beacon pulse · Vibration alert</Text>
      </View>
      <Pressable style={styles.deactivateButton} onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch((error: unknown) => console.warn('CrowdPin: haptic feedback failed:', error))}>
        <Text style={styles.deactivateText}>Stop beacon</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 24,
    backgroundColor: theme.colors.background
  },
  header: {
    marginTop: 20,
    marginBottom: 26
  },
  title: {
    color: theme.colors.text,
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 10
  },
  subtitle: {
    color: theme.colors.textSubtle,
    fontSize: 16,
    lineHeight: 24
  },
  beaconCard: {
    marginTop: 24,
    height: 260,
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.border,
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
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.surface,
    padding: 22,
    borderWidth: 1,
    borderColor: theme.colors.border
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
    marginTop: 28,
    paddingVertical: 18,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.danger,
    alignItems: 'center'
  },
  deactivateText: {
    color: '#fff',
    fontWeight: '700'
  }
});
