import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';

export function GroupScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.smallTitle}>Create or join a group</Text>
        <Text style={styles.title}>Set the pit, save the spot, stay together.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Your nickname</Text>
          <TextInput style={styles.input} placeholder="Night Rider" placeholderTextColor="rgba(255,255,255,0.4)" />
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Group name</Text>
          <TextInput style={styles.input} placeholder="Fosse Crew" placeholderTextColor="rgba(255,255,255,0.4)" />
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Invite code</Text>
          <TextInput style={styles.input} placeholder="A1B2C3" placeholderTextColor="rgba(255,255,255,0.4)" />
        </View>
        <Pressable style={styles.primaryButton} onPress={() => navigation.navigate('Venue' as never)}>
          <Text style={styles.buttonText}>Create group</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => navigation.navigate('Venue' as never)}>
          <Text style={styles.secondaryText}>Join existing group</Text>
        </Pressable>
      </ScrollView>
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
    marginBottom: 18
  },
  smallTitle: {
    color: theme.colors.accent,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 10
  },
  title: {
    color: theme.colors.text,
    fontSize: 34,
    fontWeight: '800',
    lineHeight: 42
  },
  content: {
    paddingBottom: 40
  },
  card: {
    marginBottom: 16,
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.border,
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
    marginTop: 20,
    paddingVertical: 18,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.primary,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700'
  },
  secondaryButton: {
    marginTop: 14,
    paddingVertical: 18,
    borderRadius: theme.radii.pill,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center'
  },
  secondaryText: {
    color: theme.colors.text
  }
});