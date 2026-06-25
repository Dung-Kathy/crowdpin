# CrowdPin

CrowdPin is a mobile-first Expo + Supabase prototype for finding your friends at concerts and festivals. It includes fake demo data, a custom venue map, friend pins, AR-style camera guidance, beacon/SOS flows, and a polished landing/demo page.

## What is included

- Expo React Native app for iPhone/Android
- Demo flow with seeded fake concert data
- Camera, location, motion, and haptic permission setup
- Custom venue map UI with friend pins, route, crowd-density layer, beacon, and SOS
- Supabase schema for the production backend
- Static landing page and browser demo
- EAS config for future iPhone/TestFlight builds

## Requirements

- Node.js LTS
- npm
- Expo Go on your phone
- iPhone and laptop on the same Wi-Fi for LAN mode

## Run the phone demo

First install dependencies:

```powershell
npm install
```

Then try LAN mode first:

```powershell
npm run start:lan
```

Scan the QR code with Expo Go.

If LAN does not work because of Wi-Fi/firewall/VPN issues, use tunnel mode:

```powershell
npm run start:tunnel
```

If Windows Firewall asks about Node.js, click **Allow**. If you are on a school/public Wi-Fi, tunnel mode is usually more reliable.

## Run the browser demo

This is the easiest guaranteed demo for GitHub reviewers:

```powershell
npm run demo
```

Open:

```text
http://127.0.0.1:4173/landing/demo.html
```

To view it from your phone on the same Wi-Fi, replace `127.0.0.1` with your computer's local IP address.

## Validate before pushing to GitHub

```powershell
npm run typecheck
npm run lint
npx expo-doctor
npx expo export --platform ios --output-dir dist-ios-check
```

Or run everything:

```powershell
npm run check
```

## Optional Supabase setup

Copy the example environment file:

```powershell
Copy-Item .env.example .env
```

Set:

```text
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

Then enable anonymous sign-ins in Supabase Authentication and run [supabase/schema.sql](supabase/schema.sql) in the Supabase SQL editor.

The demo screens still work without Supabase because the app includes fake data.

## Build as a real iPhone app later

Expo Go is for demos. A real installable iPhone app needs Apple signing through EAS Build:

```powershell
npx eas-cli login
npx eas-cli build:configure
npx eas-cli build --profile development --platform ios
```

For TestFlight/App Store:

```powershell
npx eas-cli build --profile production --platform ios
npx eas-cli submit --platform ios
```

## Project structure

- `src/` - React Native app screens, components, theme, state, and Supabase client
- `landing/` - static landing page and fake-data browser demo
- `supabase/schema.sql` - database schema, indexes, realtime, and RLS policies
- `docs/` - product and implementation notes
- `assets/crowdpin-icon.png` - app icon

## Important note

Camera guidance in this MVP is a prototype interface. Real indoor precision at concerts requires sensor fusion: GPS, compass, motion, saved venue coordinates, Bluetooth/UWB/visual anchors, and physical venue testing.
