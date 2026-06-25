import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';

export function GuideBackScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.smallTitle}>Navigation mode</Text>
        <Text style={styles.title}>Walk toward your friends with human guidance.</Text>
      </View>
      <View style={styles.directionCard}>
        <Text style={styles.directionLabel}>Current instruction</Text>
        <Text style={styles.directionText}>← Turn left toward the left screen</Text>
        <Text style={styles.distanceText}>12 meters away</Text>
      </View>
      <View style={styles.landmarkCard}>
        <Text style={styles.landmarkTitle}>Landmark</Text>
        <Text style={styles.landmarkText}>Pass the sound booth, then head for the flashing screen.</Text>
      </View>
      <View style={styles.actionsRow}>
        <Pressable style={styles.helpButton} onPress={() => navigation.navigate('LiveMap' as never)}>
          <Text style={styles.helpText}>Back to map</Text>
        </Pressable>
        <Pressable style={styles.sosButton} onPress={() => navigation.navigate('Settings' as never)}>
          <Text style={styles.sosText}>SOS</Text>
        </Pressable>
      </View>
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
  smallTitle: {
    color: theme.colors.accent,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10
  },
  title: {
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: '800',
    lineHeight: 40
  },
  directionCard: {
    borderRadius: theme.radii.lg,
    padding: 24,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.border,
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
    borderRadius: theme.radii.lg,
    padding: 22,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: theme.colors.border,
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
    paddingVertical: 18,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    marginRight: 12
  },
  helpText: {
    color: '#fff',
    fontWeight: '700'
  },
  sosButton: {
    width: 120,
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