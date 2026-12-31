# Brag Plan: ApplyFlow

## What is this app?
ApplyFlow is a zero-build, 100% local Chrome MV3 extension and Profile Studio that parses a PDF, DOCX, or TXT resume once and fills multi-section job applications—including Experience, Projects, Education (College, 12th, 10th), Skills, Radios, Selects, and Custom Q&A—in a single click.

## The angle
Apple × Vercel × Linear precision engineering applied to the most tedious ritual in tech hiring: re-typing the same 60 fields into every application form. No cloud backend, no API keys, no trackers—just deterministic resume parsing, safety-first DOM guards, and instant one-click autofill.

## Hook (first 2-3 seconds)
A stark obsidian canvas opens with crisp, surgical typography: "One resume. Sixty form fields. Every single time."—paired with an accelerating stack of repetitive application inputs dissolving cleanly into the ApplyFlow mark.

## Key moments (the middle)
- **Profile Studio (`options.html`)**: Resume file drops in; coordinate-ordered PDF extraction populates all 10 sections cleanly, climbing the Profile Completeness meter to 94%.
- **One-Click Fill All (`popup.html` + `tests/demo.html`)**: Popup auto-scans the multi-section application form, scores field confidence (`98%`, `95%`, `82%`), and a single click on `⚡ One-Click Fill All Details` populates Contact, Links, Skills, Degree `<select>`, Work Mode radios, Experience #1–#2, and Project #1–#2 simultaneously with emerald verification highlights and instant Undo.
- **Safety Boundaries & Architecture**: Explicit safety locks hold `Father's Name`, `Emergency Contact`, `Password`, `OTP`, `Terms` checkboxes, and `LinkedIn` DOM untouched—backed by pure `core.js` + `page.js` with zero network calls.

## User flow worth showing
1. **Entry**: Drop or paste a resume into Profile Studio (`Asha Verma` placeholder dataset used on screen to keep private user PII off public video).
2. **Key Action**: Open the application form and click `⚡ One-Click Fill All Details`.
3. **Result**: All matched sections fill accurately in one pass while safety-guarded fields stay empty and `Undo last fill` stands ready.

## Tone
- Preset: `polished`
- Creative direction: `Apple × Vercel × Linear` — obsidian dark ground, crisp 1px borders, surgical hierarchy, calm momentum, zero generic fluff.
- Interpretation: Disciplined pacing across 60 seconds; fast crisp entrances (0.3–0.5s) into dead-still readable holds, using subtle radial light and hairline motion rather than loud bounce or clutter.

## Format: landscape — 1920x1080 (30fps)
## Duration: 60s

## Visual identity (from the project)
- Background: `#0B1120` (obsidian deep slate from `style.css` dark theme) with `#111827` / `#172033` elevated cards and `#263246` borders
- Accent: `#3B82F6` (cobalt primary) and `#10B981` (emerald verified fill highlight)
- Text: `#F1F5F9` primary ink, `#94A3B8` muted secondary
- Display font: `Inter` (clean geometric sans matching system-ui studio hierarchy)
- Body font: `Inter` + `JetBrains Mono` for scores, code, and metadata badges
- Strongest visual element: The Profile Studio completeness workbench + the Popup `⚡ One-Click Fill All` hero action pulsing emerald outlines across multi-section fields.

## Share copy (draft)
Built ApplyFlow — a zero-build, 100% local Chrome extension that parses your resume once and fills multi-section job applications in one click, with strict safety guards and zero network calls.

## Audio direction
- Role: Warm, steady, precision tech bed with sparse motion-matched UI SFX.
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (109.96 BPM, 117.36s duration, sliced cleanly across 0–60s).
- Music treatment: `0.32` volume, `0.5s` fade-in at `0s`, smooth `2.0s` fade-out ending cleanly at `60.0s`.
- Music cue guidance: Precomputed preset `happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json` (109.96 BPM). Strong cues in 0–60s: `8.74s` (0.99), `13.11s` (0.98), `17.47s` (0.99), `22.93s` (1.00), `27.30s` (0.99), `32.74s` (0.998), `38.20s` (0.99), `44.74s` (1.00), `51.29s` (1.00). Beat grid intervals ~0.545s across 0–60s.
- Audio-reactive treatment: Subtle; music bass/RMS gently modulates the hero cobalt/emerald radial aura and studio card glow at build time (no waveform bars or strobing).
- SFX posture: Sparse-to-moderate, low/medium HF risk only (`interface/drop_001.ogg`, `interface/click_003.ogg`, `impact/impactSoft_medium_001.ogg`, `impact/impactBell_heavy_000.ogg`, `interface/switch_007.ogg`).
- Audio-coupled moments: Resume drop land, section rail sequential arrival, `⚡ One-Click Fill All` cursor click + emerald fill sweep, safety shield lock, closing brand mark hit.
- Restraint rule: Keep SFX clean and tactile; never stack loud bright impacts on rapid micro-items.

## Storyboard

### Scene 1 — Hook: The Application Tax — 6s (0.0s – 6.0s)
Visual: Frame opens immediately with crisp hero headline `"Same resume. Sixty fields. Every single time."` over an obsidian stage while faint repeating form-field chips (`Full Name`, `Email`, `Company`, `Start Date`, `12th Board`, `Project Stack`) drift past in structured rows. At 4.6s, the repeating clutter blurs away into a sharp cobalt line.
Sequential/interaction: 4 repeating field-label rows arrive cleanly one by one on alternate beats (`~1.09s`, `2.19s`, `3.27s`, `4.39s`).
Audio intent: Quiet anticipation over clean pulse opening.
Audio-coupled idea: Soft drop accents on the staggered field cards (`interface/drop_001.ogg`).
Transition mood: Morph / Blur swap → Scene 2.

### Scene 2 — Reveal: ApplyFlow — 6s (6.0s – 12.0s)
Visual: The `AF` geometric mark locks center-left beside `"ApplyFlow"` and the exact project tagline `"Upload once. Fill anywhere."` (beat-locked to strong cue `8.74s`). Below, three crisp monochrome architecture pills appear: `Chrome MV3` · `Zero Build Step` · `Zero Network Calls`.
Sequential/interaction: Mark + Title lock on strong cue (`8.74s`), followed by 3 architecture pills settling on consecutive beats.
Audio intent: Confident arrival where the full groove lands.
Audio-coupled idea: Warm resonant soft impact at the reveal (`impact/impactSoft_medium_001.ogg` near `8.74s`).
Transition mood: Clean slide → Scene 3.

### Scene 3 — Profile Studio: Parse Once — 12s (12.0s – 24.0s)
Visual: Recreates the actual Profile Studio UI (`options.html`) with the sticky left section rail (`Personal`, `Links`, `Summary`, `Skills`, `Experience`, `Projects`, `Education`, `Leadership`, `Preferences`, `Custom Q&A`), drag-and-drop resume zone (`asha-verma-resume.pdf` synthetic sample), and animated Profile Completeness bar climbing `0% → 94%`. Shows structured extracted cards: `B.Tech Cybersecurity · 2026`, categorized Skills badges, Experience #1–#2, and Class 12 & 10 records.
Sequential/interaction: Resume file pill drops into the dropzone (`13.11s` strong cue), triggers instant parse sweep, completeness meter fills smoothly (`14.2s–16.4s`), and 4 key extracted section cards land one by one (`17.47s` strong cue window) with readable holds.
Audio intent: Crisp software precision—satisfying drop and soft switch clicks as sections populate.
Audio-coupled idea: Resume drop (`interface/drop_001.ogg`) + subtle completion chime (`impact/impactBell_heavy_000.ogg` quiet at `17.47s`).
Transition mood: Carry across → Scene 4.

### Scene 4 — One-Click Fill All Details — 14s (24.0s – 38.0s)
Visual: The centerpiece product demo (`popup.html` + `tests/demo.html`). Left/center shows the multi-section application form (`Personal`, `Degree <select>`, `Work Mode` radios, `Experience 1 & 2`, `Project 1 & 2`, `12th & 10th`). Right-top floats the crisp ApplyFlow Popup showing `"24 fields found · 21 ready"` and the hero button **`⚡ One-Click Fill All Details`**. A minimal cursor glides onto the button and clicks (`27.30s` strong cue); instantaneously, form inputs populate with `Asha Verma` sample data, `<select>` switches to `B.Tech`, `Remote` radio selects, Experience/Project cards fill, and every filled field pulses with ApplyFlow's signature `#10B981` emerald outline. Popup updates to `"21 of 21 filled ✓"` with `Undo last fill` ready.
Sequential/interaction: Cursor clicks button (`27.30s`), then 4 major form clusters illuminate sequentially across `28.5s–33.5s` (`Contact & Links` -> `Skills & Education` -> `Experience 1 & 2` -> `Projects & Radios`), holding clearly until `38.0s`.
Audio intent: Hero payoff—clean click followed by rhythmic confirmation ticks as fields populate.
Audio-coupled idea: Crisp cursor click (`interface/click_003.ogg` at `27.30s`), light confirm ticks, and `32.74s` strong-cue completion resonance (`impact/impactBell_heavy_000.ogg`).
Transition mood: Whip / Clean slide → Scene 5.

### Scene 5 — Built-in Safety & Architecture — 12s (38.0s – 50.0s)
Visual: Two balanced Linear-style dark glass columns:
- Left (`Safety Boundaries`): Shows guarded fields staying strictly untouched (`Father's Name`, `Emergency Contact`, `Password`, `OTP`, `Terms & Conditions` checkbox) plus `LinkedIn Read-Only Quick Copy Mode`.
- Right (`Zero-Dependency Stack`): Real architecture metrics grounded in the repo—`core.js` Pure Matcher · `page.js` Shadow DOM & ARIA Scanner · `pdf.min.mjs + mammoth.js` Offline Parsing · `chrome.storage.local` Only.
Sequential/interaction: Left safety guard items lock in (`38.20s` strong cue) while right architecture rows settle cleanly (`44.74s` strong cue) with generous hold time for engineers/CTOs/recruiters to read.
Audio intent: Calm, authoritative confidence; restrained switch/lock SFX.
Audio-coupled idea: Subtle toggle lock sounds (`interface/switch_007.ogg`) on the safety shield.
Transition mood: Slow crossfade / blur swap → Scene 6.

### Scene 6 — Outro & Builder Credit — 10s (50.0s – 60.0s)
Visual: Clean obsidian stage settles on strong cue `51.29s`. Centered `AF` brand mark, **ApplyFlow**, `"Upload once. Fill anywhere."`, followed cleanly by `"Built by Aaditya Kumar"` and `"Open-source Chrome MV3 Extension · Localhost Studio Ready"`. Holds rock-solid for final 6+ seconds while background radial glow gently breathes with the music fade-out.
Sequential/interaction: Wordmark lands at `51.29s` strong cue, builder credit reveals smoothly at `52.9s`, full lockup holds still through `60.0s`.
Audio intent: Resolving bell accent on brand lockup, then smooth `2.0s` music fade to silence at `60.0s`.
Audio-coupled idea: Final resonant bell (`impact/impactBell_heavy_000.ogg` at `51.29s`).
Transition mood: Fade out.

**Music mood for this video:** steady, minimal, precision upbeat (`vol-12`, 109.96 BPM)
**Audio summary:** Clean upbeat precision bed enters smoothly over the hook, punctuates the reveal, Resume Studio parse, and One-Click Fill payoff on strong musical beats, then fades out cleanly under the final lockup.
