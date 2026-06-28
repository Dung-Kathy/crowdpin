import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';
import { ScreenLayout } from '../components/ScreenLayout';
import { ScreenHeader } from '../components/ScreenHeader';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';

export function GuideBackScreen() {
  const navigation = useNavigation();

  return (
    <ScreenLayout>
      <ScreenHeader eyebrow="Navigation mode" title="Walk toward your friends with human guidance." />
      <GlassCard style={styles.directionCard}>
        <Text style={styles.directionLabel}>Current instruction</Text>
        <Text style={styles.directionText}>← Turn left toward the left screen</Text>
        <Text style={styles.distanceText}>12 meters away</Text>
      </GlassCard>
      <GlassCard style={styles.landmarkCard}>
        <Text style={styles.landmarkTitle}>Landmark</Text>
        <Text style={styles.landmarkText}>Pass the sound booth, then head for the flashing screen.</Text>
      </GlassCard>
      <View style={styles.actionsRow}>
        <GradientButton
          label="Back to map"
          onPress={() => navigation.navigate('LiveMap' as never)}
          style={styles.helpButton}
        />
        <GradientButton
          label="SOS"
          variant="danger"
          onPress={() => navigation.navigate('Settings' as never)}
          style={styles.sosButton}
        />
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  directionCard: {
    padding: 24,
    marginBottom: 18
  },
  directionLabel: {
    color: theme.colors.textSubtle,
    marginBottom: 12
  },
  directionText: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 10,
    lineHeight: 36
  },
  distanceText: {
    color: theme.colors.accent,
    fontWeight: '700'
  },
  landmarkCard: {
    padding: 22,
    backgroundColor: '#0F172A',
    marginBottom: 28
  },
  landmarkTitle: {
    color: theme.colors.textSubtle,
    marginBottom: 10
  },
  landmarkText: {
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 24
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  helpButton: {
    flex: 1,
    marginRight: 12
  },
  sosButton: {
    width: 120
  }
});
