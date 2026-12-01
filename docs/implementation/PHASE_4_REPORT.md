# Phase 4 — Corpverse homepage implementation

## Outcome

The existing homepage has been replaced with a complete ten-section cinematic experience built on the approved Phase 3 foundation. All existing public routes remain available. The implementation uses React, CSS, GSAP/ScrollTrigger, Lenis, WebGL2/GLSL and Canvas 2D; it adds neither Three.js nor React Three Fiber.

## Implemented sections

1. Full-viewport grayscale film hero with aperture entrance, masked typography, exclusion lockup, scroll indicator and scroll-linked film scale/translation.
2. Padel Cup 4.0 credibility story with an animated `24`, edition-specific evidence, ruled proof cells and velocity-responsive sports marquee.
3. Four-format program index with shared sticky 4:5 desktop stage, scroll/hover/focus state and inline tablet/phone media.
4. Keyboard-operable two-step enquiry finder that routes intent and sport to the existing contact route.
5. Four-stage event process with sticky desktop sequencing and responsive stacked reading order.
6. Community/about story with word-opacity scrub and WarmReveal surface one.
7. Evidence-backed tournament archive stage in place of unverified testimonials, with manual navigation and an eight-second visible-stage cadence.
8. Participation tracks with an explicitly historical Cup 5.0 disclosure; no invented live pricing.
9. Three-card tournament journal using WarmReveal surfaces two through four.
10. Dark enquiry panel with intent links and native FAQ disclosures. It explicitly distinguishes an enquiry from confirmed registration.

## Architecture

- `src/config/home.js` is the homepage content/media contract. Copy, destinations and media records can change without touching animation, WebGL or canvas code.
- `src/home/HomeSections.jsx` contains reusable section components and interaction state.
- `src/home/home.css` owns the independent responsive composition and presentation layer.
- Phase 3's single shared WarmReveal renderer remains responsible for all four visible canvases.
- Secondary application routes are lazy-loaded. Rolldown manual chunks separate React and animation dependencies, removing the previous >500 kB bundle warning. The production entry is 76.86 kB minified; React and animation chunks are 248.80 kB and 259.74 kB respectively.

## Verified content and safeguards

Homepage claims are limited to the Phase 2 verified/project-approved records: Dubai/UAE positioning, Padel Cup 4.0's 24 teams, six groups, AED 3,000 prize and Danube Sports World venue, plus explicitly historical Cup 5.0 terms. The testimonials area intentionally uses factual archive notes. Unverified inbox, phone and WhatsApp placeholders are not surfaced by the new homepage.

The central config and UI distinguish verified editorial copy from development media. No proprietary Reconnect source, brand copy or visual asset is included.

## Media status

The current hero WebM/poster and 4:5 court still are original procedural development assets created in Phase 3. They are local, production-independent and explicitly marked `temporary: true`. They allow the complete visual system to run today, but they are not a substitute for approved Corpverse match media.

Required replacements:

- cleared wide and portrait hero match film, matching poster crops and audio policy;
- approved vector Corpverse lockup and inverse version;
- four service-specific photographs;
- four process photographs;
- identified organiser/team portrait, role, biography, credit and release;
- three distinct clean edition-matched journal masters and credits;
- approved attributed testimonials if the archive treatment is later replaced;
- verified business inbox/WhatsApp and approved FAQ answers.

All replacements are data-level swaps except the final logo stroke sequence, which will need its approved vector paths.

## Browser verification

Chrome DevTools MCP was used throughout the implementation. Final checks confirmed:

- 10 homepage sections, four WarmReveal canvases and no horizontal overflow at 390 px;
- responsive behavior at 1440×900, 820×1180 and 390×844;
- no application console errors (the only warning is Chrome's headless software-WebGL notice);
- mobile Lighthouse: Accessibility 95 before the final contrast/name correction, Best Practices 100 and SEO 92;
- reduced-motion fallbacks remove entrance/scroll transforms and make WarmReveal use its still-image fallback;
- navigation, focusable controls, native disclosures and route links remain keyboard operable;
- `npm run lint` passes;
- `npm run build` passes without the bundle-size warning.

Thirty-one implementation frames are stored in [`docs/implementation/phase-4/`](phase-4/); see the [evidence index](phase-4/EVIDENCE_INDEX.md).

## Known limits before launch

The page is implementation-ready, but media/identity-ready only after the owner supplies the assets listed above. Reusing one development still across the four WarmReveal placements is intentional and temporary. The archive stage must remain factual until quote permissions exist. Contact delivery and verified contact details remain governed by the existing contact-page integration and still require owner confirmation documented in Phase 2.
