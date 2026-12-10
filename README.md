# Looma Mobile — Version 1

Native Expo + React Native application (not an HTML website).

## Included
- Native Android/iOS app foundation.
- Original Looma icon asset used for the app icon and splash configuration.
- Guest-only onboarding: display name only, no email/password form.
- Supabase anonymous sign-in.
- Local guest preview when no publishable key is configured.
- 61 language catalogue entries including Sinhala, English and French.
- Five sections with 20 levels each (100 levels per language).
- Starter lesson interactions for English, French and Sinhala; template exercises for other catalogue languages.
- XP, gems, daily goal, avatar/name editing, Practice hub and chess learning entry.
- Local progress persistence using AsyncStorage.
- Cloud guest profile and learning-progress synchronization through Supabase.

## Setup
1. Install Node.js LTS.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the project's **publishable** key from Supabase Project Settings → API Keys. Never put a service-role/secret key in a mobile app.
5. Confirm Anonymous Sign-Ins are enabled in Supabase Authentication.
6. In the Supabase SQL Editor, run `supabase/schema.sql` to create the profile and progress tables and their row-level security policies.
7. Run `npx expo start`; open with Expo Go, or use `npm run android` with Android tooling installed.

The Supabase URL is prefilled in `src/lib/supabase.ts`: `https://pfnpgdoqbwlggoxwdwnf.supabase.co`.

## Guest identity and data
A guest enters only a display name. Supabase creates an anonymous auth user; the app stores the session with AsyncStorage and syncs profile/progress rows to `looma_profiles` and `looma_progress`. RLS restricts rows to the signed-in user.

Anonymous identities are device/session-bound. Clearing app data or losing the anonymous session can make that identity unrecoverable; account linking/recovery is not included in this guest-only version. Local AsyncStorage remains the device fallback.

## Current scope
The catalogue and 100-level progression framework are present, but this is not 6,100 fully authored lessons. Most languages currently use reusable sample/template exercises. Production chess matches, friends/social systems, global leaderboards, AI tutor/video roleplay, subscriptions, push notifications, offline course downloads, and full account deletion/recovery need further implementation and testing.

## Build
- `npm run typecheck`
- `npx expo start`
- `npm run android`


## Windows 11 desktop app

A standalone Windows desktop installer is configured in this repository. The app opens in its own Looma window and does not require a browser tab. See [WINDOWS.md](./WINDOWS.md).

GitHub Actions builds a Windows x64 NSIS installer and uploads it as the `Looma-Windows-Installer` artifact. Open the repository's Actions tab, choose **Build Looma for Windows**, and download the artifact from a successful run.

For local packaging: `npm install`, `npm run build:desktop`, `npm run package:win`.
