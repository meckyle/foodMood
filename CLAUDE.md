# CLAUDE.md — foodMood

foodMood is a map-first mobile app that pins TikTok food videos to the restaurants they're about. **Read `SPEC.md` first**; it is the source of truth for scope. If a request falls outside v1 scope, say so before building it. **`PROGRESS.md`** tracks what's done and what's next; update it when a step is finished.

## About the developer (important)
- This is the developer's **first app**. Explain what you're doing and why as you go, in plain language, without being condescending.
- Introduce new concepts briefly the first time they appear (e.g. "a *migration* is a versioned SQL file that changes the database").
- Before running commands that install things, change config, or touch Supabase/cloud resources, say what they do.
- Prefer small, working steps the developer can run and see over large drops of code.
- When there's a meaningful choice, give a recommendation with a one-line reason instead of a survey of options.

## Stack
- **App:** React Native + Expo SDK (TypeScript, strict mode), **Expo Router** (file-based routes in `src/app/`)
- **Map:** `react-native-maps` (Apple Maps) + `supercluster`, so the app runs in **Expo Go**. Keep *all* map-library code inside `src/components/map/` so we can swap to Mapbox (`@rnmapbox/maps`, needs a dev build) later without touching screens.
- **Expo Go constraint:** only add libraries that work in Expo Go (check the Expo docs). Flag any that need a dev build before installing.
- **Video:** official TikTok embeds via `react-native-webview`
- **Backend:** Supabase (Postgres + PostGIS, Auth, Edge Functions in TypeScript/Deno, pg_cron). No separate FastAPI server in v1.
- **AI:** Claude API, called **only** from Supabase Edge Functions

Also follow **`AGENTS.md`** (Expo's official guidance): Expo SDK **58**. Check the versioned docs rather than memory, and always add packages with `npx expo install`.

## Project layout (planned; update as it becomes real)
```
src/app/             Expo Router screens (every file = a screen; _layout.tsx = navigator)
src/components/      Reusable UI
src/components/map/  ALL map-library code (FoodMap, markers, supercluster clustering)
src/constants/       Theme colours, default places
src/data/            Temporary test data (test-spots.ts; replaced by Supabase in Phase 3)
src/lib/             Hooks and helpers (use-user-location; later the Supabase client)
src/types/           Shared TS types (geo, spot; later generated DB types)
supabase/migrations/ SQL migrations (schema, RLS, RPC functions)
supabase/functions/  Edge Functions (oEmbed fetch, caption → place matching, thumbnail refresh)
```

## Commands
- Start dev server (then scan the QR code with the iPhone camera → opens in Expo Go): `npx expo start` (add `--tunnel` if the phone can't connect)
- Add a package: `npx expo install <pkg>` (never plain `npm install <pkg>`)
- Typecheck: `npx tsc --noEmit` · Lint: `npx expo lint` · Diagnose: `npx expo-doctor`
- New migration: `npx supabase migration new <name>`

## Rules
- **Never scrape TikTok.** Only use official oEmbed / embeds / Login Kit APIs. Discovery comes from people; automation starts at the link.
- **Secrets:** never commit keys. Client-safe values go in `.env` as `EXPO_PUBLIC_*` (Supabase URL + anon key, Mapbox public token). Secret keys (Supabase service role, Claude API key, Mapbox secret download token) live only in Supabase secrets / EAS secrets.
- **Database changes go through migrations** in `supabase/migrations/`, never ad-hoc edits in the dashboard.
- **RLS is on for every table.** Public reads only see `status = 'published'`; writes are admin-only in v1.
- Store locations as PostGIS `geography(Point, 4326)`. Note the order is **longitude, latitude**.
- Geo queries (bounding box, nearby) are Postgres functions called via `supabase.rpc(...)`.
- Keep TypeScript strict; no `any` without a comment explaining why.
- TikTok thumbnail URLs expire, so never treat them as permanent; refresh via the scheduled job.

## Environment notes
- Development machine is **Linux**; test device is an **iPhone running Expo Go** (no iOS Simulator on Linux). Phone and computer must be on the same Wi-Fi, or use `npx expo start --tunnel`.
- Custom iOS builds (needed for Mapbox) require an Apple Developer account + EAS cloud builds; not set up yet.
- Node is installed via **nvm**; new terminals may need `source ~/.nvm/nvm.sh`.
