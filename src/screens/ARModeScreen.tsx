import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { DeviceMotion } from 'expo-sensors';
import * as Haptics from 'expo-haptics';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';

const TARGET_HEADING = 315; // Replaced by bearing(currentPosition, savedFriendPosition) in production.

function shortestTurn(target: number, current: number) {
  return ((target - current + 540) % 360) - 180;
}

export function ARModeScreen() {
  const navigation = useNavigation();
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [locationGranted, setLocationGranted] = useState(false);
  const [heading, setHeading] = useState(280);
  const [pitch, setPitch] = useState(0);
  const [distance] = useState(14);

  useEffect(() => {
    let headingSubscription: Location.LocationSubscription | undefined;
    const motionSubscription = DeviceMotion.addListener(({ rotation }) => {
      if (rotation) setPitch(rotation.beta ?? 0);
    });
    DeviceMotion.setUpdateInterval(100);

    Location.requestForegroundPermissionsAsync().then(async ({ status }) => {
      const granted = status === 'granted';
      setLocationGranted(granted);
      if (granted) {
        headingSubscription = await Location.watchHeadingAsync((value) => {
          const nextHeading = value.trueHeading >= 0 ? value.trueHeading : value.magHeading;
          setHeading(nextHeading);
        });
      }
    }).catch((error: unknown) => {
      console.warn('CrowdPin: location permission request failed:', error);
      setLocationGranted(false);
    });

    return () => {
      headingSubscription?.remove();
      motionSubscription.remove();
    };
  }, []);

  const turn = useMemo(() => shortestTurn(TARGET_HEADING, heading), [heading]);
  const clampedOffset = Math.max(-115, Math.min(115, turn * 2.2));
  const instruction = Math.abs(turn) < 12 ? 'Walk straight toward Mia' : turn < 0 ? 'Turn left toward the screen' : 'Turn right toward the screen';

  if (!cameraPermission) return <View style={styles.permissionPage}><Text style={styles.permissionText}>Checking camera access…</Text></View>;

  if (!cameraPermission.granted) {
    return (
      <View style={styles.permissionPage}>
        <View style={styles.permissionIcon}><Text style={styles.permissionIconText}>⌁</Text></View>
        <Text style={styles.permissionTitle}>Camera guidance</Text>
        <Text style={styles.permissionText}>CrowdPin uses the rear camera to place a direction arrow over the crowd. Images are never recorded or uploaded.</Text>
        <Pressable style={styles.allowButton} onPress={() => requestCameraPermission()}><Text style={styles.allowText}>Allow camera</Text></Pressable>
        <Pressable style={styles.cancelButton} onPress={() => navigation.goBack()}><Text style={styles.cancelText}>Not now</Text></Pressable>
      </View>
    );
  }

  return (
    <View style={styles.page}>
      <CameraView style={StyleSheet.absoluteFill} facing="back" />
      <View style={styles.shade} />
      <View style={styles.topBar}>
        <Pressable style={styles.close} onPress={() => navigation.goBack()}><Text style={styles.closeText}>×</Text></Pressable>
        <View style={styles.liveBadge}><View style={styles.liveDot} /><Text style={styles.liveText}>{locationGranted ? 'LIVE SENSORS' : 'CAMERA ONLY'}</Text></View>
        <View style={styles.compass}><Text style={styles.compassText}>{Math.round(heading)}°</Text></View>
      </View>

      <View style={[styles.target, { transform: [{ translateX: clampedOffset }, { translateY: pitch * 12 }] }]}>
        <View style={styles.avatarPulse}><Text style={styles.avatar}>🎧</Text></View>
        <Text style={styles.friendName}>Mia · {distance} m</Text>
        <Text style={styles.targetArrow}>↑</Text>
      </View>

      <View style={styles.reticle}><View style={styles.reticleLine} /><View style={[styles.reticleLine, styles.vertical]} /></View>

      <View style={styles.bottomPanel}>
        <Text style={styles.eyebrow}>AR GUIDANCE</Text>
        <Text style={styles.instruction}>{instruction}</Text>
        <Text style={styles.landmark}>Keep the stage on your right. Pass the sound booth.</Text>
        <Pressable style={styles.beaconButton} onPress={() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch((error: unknown) => console.warn('CrowdPin: haptic feedback failed:', error))}>
          <Text style={styles.beaconText}>◎ Tell them “I'm here”</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#02040A' },
  shade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(3,6,14,.22)' },
  topBar: { position: 'absolute', top: 54, left: 20, right: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  close: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(5,8,16,.7)', alignItems: 'center', justifyContent: 'center' }, closeText: { color: '#fff', fontSize: 28, lineHeight: 30 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: 'rgba(5,8,16,.7)', borderRadius: 99, paddingHorizontal: 12, paddingVertical: 9 }, liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: theme.colors.accent }, liveText: { color: '#fff', fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  compass: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(5,8,16,.7)', alignItems: 'center', justifyContent: 'center' }, compassText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  target: { position: 'absolute', top: '29%', alignSelf: 'center', alignItems: 'center' }, avatarPulse: { width: 68, height: 68, borderRadius: 34, backgroundColor: 'rgba(124,92,255,.28)', borderWidth: 2, borderColor: '#B6A7FF', alignItems: 'center', justifyContent: 'center', shadowColor: theme.colors.primary, shadowRadius: 25, shadowOpacity: .8 }, avatar: { fontSize: 28 }, friendName: { color: '#fff', fontSize: 13, fontWeight: '800', marginTop: 9, backgroundColor: 'rgba(4,7,14,.7)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 }, targetArrow: { color: theme.colors.accent, fontSize: 74, lineHeight: 80, fontWeight: '900', textShadowColor: 'rgba(30,215,96,.45)', textShadowRadius: 18 },
  reticle: { position: 'absolute', top: '54%', left: '50%', width: 28, height: 28, marginLeft: -14, marginTop: -14 }, reticleLine: { position: 'absolute', top: 13, left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,255,255,.42)' }, vertical: { transform: [{ rotate: '90deg' }] },
  bottomPanel: { position: 'absolute', left: 16, right: 16, bottom: 28, backgroundColor: 'rgba(8,12,24,.88)', borderRadius: 26, borderWidth: 1, borderColor: 'rgba(255,255,255,.12)', padding: 22 }, eyebrow: { color: theme.colors.accent, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 }, instruction: { color: '#fff', fontSize: 23, lineHeight: 29, fontWeight: '900', marginTop: 9 }, landmark: { color: '#AAB3C4', fontSize: 12, lineHeight: 18, marginTop: 8 }, beaconButton: { height: 48, borderRadius: 15, backgroundColor: theme.colors.primary, marginTop: 17, alignItems: 'center', justifyContent: 'center' }, beaconText: { color: '#fff', fontWeight: '800', fontSize: 12 },
  permissionPage: { flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center', padding: 30 }, permissionIcon: { width: 82, height: 82, borderRadius: 26, backgroundColor: 'rgba(124,92,255,.14)', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }, permissionIconText: { color: theme.colors.primarySoft, fontSize: 34 }, permissionTitle: { color: theme.colors.text, fontSize: 28, fontWeight: '900', marginBottom: 12 }, permissionText: { color: theme.colors.textSubtle, textAlign: 'center', fontSize: 14, lineHeight: 22, maxWidth: 340 }, allowButton: { width: '100%', height: 54, backgroundColor: theme.colors.primary, borderRadius: 17, alignItems: 'center', justifyContent: 'center', marginTop: 28 }, allowText: { color: '#fff', fontWeight: '800' }, cancelButton: { padding: 18 }, cancelText: { color: theme.colors.textSubtle }
});
