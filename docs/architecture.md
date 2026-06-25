# CrowdPin Architecture

## Core architecture

- Frontend: Expo React Native app with TypeScript.
- Backend: Supabase Postgres database, Realtime subscriptions, anonymous auth.
- State: Zustand for app state and session hydration.
- UI: Custom vector venue map components, not Google Maps.
- Realtime: Supabase Realtime for live group location, crowd density, invites, and navigation sessions.
- Offline design: peer discovery plan using Bluetooth / mesh / local discovery.

## Data flow

1. User enters app and starts anonymous session.
2. User creates or joins a group with QR / code.
3. App saves position to `saved_positions` and publishes live location updates.
4. Group members receive friend states from Supabase realtime and local mesh fallback.
5. Guidance uses a simplified venue map and landmark text to keep navigation human.

## Backend services

- `users` for anonymous profiles and battery/online state
- `groups` and `members` for temporary group management
- `venues` for venue map configuration and landmark metadata
- `saved_positions` for precise friend pit locations
- `beacons` for flash/vibration presence signaling
- `crowd_density` for heatmap overlay and movement scoring
- `messages` for group announcements and emergency alerts
- `navigation_sessions` for in-progress guidance

## MVP APIs

- `POST /groups` create temporary group by code and venue
- `GET /groups/{id}` fetch group and members
- `POST /members` join group
- `POST /saved_positions` store current pit position
- `PATCH /users/{id}` update location, battery, heading
- `POST /navigation_sessions` start navigation guidance
- `POST /beacons` trigger "I'M HERE" beacon
- `POST /messages` send emergency or status updates

## Offline-first strategy

- Primary connection: Supabase realtime when internet is available.
- Fallback: local peer discovery via Bluetooth/mesh for nearby friends.
- UX shows connection state and whether live location is local or upstream.
- Future-ready: service worker-style sync queue for location updates once connectivity returns.
