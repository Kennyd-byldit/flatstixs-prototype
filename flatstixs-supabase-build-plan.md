# FlatStixs Supabase Build Plan

Last updated: May 21, 2026

## Purpose

This document defines how FlatStixs moves from the current local-only working app prototype into a real app with accounts, saved profiles, cloud photo uploads, collections, privacy controls, search, following, and eventually messaging/trading.

The goal is to build the backend in phases so we get real value early without overbuilding the marketplace/social layer too soon.

## Current State

FlatStixs currently has two Vercel entry points:

- App Mode: `https://flatstixs-demo.vercel.app`
- Prototype Mode: `https://flatstixs-demo.vercel.app/prototype.html`

Current app behavior:

- Users can move through onboarding.
- Users can create a local profile.
- Users can add/edit putters locally.
- Users can upload a local putter photo preview.
- Data is saved only in that browser/device using local storage.

Supabase will replace local-only storage with real cloud data.

## Recommended Build Strategy

Build Supabase in four phases.

### Phase 1: Backend Foundation

Goal: create the database, storage, and security foundation before changing the app too much.

Deliverables:

- Supabase project created.
- Authentication enabled.
- Core database tables created.
- Storage bucket for putter photos created.
- Row Level Security policies defined.
- Privacy model implemented at the database level.
- Seed data added for prototype/testing.

Do not build marketplace, payments, or full messaging in this phase.

### Phase 2: Connect The App

Goal: replace local browser data with real user-owned Supabase data.

Deliverables:

- Sign up / login / logout.
- Create and edit profile.
- Save putters to database.
- Upload putter photos to Supabase Storage.
- Load My Collection from Supabase.
- Edit putter details.
- Respect public / followers-only / private visibility.

This is the phase where FlatStixs starts feeling like a true app.

### Phase 3: Social Layer

Goal: make the app social with real users and real discovery.

Deliverables:

- Public collector profiles.
- Follow / unfollow.
- Private account follow requests.
- Search collectors and putters.
- Home feed from real collection activity.
- For You recommendations based on brands, follows, and collection activity.

### Phase 4: Messaging And Trading

Goal: support collector-to-collector communication and future marketplace behavior.

Deliverables:

- Inbox threads.
- Messages linked to specific putters.
- Trade interest requests.
- For sale / open to trade listing states.
- Basic safety/reporting tools.
- Future payment/shipping integrations, if needed.

## Core Data Model

### auth.users

Supabase manages this table automatically.

Use for:

- Email/password login.
- User identity.
- Session management.

FlatStixs should not store passwords directly.

### profiles

One profile per authenticated user.

Suggested fields:

- `id`: UUID, primary key, references `auth.users.id`
- `handle`: unique text, for example `@kennyrolls`
- `display_name`: text
- `avatar_url`: text
- `bio`: text
- `location`: text
- `collector_type`: text
- `favorite_brands`: text array or related table
- `account_visibility`: public/private
- `default_putter_visibility`: public/followers/private
- `created_at`: timestamp
- `updated_at`: timestamp

Important rules:

- Everyone can view public profiles.
- Private profiles show limited public information.
- Users can only edit their own profile.
- Handles must be unique.

### putters

One row per putter in a user collection.

Suggested fields:

- `id`: UUID, primary key
- `owner_id`: UUID, references `profiles.id`
- `brand`: text
- `model`: text
- `year`: text or integer
- `length`: text
- `handedness`: right/left
- `condition`: text
- `headcover_included`: boolean
- `status`: showcase/open_to_trade/for_sale/private_archive
- `visibility`: public/followers/private
- `story`: text
- `estimated_value`: numeric, nullable
- `estimated_value_visibility`: owner_only/followers/public
- `serial_number`: text, private
- `purchase_price`: numeric, private
- `acquired_from`: text, private
- `created_at`: timestamp
- `updated_at`: timestamp

Important rules:

- Public putters can be viewed by anyone if the owner profile is public.
- Followers-only putters can be viewed only by approved followers.
- Private putters can be viewed only by the owner.
- Sensitive owner fields should never be visible to other users.

### putter_photos

Photos attached to putters.

Suggested fields:

- `id`: UUID, primary key
- `putter_id`: UUID, references `putters.id`
- `owner_id`: UUID, references `profiles.id`
- `storage_path`: text
- `photo_type`: main/face/back/sole/grip/other
- `sort_order`: integer
- `created_at`: timestamp

Important rules:

- Users can upload photos only for their own putters.
- Users can reorder/delete only their own photos.
- Public access depends on the parent putter visibility.

### follows

Tracks social relationships.

Suggested fields:

- `id`: UUID, primary key
- `follower_id`: UUID, references `profiles.id`
- `following_id`: UUID, references `profiles.id`
- `status`: pending/approved/blocked
- `created_at`: timestamp

Important rules:

- Public accounts can auto-approve follows.
- Private accounts create pending follow requests.
- Users cannot follow themselves.
- Blocked relationships should hide profiles/messages where appropriate.

### feed_events

Tracks collection/social activity for the Home feed.

Suggested fields:

- `id`: UUID, primary key
- `actor_id`: UUID, references `profiles.id`
- `putter_id`: UUID, nullable
- `event_type`: putter_added/putter_updated/status_changed/followed/commented
- `metadata`: JSONB
- `created_at`: timestamp

Important rules:

- Feed visibility should respect profile and putter visibility.
- Private putters should not generate public feed events.

### saved_putters

Allows users to save/bookmark putters.

Suggested fields:

- `id`: UUID, primary key
- `user_id`: UUID, references `profiles.id`
- `putter_id`: UUID, references `putters.id`
- `created_at`: timestamp

### likes

Optional MVP social interaction.

Suggested fields:

- `id`: UUID, primary key
- `user_id`: UUID, references `profiles.id`
- `putter_id`: UUID, references `putters.id`
- `created_at`: timestamp

### comments

Optional MVP social interaction.

Suggested fields:

- `id`: UUID, primary key
- `user_id`: UUID, references `profiles.id`
- `putter_id`: UUID, references `putters.id`
- `body`: text
- `created_at`: timestamp
- `updated_at`: timestamp

### conversations

Phase 4 table for messaging.

Suggested fields:

- `id`: UUID, primary key
- `putter_id`: UUID, nullable
- `created_by`: UUID, references `profiles.id`
- `created_at`: timestamp

### conversation_members

Suggested fields:

- `conversation_id`: UUID, references `conversations.id`
- `profile_id`: UUID, references `profiles.id`
- `last_read_at`: timestamp

### messages

Suggested fields:

- `id`: UUID, primary key
- `conversation_id`: UUID, references `conversations.id`
- `sender_id`: UUID, references `profiles.id`
- `body`: text
- `created_at`: timestamp

## Storage Plan

Create one Supabase Storage bucket:

- `putter-photos`

Recommended storage path pattern:

```text
putter-photos/{user_id}/{putter_id}/{photo_id}.jpg
```

Rules:

- Authenticated users can upload to their own folder only.
- Users can delete their own photos only.
- Public read access should be handled carefully because putter visibility matters.
- If private/followers-only images become complicated, use signed URLs instead of fully public bucket access.

## Privacy Model

FlatStixs needs privacy from the beginning because collections can include value, purchase history, serial numbers, and personal inventory.

### Account Privacy

Options:

- Public
- Private

Public account:

- Profile is searchable.
- Public putters are visible.
- Follows are auto-approved.

Private account:

- Profile can appear in limited form.
- Collection is hidden unless follow request is approved.
- Follow requests require approval.

### Putter Visibility

Options:

- Public
- Followers Only
- Private

Public:

- Visible on profile, search, and feed if owner account allows it.

Followers Only:

- Visible only to approved followers.

Private:

- Visible only to owner.

### Sensitive Fields

These should default to owner-only:

- Serial number
- Purchase price
- Acquired from
- Estimated value, unless user chooses otherwise
- Private notes

## Suggested MVP Scope For Supabase V1

Build these first:

- Auth
- Profiles
- Putters
- Putter photos
- Account privacy
- Putter visibility
- My Collection
- Add/Edit Putter
- Public collector profile
- Basic Search

Delay these:

- Payments
- Full marketplace checkout
- Shipping
- Offers
- Full messaging
- Advanced value estimation
- AI photo recognition
- Push notifications

## Technical Implementation Notes

Recommended frontend stack when we move beyond static HTML:

- Next.js on Vercel
- Supabase Auth
- Supabase Postgres
- Supabase Storage
- Supabase Row Level Security

Current static app is useful for validating the experience, but a real Supabase app will likely be cleaner if rebuilt as a small Next.js app rather than continuing to stretch the static HTML prototype.

## Key Product Decisions Before Implementation

Before building Supabase, decide:

1. Do we want email/password login first, or magic link login?
2. Should handles be required during signup?
3. Should every user start as public by default?
4. Should putter estimated value exist in MVP or wait?
5. Should search include private accounts in limited form?
6. Should photo storage support multiple photos at launch or only one main photo?
7. Should messaging be in MVP, or should we delay it until after collections/social search work?

Recommended answers for MVP:

1. Use email/password first, with magic link later.
2. Yes, require handle during profile setup.
3. Yes, default accounts to public but make privacy easy to change.
4. Wait on estimated value until the core collection flow works.
5. Show private accounts in limited form only.
6. Support multiple photos, but require only one main photo.
7. Delay full messaging until after profiles, putters, photos, and following are stable.

## First Implementation Milestone

When ready to start building, the first Supabase milestone should be:

- Create Supabase project.
- Add tables: `profiles`, `putters`, `putter_photos`.
- Add bucket: `putter-photos`.
- Add RLS policies for owner-only writes and visibility-based reads.
- Convert Create Account, Profile Setup, Add Putter, Edit Putter, and My Collection to real Supabase data.

This gets FlatStixs from local prototype into a real user-owned collection app.
