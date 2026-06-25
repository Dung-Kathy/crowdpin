import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';

const Pin = ({ label, emoji, style }: { label: string; emoji: string; style: object }) => (
  <View style={[styles.pinWrap, style]}><View style={styles.pin}><Text>{emoji}</Text></View><Text style={styles.pinLabel}>{label}</Text></View>
);

export function LiveMapScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <View><Text style={styles.eyebrow}>PULSE ARENA</Text><Text style={styles.heading}>Fosse Crew</Text></View>
        <View style={styles.online}><View style={styles.onlineDot} /><Text style={styles.onlineText}>Mesh · 4</Text></View>
      </View>
      <View style={styles.map}>
        <View style={styles.stage}><Text style={styles.stageText}>STAGE</Text><View style={styles.stageLine} /></View>
        <View style={[styles.heat, styles.heatOne]} /><View style={[styles.heat, styles.heatTwo]} />
        <View style={styles.leftScreen}><Text style={styles.landmark}>▣ LEFT SCREEN</Text></View>
        <View style={styles.soundBooth}><Text style={styles.landmark}>SOUND BOOTH</Text></View>
        <Text style={styles.bar}>BAR</Text><Text style={styles.toilets}>WC</Text>
        <Pin emoji="🎧" label="Mia" style={{ top: '37%', left: '57%' }} />
        <Pin emoji="⚡" label="Noah" style={{ top: '49%', left: '43%' }} />
        <Pin emoji="🪩" label="Léa" style={{ top: '41%', left: '34%' }} />
        <View style={styles.route} /><View style={styles.you}><View style={styles.youCore} /></View>
        <View style={styles.legend}><View style={styles.easy} /><Text style={styles.legendText}>Easy</Text><View style={styles.busy} /><Text style={styles.legendText}>Busy</Text></View>
      </View>
      <View style={styles.routeCard}>
        <View style={styles.routeIcon}><Text style={styles.routeArrow}>↖</Text></View>
        <View style={styles.routeCopy}><Text style={styles.routeTitle}>Friends are 12 m away</Text><Text style={styles.routeHint}>Head toward the left screen</Text></View>
        <Text style={styles.chevron}>›</Text>
      </View>
      <Pressable style={styles.guide} onPress={() => navigation.navigate('GuideBack' as never)}><Text style={styles.guideText}>Guide me back</Text><Text style={styles.guideArrow}>→</Text></Pressable>
      <View style={styles.actions}>
        <Pressable style={styles.secondary} onPress={() => navigation.navigate('ARMode' as never)}><Text style={styles.secondaryIcon}>⌁</Text><Text style={styles.secondaryText}>AR view</Text></Pressable>
        <Pressable style={styles.secondary} onPress={() => navigation.navigate('Beacon' as never)}><Text style={styles.secondaryIcon}>◎</Text><Text style={styles.secondaryText}>I'm here</Text></Pressable>
        <Pressable style={styles.sos} onPress={() => navigation.navigate('Settings' as never)}><Text style={styles.sosText}>SOS</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, paddingTop: 48, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  eyebrow: { color: theme.colors.accent, letterSpacing: 1.6, fontSize: 10, fontWeight: '800', marginBottom: 4 },
  heading: { color: theme.colors.text, fontSize: 26, fontWeight: '900' },
  online: { flexDirection: 'row', gap: 7, alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 99, backgroundColor: 'rgba(30,215,96,.09)' },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.accent }, onlineText: { color: theme.colors.accent, fontSize: 11, fontWeight: '700' },
  map: { flex: 1, minHeight: 340, borderRadius: 30, overflow: 'hidden', backgroundColor: '#0C1526', borderWidth: 1, borderColor: theme.colors.border, position: 'relative' },
  stage: { position: 'absolute', top: 0, left: '18%', right: '18%', height: 62, backgroundColor: '#171E38', borderBottomLeftRadius: 30, borderBottomRightRadius: 30, alignItems: 'center', paddingTop: 13 },
  stageText: { color: '#D9D7FF', letterSpacing: 4, fontSize: 10, fontWeight: '900' }, stageLine: { width: 90, height: 3, borderRadius: 3, backgroundColor: theme.colors.primary, marginTop: 10 },
  heat: { position: 'absolute', borderRadius: 200 }, heatOne: { width: 240, height: 210, backgroundColor: 'rgba(255,100,65,.09)', top: 80, left: 58 }, heatTwo: { width: 280, height: 180, backgroundColor: 'rgba(255,203,65,.06)', bottom: 50, left: -30 },
  leftScreen: { position: 'absolute', left: 12, top: 100 }, soundBooth: { position: 'absolute', right: 14, bottom: 92 }, landmark: { color: '#65728A', fontSize: 9, fontWeight: '800', letterSpacing: .8 }, bar: { position: 'absolute', left: 18, bottom: 28, color: '#65728A', fontSize: 9, fontWeight: '800' }, toilets: { position: 'absolute', right: 18, top: 108, color: '#65728A', fontSize: 9, fontWeight: '800' },
  pinWrap: { position: 'absolute', alignItems: 'center' }, pin: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#222B49', borderWidth: 2, borderColor: theme.colors.primarySoft, alignItems: 'center', justifyContent: 'center' }, pinLabel: { marginTop: 4, color: '#fff', fontSize: 9, fontWeight: '700', backgroundColor: 'rgba(5,10,20,.7)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  route: { position: 'absolute', width: 4, height: 120, backgroundColor: 'rgba(167,146,255,.32)', bottom: 76, left: '48%', transform: [{ rotate: '28deg' }] },
  you: { position: 'absolute', bottom: 42, left: '29%', width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(30,215,96,.18)', alignItems: 'center', justifyContent: 'center' }, youCore: { width: 12, height: 12, borderRadius: 6, backgroundColor: theme.colors.accent, borderWidth: 2, borderColor: '#fff' },
  legend: { position: 'absolute', left: 14, bottom: 10, flexDirection: 'row', alignItems: 'center', gap: 5 }, easy: { width: 7, height: 7, borderRadius: 4, backgroundColor: theme.colors.accent }, busy: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#FFAA4A', marginLeft: 7 }, legendText: { color: '#65728A', fontSize: 8 },
  routeCard: { flexDirection: 'row', alignItems: 'center', marginTop: 14, padding: 14, borderRadius: 20, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border }, routeIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: 'rgba(124,92,255,.14)', alignItems: 'center', justifyContent: 'center' }, routeArrow: { color: theme.colors.primarySoft, fontSize: 24 }, routeCopy: { flex: 1, marginLeft: 12 }, routeTitle: { color: theme.colors.text, fontSize: 14, fontWeight: '800' }, routeHint: { color: theme.colors.textSubtle, fontSize: 11, marginTop: 3 }, chevron: { color: '#68738A', fontSize: 26 },
  guide: { height: 56, borderRadius: 19, backgroundColor: theme.colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 12 }, guideText: { color: '#fff', fontSize: 16, fontWeight: '800' }, guideArrow: { color: '#fff', fontSize: 22 },
  actions: { flexDirection: 'row', gap: 9, marginTop: 10 }, secondary: { flex: 1, height: 48, borderRadius: 16, backgroundColor: 'rgba(255,255,255,.045)', flexDirection: 'row', gap: 7, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.colors.border }, secondaryIcon: { color: theme.colors.primarySoft, fontSize: 18 }, secondaryText: { color: theme.colors.textSubtle, fontSize: 11, fontWeight: '700' }, sos: { width: 58, height: 48, borderRadius: 16, backgroundColor: 'rgba(255,94,120,.1)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,94,120,.2)' }, sosText: { color: theme.colors.danger, fontSize: 11, fontWeight: '900' }
});
