import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';
import { ScreenLayout } from '../components/ScreenLayout';
import { ScreenHeader } from '../components/ScreenHeader';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';

export function GroupScreen() {
  const navigation = useNavigation();

  return (
    <ScreenLayout>
      <ScreenHeader eyebrow="Create or join a group" title="Set the pit, save the spot, stay together." />
      <ScrollView contentContainerStyle={styles.content}>
        <GlassCard style={styles.card}>
          <Text style={styles.cardLabel}>Your nickname</Text>
          <TextInput style={styles.input} placeholder="Night Rider" placeholderTextColor="rgba(255,255,255,0.4)" />
        </GlassCard>
        <GlassCard style={styles.card}>
          <Text style={styles.cardLabel}>Group name</Text>
          <TextInput style={styles.input} placeholder="Fosse Crew" placeholderTextColor="rgba(255,255,255,0.4)" />
        </GlassCard>
        <GlassCard style={styles.card}>
          <Text style={styles.cardLabel}>Invite code</Text>
          <TextInput style={styles.input} placeholder="A1B2C3" placeholderTextColor="rgba(255,255,255,0.4)" />
        </GlassCard>
        <GradientButton
          label="Create group"
          onPress={() => navigation.navigate('Venue' as never)}
          style={styles.primaryButton}
        />
        <GradientButton
          label="Join existing group"
          variant="secondary"
          onPress={() => navigation.navigate('Venue' as never)}
          style={styles.secondaryButton}
        />
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 40
  },
  card: {
    marginBottom: 16,
    padding: 18
  },
  cardLabel: {
    color: theme.colors.textSubtle,
    marginBottom: 10
  },
  input: {
    color: theme.colors.text,
    fontSize: 16,
    paddingVertical: 10
  },
  primaryButton: {
    marginTop: 20
  },
  secondaryButton: {
    marginTop: 14
  }
});
