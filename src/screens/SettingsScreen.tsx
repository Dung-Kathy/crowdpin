import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme/theme';

export function SettingsScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Emergency mode</Text>
      <Text style={styles.subtitle}>Send your location, direction, and battery status to the group instantly.</Text>
      <View style={styles.alertCard}>
        <Text style={styles.alertTitle}>SOS ready</Text>
        <Text style={styles.alertText}>Beacon and alert gesture will notify nearby friends and group members.</Text>
      </View>
      <Pressable style={styles.sosButton} onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch((error: unknown) => console.warn('CrowdPin: haptic feedback failed:', error))}>
        <Text style={styles.sosText}>Send SOS</Text>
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
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.border,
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
  },
  sosButton: {
    paddingVertical: 18,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.danger,
    alignItems: 'center'
  },
  sosText: {
    color: '#fff',
    fontWeight: '700'
  }
});
