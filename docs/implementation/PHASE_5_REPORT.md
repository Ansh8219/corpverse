# Phase 5 — high-fidelity comparison and creative refinement

## Result

Phase 5 refined the existing implementation in place. It did not replace the Phase 3 renderer, route system, content boundary or application architecture. The work focused on measured composition, pacing and interaction differences between Reconnect Method and Corpverse.

The result is not described as pixel-perfect. Corpverse uses different content, a different wordmark and temporary procedural media; those inputs impose visible differences that CSS and motion tuning cannot legitimately remove.

## Evidence and method

Both sites were opened and inspected with Chrome DevTools at 1440×900, 1920×1080, 820×1180 and 390×844. A DevTools-protocol capture runner then measured every section and captured the viewport at each section's 50% relative position. Reference, Phase 4 before-state and Phase 5 after-state material is stored in [`phase-5/`](phase-5/).

- Interactive side-by-side viewer: [`comparison.html`](phase-5/comparison.html)
- Reference midpoints: `phase-5/reference/<viewport>/`
- Refined midpoints: `phase-5/after/<viewport>/`
- Phase 4 baseline: `phase-5/before/<viewport>/`
- WarmReveal states: `phase-5/warm-reveal/`
- Per-viewport measured geometry: `metrics.json` inside each reference/after viewport folder

Phase 4 did not contain a 1920×1080 capture, so that viewport has reference/after evidence but no retrospective before-state.

## Measured layout comparison

The original Phase 4 page was 16,687 px tall at 1440×900, versus 16,083 px for the live reference document. More importantly, that similar total concealed incorrect section pacing: process was roughly 1,560 px too tall, programs 680 px too short, the quiz 348 px too tall and about 510 px too tall.

After refinement, the section geometry is aligned rather than merely the total page height:

| Viewport | Result |
|---|---|
| 1440×900 | Hero, programs, process, archive and contact match measured heights; about differs by 7 px, journal by 15 px and participation by 2 px. Credibility includes the reference's separate 170 px marquee within the Corpverse section boundary. |
| 1920×1080 | Every section remains within 119 px after the final contact clamp; most differences are below 45 px. This is under 4% for every long-form section. |
| 820×1180 | Hero and archive match; all sections are within 58 px of the reference. |
| 390×844 | All sections are within 47 px; six are within 10 px. There is no horizontal overflow. |

The two quiet separator intervals after the enquiry finder and participation section were restored. They now act as deliberate breathing spaces with a single measured rule instead of accidental blank space.

## Section findings and implemented changes

### 1. Hero

**Finding.** Phase 4's title was nearly twice the reference's measured 66.24 px desktop size. Its line height and negative tracking made the composition feel like a generic sports campaign rather than a controlled editorial hero.

**Change.** Desktop type now resolves to 4.6vw (66.24 px at 1440), uses a calmer line height, and occupies the same right-side proportion as the reference. The supporting line was raised to the reference's large editorial scale. Aperture, grayscale film, exclusion lockup, scroll-linked 1.05→1.20 scale and 8% vertical travel were preserved.

**Intentional difference.** Corpverse retains its word lockup and padel development film. The reference's custom vector mark and human close-up cannot be reproduced without copying its identity or replacing Corpverse media.

### 2. Credibility

**Finding.** Proofs and statement were over-spaced while the complete section-plus-marquee sequence was too short.

**Change.** Statement scale, proof height and internal gaps were reduced; the complete sequence now occupies the reference's 1,203 px section-plus-marquee rhythm at desktop. The paper tint was removed from the section to recover the reference's crisp white editorial field. Scroll word contrast was retained at an accessible resting value.

### 3. Program index

**Finding.** Desktop rows were too compressed, while tablet and phone inline media was too shallow. The active-image change was a single generic wipe.

**Change.** Desktop now matches the 2,100 px reference height, row type approaches the measured 136.8 px program scale, and the stage remains sticky at the approved offset. Tablet and mobile media ratios were independently tuned to reproduce the tall responsive story. Image changes now reuse the seven-slice Phase 3 reveal rather than a plain fade or single clip.

### 4. Enquiry finder

**Finding.** The full green background read as a corporate-template block and made the section 200–500 px too tall on responsive layouts. Selection changed content without the reference's visual cover.

**Change.** The white editorial field is restored, with Corpverse green reserved for progress. Choices invert to ink on hover/focus. Six measured cover bands now conceal the swap, retract from the opposite edge and move focus to the first option in the new question. The final phone height differs by 47 px.

### 5. Process

**Finding.** The Phase 4 version was the largest structural outlier. Oversized heading geometry and large portrait rows produced 4,728 px instead of 3,167 px at desktop. It also lacked reversible progress tracks and true image slices.

**Change.** The heading now uses the measured 54.72 px scale, the grid and portrait proportions were rebalanced, and section height is 3,167 px at 1440. Each step has a green track scrubbing from `top 65%` to `bottom 45%` with a 0.4 s catch-up. Images use the shared sliced reveal. Responsive row padding and ratios were tuned independently; mobile differs by 27 px.

### 6. About / WarmReveal one

**Finding.** The manifesto was oversized and consumed most of the viewport. Tablet incorrectly retained a two-column profile.

**Change.** Manifesto scale and vertical intervals were reduced, desktop remains sticky, and tablet now stacks the portrait and text in reading order. Heights differ by 7 px desktop, less than 1 px tablet and 2 px phone.

### 7. Event notes

**Finding.** The dark full-viewport block was an unrelated creative direction and the slide change was a generic rise.

**Change.** The white editorial field and asymmetric index were restored. Ink strips now cover the stage during replacement. Manual controls and the evidence-backed eight-second archive cadence remain. Inactive controls were raised to AA contrast. No testimonial language was introduced.

### 8. Participation

**Finding.** Beige treatment weakened the ruled-plan hierarchy and responsive card heights did not follow the reference.

**Change.** White field, controlled plan heights and viewport-specific pacing now reproduce the three-across/tablet and stacked/phone behavior. Historical Cup 5.0 terms remain explicitly labeled rather than being presented as a live price.

### 9. Journal / WarmReveal two–four

**Finding.** Desktop was 374 px too tall and tablet cards were over-spaced.

**Change.** Section padding, header interval and card frame caps were tuned per breakpoint. Final differences are 15 px desktop, 18 px tablet and 4 px phone. All three cards keep independent touch focus and the shared GPU renderer.

### 10. Contact

**Finding.** The original Phase 4 panel was too short on tablet/phone and its wide-screen viewport-height formula overgrew at 1920.

**Change.** The dark-on-warm-paper composition now matches the reference section height at 1440 and is within 3 px at tablet and phone. Desktop height uses a bounded clamp so 1920 does not inherit the earlier 182 px overshoot. Corpverse keeps enquiry intents rather than copying the reference appointment controls.

**Unavoidable difference.** Verified direct contact details and five approved FAQ answers are unavailable. The implementation therefore cannot reproduce the reference's populated lower contact region without fabricating business information.

## Motion comparison

- The initial loader plus hero introduction spans the same overall multi-stage cadence as the reference: loader/curtain first, then aperture, masked lines, supporting copy and chrome.
- Hero exit remains direct-scrub and linear.
- Masked row entrances retain `top 88%`, 1.1 s `expo.out` timing.
- Program image activation still uses the 58% viewport line plus pointer/focus control.
- The enquiry swap now has a 0.42 s cover and 0.7 s opposing retract rather than instantaneous replacement.
- Process progress is reversible and scrubbed; image entrances use horizontal slices.
- The archive stage now performs an ink cover/retract during replacement.
- Marquee velocity/skew and hover slowdown remain driven by the approved shared primitive.
- Lenis remains `lerp: 0.1`, GSAP-ticker driven, with ScrollTrigger updates and lag smoothing disabled.
- CSS sticky remains responsible for program, process and about geometry; no pinning was introduced.
- Reduced-motion still bypasses Lenis, scroll transforms and the WebGL overlay.

## WarmReveal comparison

The renderer was inspected rather than rewritten. Its implementation already matches the measured reference pipeline:

- ink `#12120F`, paper `#E9D6C4`;
- luminance ramp 0.06–0.90 and 35% square-root tone mix;
- procedural grain amplitude 0.02;
- dye threshold 0.02–0.45;
- 64 CSS px pointer radius, velocity push 900;
- fade 2.2, cutoff 0.004 and focus damping 0.45;
- 72/48 simulation grid, 192/128 dye resolution and 10/6 pressure iterations;
- 1.5/1.25 DPR caps and viewport-center touch focus.

New evidence demonstrates print rest, an irregular swept color wake, return to print and mobile center-focus. Rewriting the renderer would have introduced risk without a demonstrated visual gap.

The remaining WarmReveal difference is media-driven. Grain and tonal mapping depend on source luminance, color distribution and crop. Accurate final comparison requires four distinct approved Corpverse photographs rather than one procedural still reused with different focal points.

## Art-direction corrections

The refinement removed the two largest template signals: large unrelated color-block sections and uniformly oversized display type. Corpverse green now behaves as an accent in progress, tracks and select interactions. White space, rules, type and media carry the page, which is closer to the reference's disciplined editorial system.

Temporary-media labels remain visible where context is necessary. No generated customer quote, team identity, contact detail or service promise was introduced.

## Production validation

- Existing routes and centralized `homeContent` contract preserved.
- React/animation chunk splitting preserved; no >500 kB warning.
- Four WarmReveal canvases still share one detached renderer.
- No horizontal overflow at any test width.
- Keyboard focus moves into the second enquiry step.
- Mobile Lighthouse before the final two fixes: Accessibility 95, Best Practices 100, SEO 92. The flagged archive contrast and logo-name mismatch were then corrected, and a valid `robots.txt` was added.
- `npm run lint`: passes cleanly after capture-runner cleanup.
- `npm run build`: passes.

## Remaining media-dependent differences

Final fidelity still requires the Phase 4 asset list: approved wide/portrait hero film and posters, the official vector lockup, four service photographs, four process photographs, an identified team/organiser portrait, and three edition-matched journal masters. Human movement, facial direction, lens compression, highlight rolloff and image-specific WarmReveal tone cannot be corrected with layout code alone.
