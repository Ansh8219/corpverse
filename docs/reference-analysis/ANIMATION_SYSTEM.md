# Animation and scroll system

## Confirmed timing model

Lenis uses smooth wheel input, lerp 0.1, vertical orientation, wheel and touch multipliers 1, syncTouch false, autoResize true, infinite false and autoRaf false. The app explicitly sets lerp and smoothWheel. The other values are resolved options, including library defaults. Lenis emits scroll updates to ScrollTrigger. The GSAP ticker supplies seconds, multiplied by 1000 for the Lenis millisecond clock. Ticker lag smoothing is disabled. Cleanup removes both callbacks and destroys the instance. Reduced-motion initialization bypasses Lenis. [Resolved configuration](evidence/runtime-design.json)

A start such as “top 85%” means the element's top reaches 85% of viewport height. True scrub binds progress directly to scroll. A numeric scrub gives the playhead that many seconds to catch up. One-shot entrances continue in elapsed time after crossing their threshold. All sampled live triggers had pin disabled. The program image stage, process sidebar and desktop portrait column use CSS sticky positioning. The page scrolls in document space. [Per-instance endpoints and resolved pixel positions at 1440 × 900](evidence/desktop-triggers.json)

| Target | Start → end | Clock and motion |
|---|---|---|
| Hero video | top top → bottom top | Direct scrub, linear scale 1.05→1.20 and vertical travel 0→8%. The separate 4.17 s intro has its own clock. |
| Credibility figure | top 80% | Container rises from 40% displacement over 1.3 s expo.out. Counter runs 2 s expo.out, rounded to an integer. Label enters at 0.6 s, plus at 0.9 s. |
| Credibility copy / bands | copy top 85% → top 40%, bands top 90% → top 45% | Words brighten 0.18→1, stagger 0.15, direct scrub. Bars open scaleX with stagger 0.12 and scrub 0.6. Each proof triggers at top 90%, alternating delay 0/0.12. Bar takes 0.9 s power4.inOut, copy rises 16 px over 0.7 s power3.out starting at 0.35. |
| Program rows | top 88% once, active from top 58% → bottom 58% | Masked words rise 108% over 1.1 s expo.out. Text rises 18 px over 0.8 s power3.out starting at 0.2. Desktop stage wipes the next layer over 0.8 s with stagger capped at 0.05. Narrow inline images reveal at top 85%. Hover and focus activate rows on desktop. |
| Quiz | Selection event | Staggered bands cover the question in 0.42 s power3.in (step capped at 0.04 or 0.24/count). Swap content, reverse origin, retract over 0.7 s power3.inOut after 0.05 s. Choices rise 24 px over 0.6 s, stagger 0.06, delay 0.25. Move focus into the new step. |
| Process | section top 75%, step top 78% | Title cover opens. Each masked number rises 100% over 0.9 s expo.out. Step title at 0.16 s, body at 0.4 s. Third title adds x −26, y 40, rotation −1.6° over 1.05 s. Other titles rise 24 px over 0.8 s. Below-fold images reveal in horizontal slices over 1.1 s. |
| Process track | step top 65% → bottom 45% | Linear scaleX, scrub 0.4. Active class follows trigger state. |
| About | quote top 85% → bottom 55%, rule top 75% → bottom 50% | Word opacity 0.14→1, stagger 0.15, direct scrub. Bands scaleX, stagger 0.1, scrub 0.6. Profile copy rises 28 px over 1 s power3.out at top 88%, alternating 0/0.08 s delay. Media clip opens at top 82%. |
| Reviews | Controls or 8 s timer, visibility threshold 35% | Ink strips grow left-to-right in 0.5 s power3.in, swap review under cover, then retract toward the right in 0.6 s power3.out after 0.05 s. Stagger min(0.06, 0.3/count). The linear progress timer pauses on hover or focus and when the section leaves view. A touch swipe exceeding 50 px with horizontal travel greater than 1.2 times vertical travel also changes slides. |
| Pricing | section top 72%, plans top 80% | Title cover plus signature lines from y 14, 0.7 s, stagger 0.1. Plan bars 0.9 s power4.inOut, bodies from y 36 at 0.25 s over 0.9 s. Both stagger 0.14. Changing a price group raises values from 60% over 0.5 s, stagger 0.05. |
| Journal | section top 85% | Cards rise 40 px and fade in over 1 s power3.out, stagger 0.12. The reusable filtered-list variant also raises visible cards 18 px in 0.6 s, stagger spread 0.16. |
| Contact | booking panel top 75% | Bands extend 0.9 s power4.inOut, stagger 0.08. Heading cover begins at 0.15 s, lead rises 18 px from 0.5 s, booking controls rise 30 px from 0.6 s. |
| Interludes and footer | marquee top bottom → bottom top, separators top 95% → top 45%, footer mark top 88% | Marquee loops to −50% at constant speed while onscreen. Velocity adds skew up to ±8° and up to 6× speed, then relaxes over 1.2 s. Hover/focus brings speed to 0.18× in 0.5 s. Separators scaleX, stagger 0.12, scrub 0.6. Footer traces take 1.4 s per band with 0.22 s offsets, expo.inOut. |

## Reusable geometries observed

- **Text covers** measure the actual text range after font layout. Strips are roughly 2.4vw thick, bounded to 18–40 px. Even strips retract first, then odd ones, anchored to the right. Duration 0.9 s power3.inOut, stagger min(0.09, 0.36/count). Resize updates the cover. Safety timeouts remove it.
- **Image slices** grow vertically from each horizontal strip's center. A polygon clips the image, with a small overlap to hide seams. Default duration 1 s power3.inOut, stagger min(0.07, 0.42/count). Clear the clip at completion.
- **Route transitions** have a separate fixed stage at z-index 90. The delivered layout defines CustomEase paths for covering and revealing. Cover rises steeply and settles early, reveal starts slowly and accelerates. The normalized cover curve passes through (0.44, 0.96) with control points (0.12, 0), (0.20, 0.84), then (0.62, 1), (0.80, 1) before (1, 1). The reveal passes through (0.54, 0.38), with controls (0.34, 0), (0.40, 0.08), then (0.68, 0.70), (0.80, 1). Forward cover duration is 0.85 s, back cover 0.5 s. Gaps follow the cover by 0.14 s. Opening the gaps takes 0.7 s and the bands 0.85 s in reverse order. These are layout-module observations. The screenshot sequence follows the homepage.
- **CSS transitions** include cubic-bezier(0.22, 1, 0.36, 1) for responsive controls and cubic-bezier(0.37, 0, 0.63, 1) for symmetric transitions. The GPU surface has a separate 0.6 s sine.inOut fade. [CSS curves](evidence/runtime-design.json)

## Corpverse implementation inference

Use one scroll clock, section-local triggers and cleanup on route change. Measure after font readiness and refresh when the layout changes. Reserve direct scrub for effects users should be able to reverse with one scroll. Let counters, text entrances and wipes finish on their own clock. Store the content swap as an explicit transition midpoint so quick selections or navigation cannot leave a half-covered panel.
