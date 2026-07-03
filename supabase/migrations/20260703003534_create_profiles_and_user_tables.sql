/*
# Create profiles, notifications, saved_items, and admin role

## Overview
This migration sets up the full user-management schema for the Kisalu'Tech
platform. It creates a `profiles` table (one row per authenticated user, keyed
to `auth.users.id`), a `notifications` table for in-app notifications, a
`saved_items` table for bookmarks, and an `admin_users` table for the
administrator role. It also installs a trigger that auto-creates a profile row
whenever a new auth user signs up, so the client never has to insert a profile
manually.

## New Tables

### 1. `profiles`
Stores the public, per-user profile for every account type (farmer, buyer,
cooperative, NGO, etc.). One row per auth user.
- `id` (uuid, primary key) — references `auth.users.id`, ON DELETE CASCADE.
- `account_type` (text) — one of 11 account types (farmer, seed_supplier,
  input_supplier, processor, buyer, transporter, service_provider, investor,
  cooperative, ngo, government).
- `full_name` (text) — display name.
- `company_name` (text) — farm, company or organisation name.
- `bio` (text) — short biography.
- `avatar_url` (text) — profile photo URL.
- `cover_url` (text) — cover image URL.
- `country` (text), `region` (text), `city` (text) — location.
- `gps_lat` (numeric), `gps_lng` (numeric) — GPS coordinates.
- `phone` (text), `website` (text) — contact.
- `social_links` (jsonb) — { twitter, linkedin, facebook, instagram, youtube }.
- `business_category` (text) — sub-category of the business.
- `years_experience` (integer) — years of experience.
- `certifications` (jsonb) — array of { name, issuer, year } objects.
- `products_services` (jsonb) — array of strings.
- `gallery` (jsonb) — array of image URLs.
- `is_available` (boolean, default true) — availability status.
- `is_verified` (boolean, default false) — verification badge placeholder.
- `onboarding_completed` (boolean, default false) — wizard completion flag.
- `onboarding_step` (integer, default 0) — current wizard step.
- `created_at` (timestamptz), `updated_at` (timestamptz).

### 2. `notifications`
In-app notifications for each user.
- `id` (uuid, primary key).
- `user_id` (uuid) — references `profiles.id`, ON DELETE CASCADE.
- `title` (text), `message` (text), `type` (text).
- `read` (boolean, default false).
- `created_at` (timestamptz).

### 3. `saved_items`
Bookmarked listings/items for each user.
- `id` (uuid, primary key).
- `user_id` (uuid) — references `profiles.id`, ON DELETE CASCADE.
- `item_type` (text), `item_id` (text), `title` (text), `image_url` (text),
  `meta` (jsonb).
- `created_at` (timestamptz).

### 4. `admin_users`
Administrator role registry. A user is an admin iff they have a row here.
- `user_id` (uuid, primary key) — references `auth.users.id`, ON DELETE CASCADE.
- `role` (text, default 'admin').
- `created_at` (timestamptz).

## Security (RLS)
- `profiles`: owner-scoped CRUD (SELECT/INSERT/UPDATE/DELETE) for authenticated
  users on their own row. Public SELECT is allowed so marketplace profiles can
  be browsed by anyone (TO anon, authenticated) — but only the owner can mutate.
- `notifications`: owner-scoped CRUD for authenticated users.
- `saved_items`: owner-scoped CRUD for authenticated users.
- `admin_users`: a user can read their own admin row (to know they are an
  admin). All mutations are blocked from the client — admin rows are managed
  server-side.

## Triggers
- `handle_new_user()`: AFTER INSERT on `auth.users` → inserts a `profiles` row
  with the id, and pulls `full_name` / `account_type` from the signup metadata
  if present. This guarantees every new auth user has a profile row, so the
  client never needs to insert one (which would fail RLS without a default
  owner).

## Important Notes
1. Email confirmation stays OFF — sign-up logs the user in immediately.
2. The `profiles.id` defaults to `auth.uid()` is NOT needed because the trigger
   writes the row server-side with an explicit id. The RLS INSERT policy still
   uses `WITH CHECK (auth.uid() = id)` so a client could also insert their own
   row if the trigger ever fails.
3. To make a user an admin, insert a row into `admin_users` server-side
   (service-role key). The client cannot do this.
4. `profiles` SELECT is public (anon) so the marketplace can render public
   profile pages without a login wall.
*/

-- ============================================================
-- profiles
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  account_type text NOT NULL DEFAULT 'buyer',
  full_name text NOT NULL DEFAULT '',
  company_name text DEFAULT '',
  bio text DEFAULT '',
  avatar_url text DEFAULT '',
  cover_url text DEFAULT '',
  country text DEFAULT '',
  region text DEFAULT '',
  city text DEFAULT '',
  gps_lat numeric,
  gps_lng numeric,
  phone text DEFAULT '',
  website text DEFAULT '',
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb,
  business_category text DEFAULT '',
  years_experience integer DEFAULT 0,
  certifications jsonb NOT NULL DEFAULT '[]'::jsonb,
  products_services jsonb NOT NULL DEFAULT '[]'::jsonb,
  gallery jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_available boolean NOT NULL DEFAULT true,
  is_verified boolean NOT NULL DEFAULT false,
  onboarding_completed boolean NOT NULL DEFAULT false,
  onboarding_step integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Public read so marketplace profiles are browsable without login.
DROP POLICY IF EXISTS "public_read_profiles" ON profiles;
CREATE POLICY "public_read_profiles"
ON profiles FOR SELECT
TO anon, authenticated USING (true);

-- Owner insert (fallback if trigger misses).
DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile"
ON profiles FOR INSERT
TO authenticated WITH CHECK (auth.uid() = id);

-- Owner update.
DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile"
ON profiles FOR UPDATE
TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Owner delete.
DROP POLICY IF EXISTS "delete_own_profile" ON profiles;
CREATE POLICY "delete_own_profile"
ON profiles FOR DELETE
TO authenticated USING (auth.uid() = id);

-- ============================================================
-- notifications
-- ============================================================
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  type text NOT NULL DEFAULT 'info',
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_notifications" ON notifications;
CREATE POLICY "select_own_notifications"
ON notifications FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_notifications" ON notifications;
CREATE POLICY "insert_own_notifications"
ON notifications FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_notifications" ON notifications;
CREATE POLICY "update_own_notifications"
ON notifications FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_notifications" ON notifications;
CREATE POLICY "delete_own_notifications"
ON notifications FOR DELETE
TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(user_id, read);

-- ============================================================
-- saved_items
-- ============================================================
CREATE TABLE IF NOT EXISTS saved_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  item_type text NOT NULL DEFAULT 'listing',
  item_id text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  image_url text DEFAULT '',
  meta jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE saved_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_saved_items" ON saved_items;
CREATE POLICY "select_own_saved_items"
ON saved_items FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_saved_items" ON saved_items;
CREATE POLICY "insert_own_saved_items"
ON saved_items FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_saved_items" ON saved_items;
CREATE POLICY "update_own_saved_items"
ON saved_items FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_saved_items" ON saved_items;
CREATE POLICY "delete_own_saved_items"
ON saved_items FOR DELETE
TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_saved_items_user_id ON saved_items(user_id);

-- ============================================================
-- admin_users
-- ============================================================
CREATE TABLE IF NOT EXISTS admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'admin',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- A user can read their own admin row to discover they are an admin.
DROP POLICY IF EXISTS "read_own_admin_row" ON admin_users;
CREATE POLICY "read_own_admin_row"
ON admin_users FOR SELECT
TO authenticated USING (auth.uid() = user_id);

-- No INSERT/UPDATE/DELETE policies: admin rows are managed server-side only.

-- ============================================================
-- updated_at trigger for profiles
-- ============================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_set_updated_at ON profiles;
CREATE TRIGGER profiles_set_updated_at
BEFORE UPDATE ON profiles
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ============================================================
-- Auto-create profile on signup
-- ============================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO profiles (id, full_name, account_type)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'account_type', 'buyer')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION handle_new_user();
