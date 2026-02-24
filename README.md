# SpacePlnr (Expo + Supabase)

A production-ready starter for the app flows you shared:

- Role selection (space owner vs supplier)
- Email/password + Apple Sign In
- Space-owner onboarding + supplier onboarding + verification state
- Home suggestions, project hub milestones, favorites, profile editor
- Supabase-backed auth, data, and RLS

## 1) Prerequisites

- Node.js 20+
- Expo CLI (`npm i -g expo` optional)
- Supabase project
- Apple Developer account (for Apple Sign In)
- EAS account for TestFlight/App Store builds

## 2) Install and run

```bash
npm install
cp .env.example .env
npm run start
```

Put your Supabase values in `.env`:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
```

## 3) Supabase setup (database + storage + auth)

1. Open your Supabase project dashboard.
2. Go to SQL editor and run `supabase/schema.sql`.
3. (Optional) run `supabase/seed.sql` after you create your first user/profile.
4. Create a `floor-plans` storage bucket (private).
5. Auth settings:
   - Enable Email provider.
   - Enable Apple provider.
   - Add redirect URL: `spaceplnr://`.

## 4) Apple Sign In setup (iOS)

1. In Apple Developer portal:
   - Create App ID for `com.yourcompany.spaceplnr`.
   - Enable **Sign In with Apple** capability.
2. Create a **Service ID** (for Supabase Apple OAuth).
3. Create a **private key** for Sign In with Apple and note Key ID.
4. In Supabase Auth > Apple:
   - Team ID
   - Services ID (Client ID)
   - Key ID
   - Private Key contents (`.p8`)
5. In `app.json`, set real iOS bundle identifier.
6. Build with EAS for a real-device Apple Sign In test:

```bash
npx eas login
npx eas init
npx eas build --platform ios --profile development
```

## 5) End-to-end functionality checklist

### Space owner flow

1. Open app → choose **Space Owner**.
2. Sign up (email or Apple).
3. Fill onboarding fields: styles, services, budget, description.
4. Data saved in `profiles` table with role `space_owner`.
5. Home shows recommendations from `recommendations`.
6. Hub shows milestones from `milestones`.
7. Favorites shows saved entities from `favorites`.

### Supplier flow

1. Open app → choose **Supplier**.
2. Sign up.
3. Fill business profile + style expertise + coverage.
4. Data saved in `profiles` with `verification_status = pending`.
5. Profile can be edited from Profile tab.

## 6) AI image generation integration (recommended next step)

Your provided UX includes generated design moods. For production:

1. Add Supabase Edge Function `generate-moodboard`.
2. Function calls your image model provider (OpenAI image API or Replicate).
3. Save generated image URLs in a `moodboards` table.
4. Show that table on Home screen as cards with save-to-favorites.

## 7) App Store submission path

1. Finalize legal docs (privacy policy, terms).
2. Add in-app account deletion path.
3. Configure push notifications (optional but useful for milestones/reminders).
4. Produce production build:

```bash
npx eas build --platform ios --profile production
```

5. Upload to App Store Connect and submit for review.

## 8) Security notes

- RLS is enabled on all core tables.
- Client uses anon key only.
- Never ship service role key in mobile app.
- Keep verification document buckets private and access through signed URLs.

## 9) Suggested immediate improvements

- Add document upload flow in onboarding.
- Add co-manager invitations table.
- Add supplier discovery filters (style, budget, region).
- Add messaging between owner and supplier.
