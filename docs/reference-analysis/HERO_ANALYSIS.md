# Hero and navigation

## Confirmed composition

At 1440 × 900 the hero occupies one viewport, with a 100svh minimum, isolated stacking context, white base and clipped overflow. An absolute media layer fills the section at z 0. The 1080 × 1920, 10.2 s video is cropped with object-fit cover, centered horizontally with a 25% vertical focal point, and filtered entirely to grayscale. It autoplays muted and inline, loops, preloads and has a poster. The component retries playback when visible or after a user gesture. The sampled media and content pseudo-elements had no gradient or tint overlay.

The full-width SVG mark sits at the bottom at z 1, using white fill with exclusion blending. Contrast changes with the video underneath. The right-aligned content at z 2 has white type, a subtle black text shadow (24 px blur, 0.35 alpha), and 88% white subtitle. Desktop title x = 781.8, y = 108, width = 610.2 CSS px. Its measured 66.24 px size comes from a 2.25rem–4.75rem clamp with 4.6vw preferred, weight 700, line-height 1.05 and tracking −0.01em. Width is capped at 22ch. Content right inset caps at 48 px, top is 72 px plus a fluid viewport-height gap. Subtitle caps at 30ch, 1.3rem on narrow viewports and 1.9rem from 768 px. [Desktop geometry](evidence/desktop-1.json) · [Phone geometry](evidence/mobile-1.json)

## Confirmed opening sequence

| Cue | Behavior |
|---|---|
| Font readiness | Split the heading and subtitle into masked lines at their real wrapping points. Lines start at y 110%, CTA at y 20 and transparent. |
| Aperture, delay 0.1 s | Media starts at scale 2 inside a fully closed inset with 15 px corners. Over 1 s power2.out it reaches scale 1.25 and a 22% inset with 12 px corners. Hold 0.25 s. Open to zero inset, square corners and scale 1 over 1.1 s power2.inOut. |
| Brand draw | Begins 0.6 s before the aperture ends. Each band traces its paths in length order over 0.72 s expo.inOut, with 0.5 s between band starts. Swap traces for the solid fill on completion. |
| Copy and chrome | Start lines 1.8 s before the logo timeline ends. Move to baseline over 0.9 s power3.out, stagger 0.1. CTA rises and fades over 0.7 s, overlapping the preceding tween by 0.5 s. Release intro chrome near completion. Header enters from −14 px, bottom booking control from +14 px, over 0.8 s, top stagger 0.08, bottom offset 0.15. |

Fresh-load timeline samples with callbacks enabled: [opening](screenshots/intro-start.jpeg), [midpoint](screenshots/intro-middle.jpeg), [settled](screenshots/intro-end.jpeg). The captured main timeline was 4.17 s, exclusive of font readiness and initial delay. The browser's video clock runs independently.

## Scroll and controls

The video inside the media layer scales from 1.05 to 1.20 and translates down by 8% over the passage of the hero. Reported trigger range is top/top to bottom/top. The headline and logo leave with the section. The following white credibility section enters from below in normal flow. No dedicated scroll-indicator element appeared in the hero subtree. The floating lower control opens booking. The dark lower panel in the original capture is consent UI. [Original viewport](screenshots/initial-desktop.png) · [Exit at 450 px](screenshots/hero-exit-450.jpeg) · [Exit at 810 px](screenshots/hero-exit-810.jpeg)

The fixed header sits at z 100 and uses difference blending in its light-on-hero state. Its solid state has normal blending and dark type. It combines brand link, phone, booking CTA and a menu button. Opening the menu set aria-expanded, stopped Lenis and exposed a slatted panel with links, sublinks, side image and booking/footer actions. The menu locks document scroll, makes background content inert, traps Tab, closes on Escape and restores trigger focus. The measured open panel was 1440 × 672 at desktop size. [Open navigation](screenshots/navigation-open.jpeg)

## Independent recreation

Use Corpverse-owned footage with a focal point that survives both crops. Trace an original Corpverse mark with measured path lengths and tune the stagger to its number of bands. Build the text masks after the replacement font loads. Keep media-aperture transforms on the parent, scroll transforms on the video, and each animated line inside its own overflow clip. Supply a static first frame and visible text when animation is bypassed. Native media playback still ran in the reference's reduced-motion test. [Measured reduced-motion state](evidence/reduced-motion.json)
