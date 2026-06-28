import * as Haptics from 'expo-haptics';

export function triggerSuccess() {
  return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
    () => undefined
  );
}

export function triggerError() {
  return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(
    () => undefined
  );
}

export function triggerWarning() {
  return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(
    () => undefined
  );
}
