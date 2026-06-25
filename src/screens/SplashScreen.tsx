import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';

export function SplashScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.page}>
      <View style={styles.glow} />
      <View style={styles.brandRow}>
        <Image source={require('../../assets/crowdpin-icon.png')} style={styles.logo} />
        <Text style={styles.brand}>CROWDPIN</Text>
      </View>
      <View style={styles.hero}>
        <Text style={styles.kicker}>YOUR WAY BACK</Text>
        <Text style={styles.title}>Lose the crowd.{`\n`}Not your people.</Text>
        <Text style={styles.subtitle}>
          Save your exact spot, step away, and follow a live signal back to your crew.
        </Text>
      </View>
      <View>
        <View style={styles.connection}><View style={styles.statusDot} /><Text style={styles.connectionText}>Nearby mesh ready</Text></View>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Group' as never)}>
          <Text style={styles.buttonText}>Get started</Text><Text style={styles.arrow}>→</Text>
        </Pressable>
        <Text style={styles.privacy}>No account. No tracking after the show.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, paddingTop: 56, paddingBottom: 34, backgroundColor: theme.colors.background, justifyContent: 'space-between', overflow: 'hidden' },
  glow: { position: 'absolute', width: 420, height: 420, borderRadius: 210, backgroundColor: 'rgba(118,77,255,.18)', top: 110, right: -210 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 34, height: 34, borderRadius: 10 },
  brand: { color: theme.colors.text, letterSpacing: 2.4, fontSize: 13, fontWeight: '800' },
  hero: { marginTop: 36 },
  kicker: { color: theme.colors.accent, fontWeight: '800', letterSpacing: 2, fontSize: 12, marginBottom: 16 },
  title: { color: theme.colors.text, fontSize: 48, lineHeight: 52, fontWeight: '900', letterSpacing: -1.6 },
  subtitle: { color: theme.colors.textSubtle, fontSize: 17, lineHeight: 26, marginTop: 22, maxWidth: 350 },
  connection: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 16 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: theme.colors.accent },
  connectionText: { color: theme.colors.textSubtle, fontSize: 12 },
  button: { height: 60, paddingHorizontal: 24, borderRadius: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: theme.colors.primary },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  arrow: { color: '#fff', fontSize: 24 },
  privacy: { textAlign: 'center', color: 'rgba(255,255,255,.42)', fontSize: 11, marginTop: 14 }
});
