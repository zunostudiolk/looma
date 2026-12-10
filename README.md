# Looma Mobile — Version 1

Native Expo React Native app (not an HTML/PWA project).

## Included
- Android/iOS Expo application project.
- Supplied Looma icon asset in assets/looma-icon.png, used by the native app icon and splash configuration. Artwork was retained and exported as a smaller PNG for platform compatibility.
- Guest-only onboarding: display name only, no email/password form.
- Supabase anonymous sign-in using the configured project URL and a publishable key.
- Local preview mode when the Supabase key is not configured.
- 61 language catalogue entries including Sinhala, English and French.
- Five learning sections with 20 levels each (100 levels per language).
- Starter lesson interactions for English, French and Sinhala; reusable placeholder exercise for other languages.
- XP, gems, daily goal, avatar/name profile editing, Practice hub and chess learning entry.
- Local guest progress persistence with AsyncStorage.

## Run
1. Install Node.js LTS.
2. Run npm install.
3. Copy .env.example to .env.
4. Add your Supabase publishable key from Project Settings → API Keys. Never include a service-role/secret key in a mobile app.
5. Confirm anonymous sign-in is enabled in Supabase Authentication.
6. Run npx expo start and open with Expo Go, or npm run android with Android tooling installed.

Supabase URL is prefilled: https://pfnpgdoqbwlggoxwdwnf.supabase.co. Anonymous sessions persist on the device. Clearing app data or signing out makes an anonymous identity unrecoverable unless a future identity-linking/recovery flow is added.

## Database
Run supabase/schema.sql in the Supabase SQL Editor. RLS policies restrict each profile/progress row to its authenticated owner. Remote profile/progress synchronization is not yet wired in this build; the schema is supplied for the next integration step.

## Scope and limitations
This is a native mobile app foundation with working starter flows, not a claim that all 270 requested feature entries or 6,100 complete lessons are implemented. The language catalogue and progression framework exist, but most languages currently use sample/template lesson content. Production chess gameplay/matches, social/friends, global leaderboards, AI tutor/video roleplay, subscriptions, push reminders, offline downloads, and full account deletion/recovery require additional development and testing.