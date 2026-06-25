# CrowdPin mobile implementation

## What now runs natively

- Rear-camera permission and live camera preview
- Compass heading and device-motion updates
- AR-style friend arrow that moves with phone heading and pitch
- Foreground location permission
- Haptic beacon and SOS feedback
- Anonymous Supabase session foundation
- Realtime-ready venue, group, position, beacon, density, message, and navigation tables

The AR target currently uses a seeded heading (`TARGET_HEADING` in `ARModeScreen.tsx`). Replace it with the bearing from the current coordinate to the group's latest `saved_positions` coordinate.

## Positioning model

Camera pixels alone cannot provide a reliable absolute position in a changing concert crowd. Production CrowdPin should fuse:

1. GPS/location for coarse outdoor position.
2. Compass and device motion for the on-screen direction arrow.
3. Venue-local coordinates and fixed landmarks for human directions.
4. Bluetooth signal strength for proximity when data coverage fails.
5. Optional QR/AprilTag markers on fixed venue structures to correct drift.
6. UWB peer ranging on supported phones for the highest nearby accuracy.

The camera should never perform face recognition or record the crowd. It is a private display surface for navigation overlays.

## Feature delivery map

| Feature | MVP implementation | Production requirement |
| --- | --- | --- |
| Temporary groups | Supabase anonymous auth + groups/members | Expiry worker and invite deep links |
| QR invite | Encode group deep link | Add `expo-camera` barcode scan and QR renderer |
| Friend map | Custom venue coordinates | Realtime subscriptions and smoothing |
| Guide me back | Bearing + landmark instruction engine | Venue graph and rerouting |
| AR mode | Camera + heading/motion overlay | Visual-anchor correction and calibration |
| I'm here beacon | Realtime beacon row + haptics | Push/local peer alert delivery |
| Heatmap | `crowd_density` schema and UI | Anonymous sampling and aggregation worker |
| Offline mesh | UI and architecture | Native BLE module, development build, field testing |
| SOS | Schema/UI/haptic action | Atomic message + position + battery upload and peer fallback |

## Running on a real phone

1. Put the phone and computer on the same Wi-Fi.
2. Run `npm start`.
3. Scan the QR code with Expo Go.
4. Open AR mode and grant camera, location, and motion permissions.

For Bluetooth mesh, background discovery, or UWB, create a custom native development build instead of Expo Go:

```powershell
npx eas-cli build:configure
npx eas-cli build --profile development --platform android
```

## Production order

1. Upgrade the current Expo 49 scaffold to a supported Expo SDK and resolve dependency audit findings.
2. Connect group creation, membership, and live positions to Supabase.
3. Build the venue-coordinate and landmark guidance engine.
4. Add realtime subscriptions, smoothing, stale-location warnings, and battery controls.
5. Add BLE in a custom development client and test on physical Android/iOS devices.
6. Add visual anchors/UWB only after venue and device feasibility tests.
7. Run privacy, security, battery, accessibility, and crowded-venue field trials before release.
