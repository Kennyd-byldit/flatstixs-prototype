# FlatStixs Project Context

## What FlatStixs Is

FlatStixs is a mobile-first social collection app and marketplace concept for golfers and collectors who own, showcase, buy, sell, and trade putters.

The product is best described as:

> A social collection platform for putter collectors.

It combines:

- Instagram-style social discovery
- A personal putter collection manager
- Collector profiles
- Search/discovery for putters, brands, and collectors
- Messaging around trade/sale interest
- Future marketplace and valuation tools

FlatStixs should not feel like a generic golf app or a country club product. It should feel like a modern collector network for putter people.

## Target Audience

Primary users:

- Serious putter collectors
- Golf gear enthusiasts
- Scotty Cameron, Bettinardi, Ping, LAB, Odyssey/Toulon, and boutique/custom putter fans
- Users who currently browse or trade through Instagram, Facebook Groups, GolfWRX, Reddit, eBay, and local shops

Secondary users:

- Newer collectors learning the market
- Golf shops and resellers
- Putter refinishers and custom makers

## Core Product Promise

FlatStixs helps users:

- Build and manage a putter collection
- Show off putters socially
- Follow other collectors
- Search putters, brands, and collectors
- Mark putters as Showcase, Open to Trade, For Sale, or Private
- Message other collectors about specific putters
- Control privacy and visibility

## Locked Design Direction

Chosen direction: **Gear Lab**

Visual personality:

- Technical
- Premium
- Mobile-first
- Collector-specific
- Data-aware
- Social without feeling noisy
- Marketplace-capable without feeling like eBay

Color direction:

- Layered graphite/dark gray UI
- Electric blue accents
- Cool near-white text
- Black device framing in mockups

Avoid:

- Country club / old-money golf aesthetic
- Brass, leather, cream, walnut, clubhouse vibes
- Generic ecommerce feel
- Pure black crypto-dashboard look
- Overly cute golf puns

Suggested color tokens:

```css
--graphite-950: #20272b;
--graphite-900: #252c30;
--graphite-800: #30393e;
--graphite-700: #3a454b;
--graphite-600: #465158;
--text-primary: #f2f7f5;
--text-muted: rgba(242, 247, 245, 0.68);
--electric-blue: #2f9bff;
--signal-blue: #8fd6ff;
--device-black: #050607;
```

## Logo / Brand Direction Notes

Logo exploration should align with Gear Lab.

Selected direction:

- **Split Depth: Blue / Ring / White**
- FS monogram inside a technical dial mark
- Top letter band: electric blue
- Thin middle letter band: same color as the outer ring
- Bottom letter band: cool near-white
- North/south electric-blue alignment ticks
- Deep graphite app-icon tile
- Source assets: `brand/flatstixs-mark-split-depth.svg` and `brand/flatstixs-mark-split-depth-app-icon.svg`
- Decision note: `flatstixs-brand-decision.md`

Good directions:

- Modern technical wordmark
- Clean monogram: FS or F/S
- Subtle putter/shaft/face-line reference
- Precision, milling, alignment, or collector-card inspiration
- Works well as mobile app icon
- Works on graphite background
- Electric blue accent version

Avoid:

- Traditional golf crest
- Country club shield
- Golf ball as the main idea
- Cartoon putter
- Overly luxury serif logo
- Generic sports logo

Tone should be current, sharp, and collector-intelligent.

## Current Navigation

Primary bottom navigation:

- Home
- Search
- Add
- Inbox
- Collection

Top-right avatar opens:

- Account menu
- Edit profile
- Privacy settings
- Notification settings
- Payment info placeholder
- Blocked users / safety

## Official MVP Screens

Current official screen set:

1. Landing
2. Create Account
3. Profile Setup
4. Home v1
5. Search v1
6. Putter Detail v1
7. Add Putter v1
8. My Collection v1
9. Collector Profile v1
10. Inbox v1
11. Conversation v1
12. Account / Privacy v1
13. Edit Putter v1

## Home Screen Direction

Home should feel like a social platform.

Structure:

- Top bar with Home, Search, and avatar
- Suggested Collectors near the top
- Following / For You tabs
- Scrolling feed cards
- Occasional recommendation modules

Home philosophy:

- Social feed first
- Collector intelligence second
- Marketplace third

## Search Screen Direction

Search is intentional discovery.

Search should include:

- Search input
- Filter rail
- Best Matches
- All Results
- Mixed result types: putters, collectors, brands, models

Search should feel like collector discovery, not generic shopping.

## Add Putter Input Rules

MVP input types:

- Brand: searchable dropdown
- Model: text input with suggestions
- Length: dropdown with custom option
- Handedness: segmented control
- Condition: dropdown
- Status: segmented control
- Visibility: segmented control
- Story/Notes: manual text box

Global rule:

Across setup/edit screens, prefer searchable dropdowns, multi-selects, segmented controls, toggles, and autocomplete over blank text fields when possible.

Manual entry is still needed for custom, rare, vintage, tour-only, restored, or unknown putters.

## Privacy Model

Privacy matters because collections can have financial and personal value.

Account visibility:

- Public
- Private, requiring follow approval

Putter visibility:

- Public
- Followers Only
- Private

Sensitive fields private by default:

- Serial number
- Purchase price
- Acquisition source/date
- Private notes
- Hidden estimated values

## Current Files To Know

Important docs:

- `flatstixs-product-brief.md`
- `flatstixs-app-map.md`
- `flatstixs-design-direction.md`
- `flatstixs-project-context.md`

Main prototype hub:

- `flatstixs-prototype.html`

Clickable app demo:

- `demo/index.html`
- `demo/styles.css`
- `demo/app.js`

Mockup folder:

- `mockups/`

## GitHub / Vercel Setup

Deployment repo Vercel watches:

- GitHub: `https://github.com/Kennyd-byldit/flatstixs-demo`
- Vercel: `https://flatstixs-demo.vercel.app`

The Vercel root URL currently opens the clickable demo:

- `https://flatstixs-demo.vercel.app`

Internal command center:

- `https://flatstixs-demo.vercel.app/flatstixs-prototype.html`

Local remotes may include:

- `demo` -> deployment repo
- `origin` -> earlier prototype repo

## Recommended Next Product Steps

Near-term product/design work:

1. Upgrade the clickable demo so it more closely matches every official v1 wire screen.
2. Polish mobile sizing and spacing, especially Suggested Collectors and feed cards.
3. Add better real-looking imagery where useful.
4. Create logo/wordmark explorations.
5. Create marketing landing copy and positioning.
6. Start planning real app architecture.

Engineering steps later:

1. Convert static demo into real app stack.
2. Likely stack: Next.js + Supabase + Vercel.
3. Add auth, database, storage, follows, messages, privacy, and image uploads.
4. Add real routing and reusable components.

## Recommended Chat Lanes

To avoid one huge bloated chat, split future work into focused chats.

### 1. Product / Prototype Chat

Purpose:

- Maintain flow map
- Update wireframes
- Improve clickable demo
- Keep product decisions organized

Use this context file plus:

- `flatstixs-prototype.html`
- `demo/index.html`
- `mockups/`

### 2. Logo / Brand Chat

Purpose:

- Explore logo concepts
- Wordmark
- App icon
- Brand marks
- Typography options

Use this context file plus:

- `flatstixs-design-direction.md`

Prompt suggestion:

```text
Read flatstixs-project-context.md and flatstixs-design-direction.md. Help explore logo, wordmark, and app icon ideas for FlatStixs that fit the Gear Lab direction.
```

### 3. Marketing / Landing Page Chat

Purpose:

- Landing page messaging
- Taglines
- Waitlist copy
- Investor-style positioning
- Launch messaging
- Social posts

Use this context file plus:

- `flatstixs-product-brief.md`

Prompt suggestion:

```text
Read flatstixs-project-context.md and flatstixs-product-brief.md. Help create marketing copy, landing page sections, and launch messaging for FlatStixs.
```

### 4. Engineering Architecture Chat

Purpose:

- Real app stack
- Database schema
- Supabase setup
- Auth and privacy rules
- Image storage
- Data model
- Build plan

Use this context file plus:

- `flatstixs-app-map.md`
- `flatstixs-product-brief.md`

Prompt suggestion:

```text
Read flatstixs-project-context.md and flatstixs-app-map.md. Help plan the real app architecture for FlatStixs using Next.js, Supabase, and Vercel.
```

### 5. User Research / Validation Chat

Purpose:

- Interview questions
- Beta tester outreach
- Survey design
- Collector feedback synthesis
- Feature prioritization

Use this context file plus:

- `flatstixs-product-brief.md`

Prompt suggestion:

```text
Read flatstixs-project-context.md and flatstixs-product-brief.md. Help create a validation plan and interview guide for early FlatStixs putter collectors.
```

## One-Sentence Summary

FlatStixs is a graphite-and-electric-blue, mobile-first social collection platform for putter collectors to catalog, showcase, discover, trade, and talk about collectible putters.
