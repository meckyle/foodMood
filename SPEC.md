# foodMood — Product Spec (v1)

*Last updated: 2026-11-15 · Status: draft*

## Thesis
When people are hungry, they already open TikTok to find what local food reviewers recommend nearby. But TikTok isn't built around location. **foodMood is a map-first layer on top of TikTok**: open the app, see your surroundings, and see food-video thumbnails pinned to the restaurants they're about. Tap one to watch the video and get directions. We are **not** a new short-form video platform. We organize existing creator content by place.

## Target users & launch area
- People deciding where to eat *right now*, plus people saving spots for later.
- **Launch cities: Ottawa, then Toronto.** Seed Ottawa first (the founder is local and can test in person).

## v1 scope: what the app does
1. **Map home screen.** Opens centered on the user's location (with permission; falls back to downtown Ottawa). Restaurants with videos appear as **food thumbnails** on the map. When zoomed out, thumbnails **cluster** into a count bubble ("12").
2. **Tap a thumbnail → popup over the map.** The map stays visible behind it. The popup plays the TikTok (official embed) and shows the restaurant name, address, distance, a **Directions** button (opens Apple Maps), and other videos about the same restaurant. Swipe down or tap outside to close it.
3. **"Link → restaurant" pipeline (the core engine).** Given a TikTok URL:
   1. Fetch caption, creator, thumbnail and embed via TikTok's official **oEmbed** endpoint.
   2. Use an LLM to extract the restaurant name and location hints from the caption.
   3. Match to a real place (name, address, coordinates).
   4. High confidence → published. Low confidence → **review queue**.
4. **Admin tools (founder only).** Paste a TikTok link → confirm or fix the match → publish. Review queue for low-confidence matches. Goal: about 15–30 seconds per video.
5. **Thumbnail refresh.** TikTok thumbnail URLs expire, so a scheduled job re-fetches oEmbed data.

## Explicitly NOT in v1
- Public user accounts, favourites, or user submissions *(the data model supports them; see Roadmap)*
- Filters / "mood" selection, search, ratings, reviews, comments
- Platforms other than TikTok
- Any **scraping** of TikTok. Discovery comes only from people (founder → users → creators); everything after the link is automated.

## Roadmap (after v1)
- **Stage 2: user submissions.** Accounts (Supabase Auth), "Share → foodMood" from TikTok's share sheet, saved spots.
- **Stage 3: creators.** Creators connect TikTok (Login Kit / Display API) → their videos are auto-imported and matched. Creator profiles and stats.
- **Stage 4:** restaurant-claimed pages; Instagram Reels / YouTube Shorts; "mood" filters (cravings, vibes, price, open now).

## Tech stack
| Area | Choice | Notes |
|---|---|---|
| App | React Native + Expo (TypeScript), Expo Router | Runs in **Expo Go** on iPhone for v1 |
| Map | Apple Maps via `react-native-maps` + `supercluster` for clustering | Free, works in Expo Go. **Planned move to Mapbox** (`@rnmapbox/maps`) once on paid Apple account + dev builds; all map code isolated in one component to make the swap cheap |
| Video | TikTok embed in `react-native-webview` | Official embed only |
| Backend | Supabase: Postgres + PostGIS, Auth, Edge Functions, pg_cron | **No separate FastAPI server in v1** |
| Geo queries | Postgres functions (RPC), e.g. `videos_in_bounds(...)` | |
| AI extraction | Claude API, called only from a Supabase Edge Function | API key never ships in the app |
| Design / VCS | Figma · Git + GitHub | |

## Data model (first draft)
- **restaurants**: id, name, address, city, `location geography(Point)`, external place id, created_at
- **videos**: id, platform (`tiktok`), url, platform_video_id (unique), restaurant_id, creator_handle, caption, thumbnail_url, thumbnail_fetched_at, status (`pending` / `published` / `rejected`), match_confidence, submitted_by, created_at
- **profiles**: id (= auth user), role (`admin` / `user`)

Row Level Security on every table: anyone can read *published* content; only admins can write in v1.

## Success criteria for v1
- 300+ published videos covering central Ottawa (Centretown, ByWard Market, Glebe, Westboro).
- Map loads thumbnails for the visible area in under 2 seconds on a mid-range phone.
- 70% or more of pasted links auto-match correctly from the caption alone.
- 10 real people use it to choose a meal and say they'd use it again.

## Decisions made
- **Platform: iPhone first.** Android later (Expo keeps most code shared).
- **Accounts: none for end users in v1.** Browse-only; only the founder (admin) signs in.
- **Filters: none in v1.** Ship the core map + video loop first.
- **Tap behaviour:** popup over the map.
- **Timeline:** no deadline; exploratory project with startup potential.

## Open questions
- **Place-matching source:** Foursquare Open Source Places (free, can store data, can bulk-load Ottawa/Toronto restaurants) vs. Mapbox Search vs. Google Places (strict storage terms). *Leaning toward Foursquare OS Places; verify the license before committing.*
- **When to pay for the Apple Developer account ($99 USD/yr):** needed for custom iPhone builds and for TestFlight/App Store.
