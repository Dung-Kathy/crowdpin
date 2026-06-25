import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';

const venues = [
  { name: 'Nebula Stage', location: 'Main floor', tag: 'pop' },
  { name: 'Solar Garden', location: 'Lounge', tag: 'chill' },
  { name: 'Pulse Arena', location: 'Center pit', tag: 'main' }
];

export function VenueScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.smallTitle}>Choose your venue</Text>
        <Text style={styles.title}>Pick the concert location to anchor your group.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list}>
        {venues.map((venue) => (
          <Pressable key={venue.name} style={styles.card} onPress={() => navigation.navigate('LiveMap' as never)}>
            <View>
              <Text style={styles.venueName}>{venue.name}</Text>
              <Text style={styles.venueMeta}>{venue.location}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{venue.tag.toUpperCase()}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: 24
  },
  header: {
    marginTop: 20,
    marginBottom: 22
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
  list: {
    paddingBottom: 40
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 22,
    borderRadius: theme.radii.lg,
    backgroundColor: theme.colors.glass,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 16
  },
  venueName: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4
  },
  venueMeta: {
    color: theme.colors.textSubtle,
    fontSize: 14
  },
  badge: {
    backgroundColor: 'rgba(124,92,255,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.radii.pill
  },
  badgeText: {
    color: theme.colors.primary,
    fontWeight: '700'
  }
});