# MacFarlane's Lantern — Pre-Development Research Spike & Dojang Logic Master Blueprint

**Document ID:** `ML-DOJANG-SPIKE-001`  
**Governance Protocol:** Dojang Logic (SAFEHOOD v4.9.2 · Level 5 Execution Layer)  
**Methodology:** Agile / Waterfall Hybrid (*Immutable Poomsae Gates × Serial Single-Tasking Kata Sprints*)  
**Lead Architect / Sovereign Pilot:** James Jerrell Hood (Node 118)  
**Target Ecosystem:** Android Universal (Phones, Foldables, Tablets, Chromebooks, Desktop Android via Google Play)  
**Commercial Price Point:** **$1.18 USD** (One-Time Premium Purchase · Zero Ads · Zero IAP · Offline-First)  
**Compliance Floor:** WCAG 2.2 Level AA · Section 508 · Zero-Knowledge Local-First Custody  
**Status:** Pre-Development Spike Complete → Ready for Belt Gate 1 Lock-In (*No new code drafted during this phase*)

---

## Part 1: The Pre-Development Research Spike Story — *"Can He Do It?"*

### 1.1 Spike Charter & Core Question
**Spike Title:** `SPIKE-ML-001: Can One Sovereign Pilot Build and Ship a Commercial-Grade, Accessible Android Adventure RPG at $1.18 Without Studio Overhead or AI Drift?`

Most solo indie games fail before launch for three predictable reasons:
1. **Unbounded "Vibe Coding" Drift:** Asking probabilistic AI tools to freestyle features without rigid schemas creates spaghetti state, broken saves, and tone whiplash ("The Ghost Hour Tax").
2. **Engine & Asset Paralysis:** Jumping prematurely into a heavy 3D engine (like Unity or Unreal) without a locked vertical slice buries solo creators under boilerplate, build pipelines, and half-finished greyboxes.
3. **Live-Ops & Monetization Complexity:** Cloud servers, login walls, ad SDKs, and microtransactions multiply maintenance costs and legal exposure, making a sub-$2 indie title financially upside-down.

### 1.2 The Spike Hypothesis (Shift 1: Imagination → Shift 2: Somatic Lock-In)
Using the **Two-Shift Cognitive Model** from ATA Songahm Taekwondo lineage:
- **Shift 1 (Imagination / Rapid Spatial Mapping):** Test whether a single architect can fuse classic 1990s adventure/RPG DNA (**Shadowgate** first-person room exploration + **Maniac Mansion** live multi-character puzzle switching + classic turn-based folklore parley/encounters), real Scottish Clan MacFarlane geography, personal canonical comic art, and a 100% offline synthesized Highland soundscape into a working interactive prototype.
- **Shift 2 (Feel / Somatic Lock-In):** Lock down what actually works in real browser/mobile execution into immutable deterministic schemas (**Poomsae Invariants**) before committing a single dollar or sprint hour to Android store packaging or engine porting.

### 1.3 Feasibility Findings — Answering *"Can He Do It?"*

| Feasibility Axis | Risk Question | Spike Evidence & Verdict |
| :--- | :--- | :--- |
| **1. Technical & Architectural** | Can a solo pilot maintain a multi-room adventure, character switching, audio synthesizer, lore codex, and voxel companion forge without brittle code? | **YES (Proven).** All rooms, puzzles, lore, audio stems, and rules are already decoupled into clean, zero-dependency TypeScript/JSON data graphs running strictly offline with `tsc --noEmit` + production bundling passing cleanly. |
| **2. Android Ecosystem ($1.18 Economics)** | Does a **$1.18 USD** one-time price point make economic sense on Google Play? | **YES (High Margin, Zero Burn).** Google Play's 15% Small Business Service Fee leaves **~$1.00 USD net per sale** (minus applicable regional VAT/tax). Because *MacFarlane's Lantern* is **100% offline-first** (zero cloud database bills, zero runtime LLM API tokens, zero ad SDK compliance overhead), ongoing server burn is **$0.00/month**. Break-even on Google Play's one-time $25 developer registration fee is ~25 copies sold. |
| **3. Packaging Path (Web-First vs. Unity)** | Should the Android ship build wrap the deterministic web runtime or rewrite into Unity C#? | **TWO VIABLE PATHS — CLEAR WINNER FOR V1.0:** Wrapping the verified TypeScript/React build via **Capacitor (Android WebView AAB)** or **TWA** ships to every Android phone, foldable, tablet, and Chromebook in **weeks, not months**, with native TalkBack/DOM accessibility already intact. Unity remains a clean **v2.0 optional port** because the room graph (`macfarlaneWorld.ts`) and rules (`clockworkRulesEngine.ts`) are data-driven and portable. |
| **4. Accessibility & Legal Floor** | Can a solo game realistically hit **WCAG 2.2 AA & Section 508** on Android from day one? | **YES (Major Differentiator).** Very few mobile RPGs support real screen readers (TalkBack), keyboard/Switch Access navigation, zero-time-pressure turns, 48dp touch targets, 4.5:1+ contrast themes, live audio captions, and text-first play. Shipping this natively via semantic HTML/ARIA inside an Android container turns accessibility from an afterthought into a flagship selling point. |
| **5. Visual Identity & IP Safety** | Can the game look commercial and cohesive without copyright infringement or generic fantasy tropes? | **YES (Canonical IP Ready).** Real Clan MacFarlane history (public-domain Scottish geography & folklore: Loch Sloy, Inveruglas, Island I Vow, Cranberry & Cloudberry badges, *"MacFarlane's Lantern"*) paired with the Sovereign Pilot's own 80+ uploaded Uncle Entity / Sovereign Pilot / Shield Maiden Em / Sentinel Rita visual plates creates a completely original, unmistakable commercial identity. |

### 1.4 Research Spike Verdict
**VERDICT: GO — PROCEED UNDER DOJANG LOGIC GOVERNANCE.**  
He *can* do it—and the spike prototype already proves the core gameplay loop, audio engine, folklore tone, and accessibility architecture work together harmoniously. The single biggest threat going forward is **unstructured scope creep**, which is precisely what the **Dojang Logic Agile/Waterfall Hybrid** eliminates.

---

## Part 2: Current State Audit of *MacFarlane's Lantern*

Everything listed below is **already built, compiled, and verified** in the current workspace as the **Spike Prototype (v0.4)**.

### 2.1 Playable Gameplay & Story Systems Implemented
1. **May 2025 Opening Prologue (`src/components/PrologueSequence.tsx`):**
   - 4-plate Shadowgate-style opening sequence:
     - *Plate 1:* May 2025, Ward 4B — a man in a hospital bed, unspoken silence, steady emerald monitor pulse.
     - *Plate 2:* Three figures (**Prime**, **Admin**, **Root**) step from the shadows to protect him.
     - *Plate 3:* Theorizing time travel within one's own lifetime, **The Sovereign Pilot** steps into *The Clockwork Necronomicon* and vanishes.
     - *Plate 4:* Awakening in a strange new Highland land at **Inveruglas Shore** holding **MacFarlane's Lantern**.
   - Full keyboard navigation (`ArrowLeft`, `ArrowRight`, `Enter`, `Escape`) + instant "Skip to Inveruglas" accessibility bypass.

2. **Shadowgate × Maniac Mansion First-Person Adventure Engine (`src/components/ShadowgateViewport.tsx` & `src/data/macfarlaneWorld.ts`):**
   - **8 Interconnected Clan MacFarlane Locations:**
     1. *Inveruglas Landing & Ferry Pier* (`inveruglas_shore`) — Wild Cranberry (*Muileag*) badge, jammed Ferry Winch (2-character puzzle: Prime frees pin → Admin repairs ratchet), Clan MacFarlane marker (*"Loch Sloy · Hoc Tuemur"*).
     2. *Sunken Drove Road · Glen Sloy* (`glen_sloy_road`) — Wild Rowan Tree, Mossy Standing Stone, Hollow Heather Cairn (Prime finds Peat-Oil Flask), Moon-Glass fog gate.
     3. *Stone Bothy & Waystation Hearth* (`waystation_bothy`) — Seelie **Brùnaidh** hospitality parley, Sanctuary Oil Refill, doorway to **WRDLNKDN v7.1 Prop Closet**.
     4. *Em's Green Dragon Hollow* (`green_dragon_hollow`) — **Shield Maiden Em (V4)** canonical art scene, *Green Dragon Grimoire*, Emerald Brazier (free 100% oil refill + calms Prime's static).
     5. *Ben Vorlich Ridge & Cloudberry Moss* (`cloudberry_moor`) — Peat-mire crossing puzzle (Admin bog-planks or Root Old Law stones; Prime's hoverboard obeys Liquid Physics failure), Golden Cloudberry (*Oighreag*) badge, **Sentinel Rita (V5)** Quantum Observer encounter.
     6. *Ruined Castle of Inveruglas Isle* (`inveruglas_isle`) — 16th-century burned MacFarlane island castle, charred heraldry, seized iron portcullis (Admin/Peat Oil puzzle), **Silver Moon-Key** & Peat-Oil Flask.
     7. *Island I Vow (Eilean a' Bhùth / Inishvow) Vault* (`island_i_vow`) — Clan MacFarlane **Double-Seal Vault** requiring Cranberry Badge + Cloudberry Badge + Silver Moon-Key + MacFarlane's Lantern to unlock the **Sovereign Pilot's Clockwork Astrolabe**.
     8. *Moonlit Peel Tower & Convergence Summit* (`peel_tower_lookout`) — Turn-based **Border Redcap** confrontation + Grand Convergence Watch-Beacon finale bridging back to May 2025.
   - **Shadowgate Mechanics:** 6-verb command deck (`Look`, `Take`, `Use`, `Open`, `Speak`, `Ward`), live SCUMM/Shadowgate action sentence construction, item-on-hotspot combination grammar, clickable scene hotspots mirrored by accessible single-tap object buttons, compass exits, and **Lantern Oil & Flame gauge** with fair Osgood-Rupert Failsafe (no unfair softlocks).
   - **Maniac Mansion Mechanics:** Live party switching between **Prime (V1 Glitch)**, **Admin (V2 Patch)**, and **Root/Sage (V3)** with unique perceptions, dialogue, and puzzle capabilities in every room.

3. **Dual-Mode Isometric Valley Map & Turn-Based Encounters (`src/components/IsometricGlenCanvas.tsx`, `src/components/EncounterPanel.tsx`):**
   - Seamless toggle between **Shadowgate Room View** and the **12×12 Isometric Glen Sloy Map** (plus Text-First collapsed mode).
   - Full non-violent **Brùnaidh Hearth Parley** and turn-based **Border Redcap Battle / Ward Encounter** (with **Travelling Luggage Weirdling Assist**).

4. **Governing Rules & Lore Engines (`src/engine/`):**
   - `clockworkRulesEngine.ts` — Quantum Observer Rita state shifts, Tonal Gels, Cassie's Pink Coat progression, Cross-Entity Collision dialogue sparks, Unky-Board Liquid Physics.
   - `wakeMuxEngine.ts` — Quad-Lane execution ledger (`ALP` 40Hz River Pulse, `HCE` Load Shedding, `Shem` 100-letter Highland Thunderword Circuit Breaker + Dead-Letter Queue, `Shaun` Viconian Ouroboros Cycle).
   - `wrdlnkdnEngine.ts` + `WeirdlingFactoryModal.tsx` + `WeirdlingVoxelCanvas.tsx` — **WRDLNKDN Architect v7.1** Waystation Prop Closet for forging retro 3D voxel Travelling Luggage companions with Osgood-Rupert Whimsy Escalation, PNG export, and combat boons.

5. **Procedural Offline Natural-Audio Soundscape (`src/audio/lanternAudioEngine.ts`, `src/components/SoundscapePanel.tsx`):**
   - 100% client-side Web Audio API synthesis (zero external audio file dependencies): Highland Clàrsach, Outlaw Acoustic Folk, 16-bit Chip/Analog Grit, Dynamic Highland Thrash (Border Redcap calm-down scaling), Feynman Bongos, ambient Loch/Hearth/Wind, live audio captions, and Web Speech narration toggle.

6. **Canonical Art & Lore Codex (`src/components/LoreLedgerModal.tsx`):**
   - 11 unlockable Highland folklore & Clan MacFarlane historical entries.
   - **Art Chronicle Tab** showcasing 10 curated canonical plates directly from `/public/assets/aistudio/` (Triad Evolution, Clockwork Necronomicon Triptych, Sovereign Pilot Decision Engine & Cloud Keep, Shield Maiden Em Lodge & Firewall, Sentinel Rita, Quantum Audit Triptych, WRDLNKDN Origin Desk, Heroes' Hearth).
   - Full repository contains **80+ uploaded personal art files** in `/public/assets/aistudio/` ready for expansion into Acts II & III.

7. **Accessibility & Offline Persistence (`src/components/AccessibilityModal.tsx`):**
   - 4 high-contrast WCAG 2.2 AA themes (`Classic 16-Bit Blue`, `High-Contrast Dark`, `High-Contrast Light`, `Warm Amber`), Reduced Motion, Real-World Clock vs. Manual Lantern Dial, 48px touch targets, JSON Save Export/Import, and `localStorage` auto-saving.

### 2.2 Current Codebase File Inventory
- **Orchestrator & Types:** `/src/App.tsx`, `/src/types/game.ts`, `/src/index.css`
- **Data Modules:** `/src/data/glenSloyData.ts`, `/src/data/macfarlaneWorld.ts`
- **Engine Modules:** `/src/engine/clockworkRulesEngine.ts`, `/src/engine/wakeMuxEngine.ts`, `/src/engine/wrdlnkdnEngine.ts`
- **Audio Engine:** `/src/audio/lanternAudioEngine.ts`
- **UI Components (10):** `TitleScreen.tsx`, `PrologueSequence.tsx`, `ShadowgateViewport.tsx`, `IsometricGlenCanvas.tsx`, `EncounterPanel.tsx`, `LoreLedgerModal.tsx`, `SoundscapePanel.tsx`, `AccessibilityModal.tsx`, `WeirdlingFactoryModal.tsx`, `WeirdlingVoxelCanvas.tsx`
- **Canonical Assets:** `/src/assets/images/` (6 Highland 16-bit images) + `/public/assets/aistudio/` (80+ personal Uncle Entity & Sovereign Pilot plates + Lore Omnibus `.md` files)

### 2.3 Honest Gap Analysis (What Is Still Needed for a $1.18 Google Play Release)
1. **Room Artwork Parity:** Em's Hollow, Cloudberry Moor (Rita), and Island I Vow (unlocked) display high-detail illustrated plates, while the remaining outdoor/castle rooms currently render procedural HTML5 Canvas dioramas. Upgrading all rooms to high-resolution cohesive painted/pixel plates (or curated composites from the existing `/public/assets/aistudio/` library + custom Highland landscapes) will raise commercial polish significantly.
2. **Content Depth for Commercial Value ($1.18):** Currently **Act I (8 Rooms, ~20–30 minutes)** is complete. A paid $1.18 Android adventure RPG should target **2–4 hours of relaxed replayable exploration** across **3 Acts (20–24 interconnected rooms)**, additional Seelie/Unseelie folklore encounters (e.g., *Each-Uisge* Loch Kelpie parley, *Glaistig* of Arrochar, *Bean-Nighe* ford omen), and multi-character split-party puzzles.
3. **Android Wrapper & Hardware Integration:** Needs Capacitor Android shell (`android/`), `AndroidManifest.xml`, Android Back-button handling, Web Audio auto-resume on Android lifecycle pause/resume, adaptive icons, splash screen, APK/AAB signing, and physical device testing (Phone, Foldable, Tablet, Chromebook, TalkBack).
4. **Automated Poomsae QA Harness:** Needs deterministic Playwright E2E + axe-core WCAG 2.2 AA audit tests (`golden-template.ts` enforcement) so every sprint passes zero-regression verification before merge.

---

## Part 3: The "Dojang Logic" Agile / Waterfall Hybrid Project Architecture

### 3.1 How the Hybrid Works
Traditional Waterfall is too rigid for creative game design; pure Agile drifts into scope bloat and broken architecture under solo/AI execution. **Dojang Logic** locks them together cleanly:

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    WATERFALL SKELETON (POOMSAE GATES)                   │
│  Immutable Belt Gates: Architecture · Schema · WCAG 2.2 AA · Lore Canon │
│  AI agents CANNOT alter Gate invariants. Sovereign Pilot holds Veto.    │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                AGILE MUSCLE (SERIAL KATA SPRINTS · 1 WEEK)              │
│  Single-tasking execution packets (SAS / COMT rs4680 GG aligned):       │
│  [Shift 1: Map/Build Slice] → [Brute Force Solder/Lint] →               │
│  [Automated WCAG + Build Gate] → [Shift 2: Pilot Somatic Sign-Off]      │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                 WAKE-MUX 4-TRACK PARALLEL DISCIPLINE                    │
│  Track 00 (ALP/Memex): Lore Canon, Room Graph JSON & Save Schema        │
│  Track 01 (HCE/Kernel): Android Thermal/Battery, Oil/Audio, Viewport    │
│  Track 02 (Shem/Audit): WCAG 2.2 AA, Section 508, Copyright & Sand Gate │
│  Track 03 (Shaun/Synth): Room Art Plates, Voxel Assets & AAB Packaging  │
└─────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Non-Negotiable Poomsae Invariants (Frozen Across All Belts)
1. **Zero Copyright Infringement:** 100% original characters/assets or authentic public-domain Scottish & Celtic folklore. Zero Hollywood fairies, zero copied RPG assets.
2. **Sovereign Interrupt Authority (Human Custody G=1):** No autonomous AI changes ship without passing deterministic TypeScript/schema checks and explicit Sovereign Pilot approval.
3. **WCAG 2.2 AA & Section 508 Floor:** Every new screen, hotspot, puzzle, and modal must ship with keyboard navigation, screen-reader parity, 48dp touch targets, explicit text+number states (never color-only), reduced motion, and zero twitch/timer softlocks.
4. **Offline-First & Zero-Knowledge Local Custody:** Zero mandatory logins, zero telemetry trackers, zero ads, zero runtime cloud billing. Works on an airplane or in the Scottish Highlands with zero signal.
5. **Data-Driven Engine Boundary:** All rooms, puzzles, items, dialogue, and encounters live in pure JSON/TypeScript data modules—never hardcoded inside UI render loops—preserving clean portability to Unity or other runtimes later.

---

## Part 4: Belt-by-Belt Roadmap to Google Play ($1.18 USD)

### White Belt (Gate 0 — COMPLETED): Pre-Development Research Spike
- **Status:** **PASSED (`SPIKE-ML-001`)**
- **Deliverables Verified:** Playable 8-room Shadowgate × Maniac Mansion vertical slice, May 2025 Prologue, real Clan MacFarlane landmarks/badges (Inveruglas, Glen Sloy, Island I Vow, Cranberry & Cloudberry), procedural Web Audio soundscape, WRDLNKDN v7.1 Prop Closet, Wake-Mux & Clockwork Rules engines, WCAG 2.2 AA theme/accessibility foundation, 80+ personal art assets staged.

### Yellow Belt (Gate 1 — Waterfall Lock): Golden Schema & Engine Lock-In
- **Waterfall Freeze Deliverables:**
  - Lock canonical JSON/TypeScript schemas (`golden-template` contracts) for `RoomDef`, `PuzzleRule`, `EncounterDef`, `SaveState v5` (with automatic migration from v1–v4), and `AssetManifest`.
  - Decide final **Android Packaging Engine** (Recommended: **Option A — Capacitor Android AAB** for v1.0 launch; see Section 5).
  - Map all 80+ existing `/public/assets/aistudio/` images into an official **Asset Manifest** (assigning every usable plate to Act I–III rooms, Codex entries, memory flashes, or portraits; stripping unused duplicates to keep Android APK/AAB size lean under 60 MB).
- **Exit Gate:** Schema spec signed off by Sovereign Pilot; zero unused bloat in production asset bundle.

### Green Belt (Gate 2 — Agile Katas 1–3): Act I Art Polish & Split-Party Depth
- **Kata 1 (Visual Cohesion):** Upgrade all 8 Act I rooms to consistent high-craft illustrated scenes (combining curated uploaded art plates + bespoke Highland backdrops for Inveruglas, Glen Sloy, Bothy, Inveruglas Isle, Island I Vow, and Peel Tower) with subtle animated lantern glow & moonlight layers.
- **Kata 2 (True Maniac Mansion Multi-Room Character Switching):** Allow leaving **Prime**, **Admin**, and **Root** in *different* rooms simultaneously (e.g., Admin holds open the Inveruglas portcullis counterweight while Prime slips into the guardhouse, or Root reads an Island I Vow inscription while Admin tunes the shore winch) + cross-character item handoffs.
- **Kata 3 (Shadowgate Tactile Polish):** Add atmospheric room-entry narration beats, inspectable inventory close-up modal, hint/oracle whisper via Sentinel Rita (so players never get stuck), and per-room soundscape stingers.
- **Exit Gate:** Act I plays like a finished commercial chapter from Prologue to Convergence with zero dead ends.

### Blue Belt (Gate 3 — Agile Katas 4–6): Acts II & III Expansion (Commercial Full-Game Scope)
Expand from 8 rooms (~30 min) to **20–24 interconnected rooms (2.5–4 hours)** rooted in authentic Loch Lomond / Clan MacFarlane geography & Scottish folklore:
- **Act II — The Arrochar & Loch Long Crossing (6–8 Rooms):**
  - *Tarbet Isthmus* (historic overland Viking/Clan MacFarlane boat portage between Loch Lomond & Loch Long)
  - *Arrochar Stone Jetty & Kelpie Shallows* (non-violent *Each-Uisge* / Water-Horse boundary puzzle)
  - *The Cobbler (Ben Arthur) Crag Trail* & *Whispering Cairn*
  - *The Spirit Market at Full Moon* (unlocks only under MacFarlane's Lantern; trade Highland herbs/craft relics with Good Neighbours without careless debts)
- **Act III — The Sovereign Pilot's Clockwork Anchor (6–8 Rooms):**
  - *Sunken Vault Beneath Island I Vow* (deep Shadowgate dungeon wing with rotating brass calendar rings tied to May 2025)
  - *The Unspoken Ward Echo (Memory Mirror Chamber)* — playable convergence between the Highland Feywild and Ward 4B
  - *Three Distinct Folkloric Endings* driven by hospitality law, Clan MacFarlane oath stewardship, and the Viconian Ouroboros Cycle (New Game+ *Riverrun* mode preserving Lore Ledger, Travelling Luggage collection, and XP).
- **Exit Gate:** Complete 3-Act playthrough tested end-to-end; zero copyright violations; zero softlocks.

### Red Belt (Gate 4 — Agile Katas 7–8): Android Ecosystem Packaging & Universal Device Matrix
- **Kata 7 (Capacitor Android Build Pipeline):**
  - Wrap the verified static Vite build in **Capacitor (Android)** generating a signed **Google Play App Bundle (`.aab`)**.
  - Wire native Android hardware hooks: Hardware Back Button → in-game menu/confirm, Android App Pause/Resume → clean Web Audio suspend/resume, Safe Area insets for camera cutouts/foldables, persistent `Capacitor Preferences` / filesystem backup alongside `localStorage`.
  - Optimize WebP/AVIF asset compression so total AAB download stays fast (< 50 MB) on low-end Android phones.
- **Kata 8 (Universal Android & Accessibility QA Matrix):**
  - Automated Playwright + `axe-core` WCAG 2.2 AA suite covering every room, modal, and encounter.
  - Real-device verification across:
    1. Compact Android Phone (portrait & landscape, 1-handed 48dp touch targets)
    2. Android Foldable (unfolded dual-pane Shadowgate + Ledger layout)
    3. Android Tablet & Chromebook (full keyboard shortcuts + mouse/touch parity)
    4. Android **TalkBack** screen reader + **Switch Access** + Reduced Motion verification.
- **Exit Gate:** Zero critical/serious WCAG violations; 60fps smooth rendering on budget Android hardware; zero audio clicks on backgrounding.

### Black Belt (Gate 5 — Waterfall Release): Google Play Store Launch at $1.18 USD
- **Commercial Launch Checklist:**
  - Google Play Console setup ($25 one-time registration) + Small Business 15% fee enrollment.
  - Pricing locked at **$1.18 USD** (one-time purchase, automatic regional parity, zero ads, zero IAP, "Offline Playable" badge).
  - Store listing assets: Feature Graphic (1024×500), 8 phone/tablet/Chromebook screenshots, authentic Highland + Shadowgate × Maniac Mansion copy, explicit Accessibility declaration (TalkBack, Keyboard, High Contrast, Captions, Zero Time Pressure).
  - IARC Age Rating (target **Everyone 10+ / PEGI 7** — folklore tension, zero gore, Osgood-Rupert safety floor).
  - Privacy Policy: Clean **"Zero Data Collected"** declaration (100% local-first offline storage).
  - Closed Beta (Google Play's mandatory 12-tester / 14-day closed testing requirement for personal accounts) → Production Rollout.

---

## Part 5: Android Engine Decision Matrix (Capacitor vs. Unity)

| Criterion | Path A: Capacitor Android AAB (Recommended for v1.0) | Path B: Unity C# Full Rewrite (Optional v2.0) |
| :--- | :--- | :--- |
| **Time to Play Store ($1.18)** | **4–8 weeks** (builds directly on the working TypeScript codebase) | **6–12 months** (requires full rewrite of UI, audio synth, saves, and accessibility) |
| **WCAG 2.2 AA / TalkBack** | **Native & Immediate** (real semantic DOM, ARIA live regions, Chrome/Android WebView TalkBack) | **High Effort** (requires paid accessibility plugins or custom native Android bridge code) |
| **Procedural Audio Engine** | **Already Complete** (`lanternAudioEngine.ts` runs natively in Android WebView) | Must rewrite DSP synthesizer in C# `OnAudioFilterRead` or pre-render large WAV/OGG banks |
| **Chromebook & Foldable Support** | **Native Responsive CSS Grid** automatically adapts from 360dp phone to 1440dp Chromebook | Requires manual Canvas Scaler + multi-aspect UI layout engineering |
| **Solo Maintenance Burden** | **Low** — one TypeScript codebase powers Web demo + Android Play Store + Desktop PWA | **High** — separate C# editor project, large binary scenes, harder version control |
| **Portability Guarantee** | Keeping `macfarlaneWorld.ts` & `clockworkRulesEngine.ts` strictly data-driven lets you export rooms/puzzles to Unity JSON anytime later. | — |

---

## Part 6: Active Direction & Immediate Next Sovereign Pilot Decisions

No new code has been drafted. To unlock **Yellow Belt (Gate 1)** cleanly under Dojang Logic, the Sovereign Pilot only needs to ratify three decisions:

1. **Android Packaging Lock:** Confirm **Path A (Capacitor Android AAB from our data-driven TypeScript core)** for the $1.18 v1.0 Play Store launch (keeping Unity as a clean v2.0 option if sales justify a 3D/shader overhaul).
2. **Art Strategy Lock for All Rooms:** Confirm whether we should map the remaining rooms using **curated plates from your existing 80+ `/public/assets/aistudio/` library** (zero extra art cost, fastest ship) or commission/generate dedicated Highland room illustrations for Inveruglas, Glen Sloy, Inveruglas Isle, and Island I Vow.
3. **v1.0 Launch Scope Lock:** Choose between:
   - **Tight Commercial v1.0 ("Chapter 1: Inveruglas to Island I Vow")** — Polish the 8 core rooms + split-party switching + full art + Android AAB launch fast, then release Acts II & III as free updates; **OR**
   - **Full 3-Act Edition (20–24 Rooms)** — Build Acts II (Tarbet/Arrochar) & III (Deep Vault & Unspoken Ward) before Google Play Closed Beta.

---

*End of Pre-Development Spike & Dojang Logic Blueprint (`ML-DOJANG-SPIKE-001`). Sovereign Interrupt Authority remains with Node 118.*


---

## Part 7: Additive Alignment Ledger — `v0.5.2-Alpha` (`MACFARLANE_LANTERN_ROAD_SO_FAR`)

*(Append-Only Update — Preserving All Prior Blueprint Context)*

### Synchronized Deliverables Built & Verified
1. **Capacitor Android 16 (API Level 36) Native WebView Packaging:**
   - Added `/capacitor.config.ts` locking `androidScheme: 'https'`, `hostname: 'localhost'`, `cleartext: false`, dark mode boot (`#0b1426`), and `Keyboard.resize: 'body'`.
   - Added `/android/app/src/main/AndroidManifest.xml` with **zero network permissions**, multi-window resizing (`resizeableActivity="true"`), and optional touchscreen/gamepad/PC features for full phone, foldable, tablet, and Chromebook parity.
   - Decoupled semantic DOM + ARIA live regions remain natively exposed to Android TalkBack (strictly avoiding canvas-only black-box runtimes).
2. **Accessible Landmark Compass (`src/components/AccessibleLandmarkCompass.tsx`):**
   - Plain-text, TalkBack-ready (`aria-live="polite"`) orientation readout displaying current room, Gaelic title, sky/moon phase, lantern oil %, Waystation tier, direct cardinal bearings with lock guidance, and single-tap `48×48 dp` fast-travel across all discovered regions.
3. **Admin's 3-Tier Waystation Restoration & Agnostic Nutrient Architecture (`src/data/anaCraftingData.ts`, `src/components/WaystationCraftingModal.tsx`):**
   - **Restoration Ladder:** Tier 1 *Hearth Core* → Tier 2 *Rowan & Salt Perimeter* (+15 Max Resolve, blocks *The Sluagh*) → Tier 3 *Moon-Glass Lantern Beacon* (halves compass travel oil drain).
   - **ANA Field Crafting & Somatic Calibration:** *Warm Bannocks & Fresh Cream* (Sync-Protocol), *Medicinal Cranberry Poultice* (ANA Tier 10 Alchemical Precision), *Cloudberry & Heather Cordial* (Adaptive Environmental Fuel), *Vagal Safety Anchor Ration* (ANA Tier 12 monotropic damper calming Prime), and *Rowan & Cold Iron Boundary Charm*, calibrated by *The Pinch*, *The Scosch*, *The Dash*, *The Palm-Full*, and *The Ancestral Halt*.
4. **Expanded Ancestral Clan MacFarlane Lineage & Full Seelie/Unseelie Bestiary (`src/data/glenSloyData.ts`):**
   - Recorded *Barony of Arrochar & Clann Phàrlain* (Gilchrist de Arrochar c. 1225–1230, Pàrlan c. 1290–1354, 1568 Battle of Langside motto *"This I'll Defend"*, *"Loch Slòigh"*, pipe tunes *"Thogail nam Bò theid sinn"* & *"Spaidsearachd Chlann Phàrlain"*).
   - Recorded *The Migration Ledger* (Highlands → County Tyrone, Ulster 1650–1717 → Chester County, PA → Virginia Regulators → Stones River, TN Benjamin McFarlin 1,000-acre grant → 1851 Sabbath Override → 1902 Agra, OK William Henry McFarlin → Nina Christine McFarlin 1931–2011).
   - Recorded full Seelie & Unseelie Bestiary (*Bean-nighe*, *Seelie Court Heralds*, *The Sluagh*, *Shellycoats*, *Each-uisge*) alongside *Brùnaidh*, *Cait Sìth (Rita)*, and *Border Redcap*.
5. **Equal-XP Parley / Ward / Battle Parity:** Confirmed and preserved across both Seelie (`+45 XP`) and Unseelie (`+90 XP`) encounters with zero reflexes or timers required.
