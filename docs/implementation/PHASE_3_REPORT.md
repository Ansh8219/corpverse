# Phase 3 report

Phase 3 establishes the motion and rendering foundation used by the later Corpverse homepage work. The public pages retain their existing content and routes. Development demonstrations live at `/dev/motion-lab` while Vite runs in development mode. A production build routes that URL to the existing missing-page experience and contains no lab code or procedural media.

## Delivered architecture

### Design and content boundaries

- `src/styles/core.css` defines Corpverse-prefixed colors, typography roles, weights, a fluid type scale, spacing, container widths, radii, layers, durations and easing curves. Values follow the measured reference proportions while using the existing licensed Archivo and JetBrains Mono requests.
- `src/config/motion.js` owns responsive thresholds, timing and print-renderer parameters.
- `src/config/site.js` provides the first presentation-facing boundary for identity, navigation, media, services, tournaments, social records, enquiry data, destinations and motion configuration. Existing content remains source-compatible. Phase 4 can move remaining JSX literals behind this contract without changing shaders or timelines.
- `src/dev/media.js` is an explicit development-only manifest. Its still, poster and four-second WebM are original procedural court studies. They make every crop and effect test reproducible without presenting a temporary person, testimonial, contact or event as Corpverse fact.

### GSAP and Lenis runtime

- GSAP 3.15.0 and ScrollTrigger are registered once in `src/motion/runtime.js`. `useScene` creates a scoped GSAP match-media context, registers motion only under `prefers-reduced-motion: no-preference`, and reverts it during unmount.
- The existing Lenis singleton now runs from the GSAP ticker. Ticker seconds are converted to Lenis milliseconds. Scroll events update ScrollTrigger and GSAP lag smoothing is disabled. The earlier standalone recursive animation-frame loop has been removed.
- Viewport resizing and font readiness schedule ScrollTrigger refreshes. StrictMode setup and cleanup are supported. A live preference change destroys or recreates Lenis. Route scroll reset and the Nav component's existing stop/start calls retain the same exported API.
- Sticky demonstrations use native CSS `position: sticky`. ScrollTrigger pinning is absent.

### WarmReveal renderer

`WarmReveal` uses a shared detached WebGL2 surface and a visible Canvas 2D surface per registered image. The ordinary image stays beneath the canvas as the semantic and failure fallback.

1. A mipmapped source texture preserves the decoded local image. The presentation shader performs a centered cover crop around a configurable focal point.
2. The original fragment shader maps sRGB to luminance with Rec. 709 coefficients, applies the measured 0.06–0.90 tonal range, softens the response toward its square root and adds low-amplitude seeded grain. It mixes `#12120F` ink and `#E9D6C4` print paper.
3. Pointer movement deposits a swept brush into a viewport-space dye field. Speed changes the deposit and movement changes velocity. A low-resolution velocity field is advected, projected through divergence and iterative pressure passes, and used to transport the dye. Float render targets use 72 or 48 cells on the short axis with 10 or 6 pressure passes. The visible dye uses a filterable 8-bit intensity target for devices that expose renderable float formats without float interpolation.
4. A smooth dye threshold restores local source color. Dissipation returns the image to print after movement stops. Hoverless devices calculate center focus from the image-to-viewport-center distance and approach it with the measured 0.45-second response.
5. GSAP introduces a canvas over 0.6 seconds using `sine.inOut`. The renderer advances on demand and stops its own requestAnimationFrame after focus and dye settle. Image textures enter residency inside a 120% viewport margin and are released outside it. Visible rendering uses a 30% margin.
6. Desktop device-pixel ratio is capped at 1.5 and low-quality/touch at 1.25. Resize reallocates the viewport-space simulation. Unmount frees source textures, observers, listeners, animation frames, programs, framebuffers and simulation textures. Context loss hides the Canvas 2D overlays so the image remains visible. Reduced motion and unavailable WebGL2 use the same static image path.

The renderer uses WebGL2, original GLSL and Canvas 2D. It has no Three.js, React Three Fiber or 3D-scene dependency.

## Reusable motion primitives

`src/motion/primitives.jsx` provides masked line rises, a seven-slice polygon image reveal, scroll-scrubbed word opacity and a velocity-responsive marquee. The lab combines these with the shared video layer scrub and a responsive sticky story. The established project route curtain and menu remain available for navigation transitions.

The lab contains isolated views of the requested behaviors. The opening film exercises the grayscale video layer and linear scroll transform. Headings exercise masked text. The marquee reacts to viewport visibility, scroll velocity and pointer hover. The print image exercises sliced entry, pointer dye and touch focus. The story preserves desktop sticky behavior and falls into normal flow below 1024 pixels. The same page demonstrates its static branch when reduced motion is emulated.

## Files

Created

- `src/config/motion.js`, `src/config/site.js`
- `src/styles/core.css`
- `src/motion/runtime.js`, `src/motion/primitives.jsx`
- `src/motion/warm/WarmReveal.jsx`, `renderer.js`, `device.js`, `shaders.js`, `warm-reveal.css`
- `src/dev/MotionLab.jsx`, `motion-lab.css`, `media.js`
- `src/dev/media/court-study.webp`, `court-loop-poster.webp`, `court-loop.webm`
- `docs/implementation/frames/*` and this report

Modified

- `src/App.jsx` adds the development-only route and owns Lenis cleanup.
- `src/main.jsx` loads the design-token layer.
- `src/lib/lenis.js` synchronizes Lenis and GSAP.
- `package.json` and `package-lock.json` add GSAP 3.15.0.

## Browser validation

Chrome DevTools MCP was used against Vite's development and production-preview servers.

| Probe | Result |
|---|---|
| 1440 × 900 desktop | Forced pointer capability through `?pointer=1` to account for headless Chrome's known `hover: none` report. The output canvas measured 557 × 696 CSS/backing pixels at DPR 1. A float velocity/pressure field and localized color wake rendered. A sampled active dye pixel reached 244/255. After 5.5 seconds, activity fell below the 0.004 cutoff and the renderer stopped requesting frames. |
| 820 × 1180 tablet touch | Layout width and document width both measured 820. The image measured 608 × 760 and progressed to source color at viewport center. Sticky content switched to normal flow below 1024 pixels. |
| 390 × 844 phone touch | Layout remained within 390 pixels. The media frame measured 358 × 447.5 CSS pixels. Its backing canvas uses the 1.25 DPR ceiling, about 448 × 559 pixels. Captures document approach, intermediate reveal and centered color. |
| Reduced motion at 390 × 844 | Lenis absent, zero ScrollTriggers, canvas `display: none`, ordinary image visible, no horizontal overflow. The emulated browser paused the autoplaying development film. |
| Route lifecycle | Three in-app mount/unmount cycles alternated between one canvas with a stable set of lab triggers and zero lab canvases/triggers. The released renderer reported zero registered items and a lost/destroyed context. Trigger and canvas counts did not accumulate. |
| Performance sample | DevTools trace reported CLS 0.00. A 1.8-second continuous trail sample produced no Long Tasks. Headless software WebGL ran at a measured mean frame interval of 33.0 ms and p95 of 49.9 ms. Physical GPU and phone measurements remain part of Phase 4 acceptance. |
| Console and production restriction | The lab produced no application errors. Headless Chrome emitted only its software-WebGL deprecation warning. The production preview returned the normal 404 at `/dev/motion-lab`, loaded no lab media, and logged no console messages. |

Build verification completed with `npm run lint` and `npm run build`. Vite generated a 591.34 kB minified application bundle, 197.16 kB gzip, and reported its standard warning for chunks above 500 kB. The development lab and its 1.4 MB local media are removed from the production output by Vite's dead-code elimination.

## Captures and visual comparison

- [Reference and Phase 3 pointer sequence](frames/warm-reference-comparison.jpg)
- [Phase 3 pointer rest](frames/warm-desktop-before.png), [active wake](frames/warm-desktop-during.png), [settled print](frames/warm-desktop-after.png)
- [Touch approach](frames/warm-touch-before.png), [intermediate focus](frames/warm-touch-middle.png), [center focus](frames/warm-touch-center.png)
- [Tablet opening](frames/lab-tablet-hero.png), [tablet WarmReveal](frames/lab-tablet-warm.png), [phone opening](frames/lab-mobile-hero.png), [reduced-motion fallback](frames/lab-reduced-motion.png)

The phase matches the reference's important state changes. It starts as a duotone print, exposes color through a moving local field, dissipates back to print, and uses reversible center focus on touch. The development image is a graphic still, while the reference uses photography. Its broad solid court colors make the active wake appear cleaner and more circular than the irregular photographic reference. Final radius, deposit, pressure, dissipation, tonal endpoints and crop require one of the approved Corpverse photographs and physical-device testing. The lab's typography uses the existing licensed project fonts and does not reproduce the reference's proprietary Forma DJR shapes.

## Readiness and remaining work

The reusable engine is ready for integration into the ten-section homepage work. Phase 4 can build on a centralized scroll clock, scoped effects, deterministic content records, development-tested fallback behavior and a replaceable media contract.

Full homepage integration still needs the approved vector logo, final film and four clean image masters identified in the Phase 2 delivery brief. The current public pages still use their existing Motion implementations and hardcoded JSX copy until their section-by-section migration. Further work should split the application bundle by public route and test the shader on physical iOS, Android and discrete/integrated desktop GPUs. Context loss currently falls back to the ordinary image for the affected mount. A later remount creates a fresh shared context.
