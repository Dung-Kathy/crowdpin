import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';
import { ScreenLayout } from '../components/ScreenLayout';
import { ScreenHeader } from '../components/ScreenHeader';
import { GlassCard } from '../components/GlassCard';

const venues = [
  { name: 'Nebula Stage', location: 'Main floor', tag: 'pop' },
  { name: 'Solar Garden', location: 'Lounge', tag: 'chill' },
  { name: 'Pulse Arena', location: 'Center pit', tag: 'main' }
];

export function VenueScreen() {
  const navigation = useNavigation();

  return (
    <ScreenLayout>
      <ScreenHeader eyebrow="Choose your venue" title="Pick the concert location to anchor your group." />
      <ScrollView contentContainerStyle={styles.list}>
        {venues.map((venue) => (
          <Pressable key={venue.name} onPress={() => navigation.navigate('LiveMap' as never)}>
            <GlassCard style={styles.card}>
              <View>
                <Text style={styles.venueName}>{venue.name}</Text>
                <Text style={styles.venueMeta}>{venue.location}</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{venue.tag.toUpperCase()}</Text>
              </View>
            </GlassCard>
          </Pressable>
        ))}
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: 40
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 22,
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
