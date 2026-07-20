# FlatStixs Design Direction

## 1. Chosen Direction

FlatStixs will use a Gear Lab design direction.

The app should feel like a modern putter intelligence network: technical, precise, premium, and built for collectors who care about details.

It should not feel like a country club app, a generic golf marketplace, or a casual social network with golf branding layered on top.

### Core Design Statement

FlatStixs is a mobile-first collector vault and social marketplace with a graphite technical interface, electric blue signal accents, and product screens that make every putter feel cataloged, trackable, and worth studying.

## 2. Design Personality

FlatStixs should feel:

- Technical
- Premium
- Fast
- Trustworthy
- Collector-specific
- Mobile-native
- Data-aware
- Social without feeling noisy
- Marketplace-capable without feeling transactional first

FlatStixs should not feel:

- Country club traditional
- Old-money golf luxury
- Generic ecommerce
- Cluttered classifieds
- Crypto/dashboard black-on-black
- Childish or novelty golf-themed
- Overly playful
- Sterile enterprise software

## 3. Visual Inspiration

The app should draw from:

- Tour truck fitting systems
- Launch monitor data panels
- Milled putter details
- Technical product dossiers
- Collector vaults
- Modern marketplace watchlists
- Premium mobile fintech/productivity apps
- Subtle scanning/identification interfaces

It should avoid leaning too heavily on:

- Leather, brass, and country club textures
- Turf graphics
- Golf ball patterns
- Argyle or traditional golf motifs
- Overused luxury cues
- Generic social app clones

## 4. Color System

The approved direction is graphite and electric blue.

### Primary Palette

- App background: deep graphite gray
- Main app shell: graphite
- Elevated cards: lighter graphite
- Inset panels: darker graphite
- Text: near-white with a cool tint
- Muted text: soft cool gray
- Primary accent: electric blue
- Secondary accent: pale signal blue
- Device frame/mockup bezel: black

### Suggested Tokens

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

### Color Rules

- Use graphite layers to create depth instead of relying on pure black.
- Use electric blue as a signal color, not as a background flood.
- Reserve blue for active states, primary buttons, scan lines, badges, highlights, and progress indicators.
- Use pale blue sparingly for gradients, meters, and secondary technical signals.
- Avoid electric green as the primary brand accent.
- Avoid warm cream/brass/private-club palettes.

## 5. Surface And Depth

The app should use visible layers of gray so mobile screens have clear hierarchy.

Recommended layer model:

- Page background: medium-dark graphite
- Phone/app shell: graphite
- Cards: lighter graphite
- Image wells: darker/layered graphite
- Data chips/spec pills: semi-transparent gray
- Navigation: darker graphite with subtle transparency
- Primary actions: electric blue

The UI should feel dimensional but not glassy or overly glossy.

Good depth cues:

- Subtle borders
- Soft inner highlights
- Low-opacity gradients
- Moderate shadows
- Slightly rounded cards
- Inset image wells

Avoid:

- Heavy drop shadows everywhere
- Pure black cards on pure black backgrounds
- Neon overload
- Excessive blur effects
- Skeuomorphic metal textures

## 6. Mobile-First Direction

FlatStixs should be designed for phone usage first.

Most users will likely:

- Upload putter photos from their phone
- Browse collections casually
- Check messages quickly
- Save interesting putters
- Respond to trade or sale inquiries
- Show their vault to other golfers in person

### Mobile Priorities

- Thumb-friendly primary actions
- Large photo areas
- Clear status badges
- Simple bottom navigation
- Fast add-putter flow
- Easy filtering in Discover
- Detail pages that feel rich but not cramped

### Primary Mobile Navigation

Recommended bottom navigation:

- Feed
- Discover
- Add
- Inbox
- Vault

The Add action should be visually prominent because adding a putter is the key activation behavior.

## 7. Core Components

### Putter Cards

Putter cards should feel like compact technical dossiers.

They should include:

- Large putter image or image well
- Brand/model
- Owner or collector handle
- Availability badge
- Key specs
- Optional estimated value range later
- Watch/save state later

Card feel:

- Graphite surface
- Subtle border
- Rounded corners
- Technical spec strip
- Blue status highlights

### Putter Detail Page

The putter detail page should be one of the most polished screens in the app.

It should feel like opening a collectible item profile.

Key elements:

- Large hero image
- Brand/model title
- Availability badge
- Spec grid
- Owner card
- Story/notes
- Comments or social activity
- Message/inquiry action
- Future value and verification signals

### Vault Screen

The vault should feel organized, valuable, and personal.

Key elements:

- Collection count
- Collection signal/value panel, eventually
- Status summary
- Filter tabs
- Grid of putter cards
- Add putter button

The vault should be as important as the feed. FlatStixs is not only about posting; it is about owning and cataloging.

### Add Putter Flow

The Add Putter screen should feel smart and guided.

Key elements:

- Photo upload zone
- Recommended photo checklist
- Brand/model fields
- Condition
- Handedness
- Length
- Status
- Story/notes
- Private fields later

The future Snap-to-Vault feature should feel native to this design direction through scanning, confidence, and suggested metadata patterns.

### Status Badges

Badges should be crisp and technical.

Examples:

- Showcase
- Open trade
- For sale
- Open offers
- Private
- Verified details
- Watchlisted

Badge styling:

- Small pill shape
- High contrast text
- Electric blue for active/positive signal
- Neutral gray for passive status
- Avoid loud marketplace colors unless needed

## 8. Typography Direction

Typography is not fully locked yet.

Current mockups use a technical sans-serif direction that works well enough for concepting. Final font selection should happen after core MVP screens are designed with more real content.

### Selected Logo / App Icon Direction

The selected FlatStixs logo/app icon direction is **Split Depth: Blue / Ring / White**.

The mark is an FS monogram inside a technical dial:

- Top half of the letters: electric blue
- Thin middle band through the letters: same color as the outer dial ring
- Bottom half of the letters: cool near-white
- North/south electric-blue alignment ticks
- Deep graphite app-icon tile

Current source assets:

- `brand/flatstixs-mark-split-depth.svg`
- `brand/flatstixs-mark-split-depth-app-icon.svg`

Decision note:

- `flatstixs-brand-decision.md`

### Provisional Typography Personality

Fonts should feel:

- Modern
- Technical
- Clear on mobile
- Slightly condensed or efficient where useful
- Premium but not luxury-serif
- Friendly enough for a social app

### Typography Rules

- Use strong, compact headlines.
- Use clear, readable body text.
- Use a monospace or technical style for small labels, specs, and metadata.
- Avoid overly traditional golf typography.
- Avoid default-looking system font treatment if possible.
- Avoid playful novelty fonts.

### Possible Font Pairing Direction

- Primary UI: modern technical sans-serif
- Metadata/specs: monospace or mono-inspired font
- Optional later: expressive display font for landing page only

## 9. Imagery Direction

Photography will be central to FlatStixs.

Putter images should feel clean, sharp, and collectible.

Recommended image style:

- Close-up putter photography
- Face, sole, cavity, grip, shaft label
- Neutral backgrounds
- High contrast
- Detail-focused crops
- Before/after restoration sequences later

The app should encourage users to upload multiple useful photos, not just one beauty shot.

Suggested upload guidance:

- Face
- Sole
- Cavity/back
- Grip
- Shaft label
- Serial/markings if relevant

## 10. Interaction And Motion Direction

Motion should be useful, not decorative.

Good motion ideas:

- Subtle scan line during photo analysis
- Smooth card reveal on feed load
- Tab/filter transitions
- Status badge state changes
- Upload progress animation
- Value/range meter animation later

Avoid:

- Bouncy playful animations
- Excessive particle effects
- Slow transitions that make the app feel heavy
- Flashy marketplace hype animations too early

## 11. Tone Of Interface Copy

The app copy should sound knowledgeable but approachable.

Good copy style:

- Short
- Specific
- Collector-aware
- Confident
- Not overly salesy

Examples:

- Add to Vault
- Open to Trade
- Ask Owner
- Collection Signal
- Verified Details
- Putter Story
- Recent Adds
- Watch This Putter
- Build Wishlist

Avoid:

- Generic ecommerce labels everywhere
- Overly cute golf puns
- Country club language
- Aggressive trading language

## 12. Design Do And Don't

### Do

- Design mobile-first.
- Use layered graphite surfaces.
- Use electric blue for signal and action.
- Make putter images large and important.
- Treat each putter like a collectible object.
- Make specs easy to scan.
- Give the vault as much importance as the feed.
- Keep marketplace signals present but refined.
- Build trust visually through clarity and structure.

### Don't

- Use a pure black app background as the dominant look.
- Use electric green as the main accent.
- Make the app feel like a private golf club.
- Overload screens with marketplace data too early.
- Copy Instagram too directly.
- Make the app feel like eBay or Craigslist.
- Hide the Add Putter action.
- Use generic golf textures or novelty visuals.

## 13. Current Mockup References

The current visual references live in:

- `mockups/index.html`
- `mockups/gear-lab-mobile.html`
- `mockups/gear-lab-mobile.css`

The Gear Lab mobile mockup is the current source of truth for the visual direction.

## 14. Open Design Questions

Items to revisit later:

- Final font pairing
- Wordmark refinement around the selected Split Depth mark
- Production icon export sizes
- Real photography treatment
- Light mode possibility
- Exact card density
- Whether marketplace screens should use more trading-floor energy
- Whether collector profile pages should include a slightly more editorial layout

## 15. Next Design Step

The next design artifact should be MVP screen wireframes in the Gear Lab direction.

Recommended first screens:

- Landing page
- Home feed
- My Vault
- Add Putter
- Putter Detail
- Discover
- Public Collector Profile
- Inbox / Conversation


## 16. Input And Setup Screen Rules

Across FlatStixs, setup and edit screens should minimize open-ended typing where structured input would be faster and cleaner.

### General Input Rules

- Use searchable dropdowns when the answer comes from a known or growing list.
- Use multi-select controls for fields where users can choose more than one option.
- Use segmented controls for short mutually exclusive choices.
- Use toggles for yes/no settings.
- Use autocomplete when suggestions can improve over time.
- Use manual text fields only where collectors need flexibility or storytelling.

### Examples

- Favorite brands: searchable multi-select.
- Collector type: dropdown or multi-select.
- Current putter count: dropdown range.
- Location: optional autocomplete.
- Privacy: segmented control.
- Notification preferences: toggles.
- Putter status: segmented control.
- Condition: dropdown.
- Handedness: segmented control.
- Brand: searchable dropdown.
- Model: suggestions plus manual override.

### Why This Matters

Structured inputs make FlatStixs faster to use, reduce user friction, create cleaner data, and improve future search, filtering, valuation, and recommendation features.

Manual entry should still be available for edge cases like custom builds, tour-only putters, vintage models, restorations, and unknown model details.
