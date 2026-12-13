# foodMood: Progress

*Last updated: 2026-12-13. Update this file whenever a step is finished.*

## Done
- [x] Product spec (`SPEC.md`) and AI/project rules (`CLAUDE.md`)
- [x] Node.js installed via nvm
- [x] Expo SDK 58 + TypeScript + Expo Router project created and renamed to foodMood (still has Expo's demo screens)

## Step 0: confirm the toolchain
- [ ] Install **Expo Go** on the iPhone
- [ ] Run `npx expo start`, scan the QR code with the iPhone camera, and see the demo app (use `--tunnel` if it can't connect)
- [ ] First git commit

## Phase 1: Map
- [ ] Remove the demo screens (`npm run reset-project`, or delete them by hand)
- [ ] Full-screen Apple Map (`react-native-maps`) centred on the user's location, falling back to downtown Ottawa
- [ ] Hard-coded test thumbnails pinned on the map, plus clustering (`supercluster`)

## Phase 2: Video popup
- [ ] Tapping a thumbnail opens a popup over the map: TikTok embed (`react-native-webview`), restaurant name and address, and a Directions button

## Phase 3: Real data (Supabase)
- [ ] Create the Supabase project; migrations for PostGIS, `restaurants`, `videos`, `profiles`, and RLS
- [ ] `videos_in_bounds` RPC; the map loads pins from the database

## Phase 4: Link → restaurant pipeline
- [ ] Edge Function: TikTok oEmbed → Claude extracts the restaurant from the caption → place match
- [ ] Admin screen: paste link → confirm match → publish; review queue
- [ ] Scheduled job to refresh expiring thumbnails
- [ ] Seed about 300 Ottawa videos

## Phase 5: Real users
- [ ] Apple Developer account ($99 USD/yr) → TestFlight → about 10 testers

## Open decisions
- Place-matching data source (leaning toward Foursquare Open Source Places; verify the license first)
- When to pay for the Apple Developer account (not needed until Phase 5, or earlier if moving to Mapbox)

## Known issues
- `npx tsc --noEmit` reports 3 errors, all in Expo's demo files. Expected to disappear after the first `expo start` (which generates `expo-env.d.ts`) and the demo cleanup.
