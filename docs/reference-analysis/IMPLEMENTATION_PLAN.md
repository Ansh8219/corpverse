# Corpverse implementation plan

This is a proposed implementation sequence. Corpverse currently uses React, Vite, React Router, Motion and Lenis. Its scroll utility already configures lerp 0.1 and smoothWheel. Its existing word-reveal component and native history/scroll handling provide starting points. The reference's Next runtime is incidental to the rendering behavior.

## 1. Establish an editable content model and static layout

| Reference role | Corpverse content slot | Geometry or behavior to preserve |
|---|---|---|
| Hero | Original event film, poster, brand paths, headline, deck and action | One small viewport high, layered grayscale cover, top-right copy, bottom blend mark |
| Credibility | Approved metric, unit, proof points | Oversized tabular numeral, editorial statement, four proof columns at wide widths |
| Program index | Event categories or experiences | Numbered list plus sticky changing image, inline images below 1024 px |
| Quiz | Event finder, question choices and destination | Variable option counts, covered question changes, focus management |
| Process | Participation or partnership steps | Sticky index, per-step track progress, uneven media/copy rhythm |
| About | Corpverse mission, portrait, profile and pull quote | Scroll-lit quote, 4:5 print image, long-form profile |
| Testimonials | Approved participant or client stories | Rating area, index, stable quote stage and timed cover |
| Pricing | Participation packages or engagement tiers | Three examples and expandable comparison with selected price states |
| Journal | Insights, stories or event recaps | Three 4:5 covers, flexible captions and editorial grouping |
| Contact | Inquiry or booking flow, contact options and FAQ | Dark action panel on paper, disclosure controls and keyboard access |

Use a stable ID per item, semantic reading order, text fields, CTA label/destination, licensed image sources and alt text, intrinsic dimensions, focal point, and optional film/poster. Brand paths and their order belong to a brand definition. Derive trace lengths, masks, counts and triggers from rendered content. Keep actual metrics, pricing, links and booking logic owned by Corpverse. Build and compare static layouts before authoring motion.

## 2. Establish one scroll clock

Extend the shared Lenis lifecycle with teardown and route restoration. If adopting GSAP, drive the existing instance from its ticker, convert seconds to milliseconds, and remove the existing recursive RAF. Forward Lenis scroll events to ScrollTrigger. Keep React Router anchors and back/forward behavior. Scope and revert GSAP contexts by section, refresh after font/image geometry settles, and disable enhancement for reduced motion. Existing Motion components can remain where they own independent properties. Give each animated transform a single owner.

## 3. Implement reusable effects in increasing order of dependency

1. Build masked line rises, numeric counts, eased bar growth, word opacity scrub, and a visible-only marquee. Establish one-shot versus reversible behavior against the trigger inventory.
2. Build original strip covers sized from live text bounds, plus an independent sliced-image clip. Preserve a semantic text node or accessible equivalent and remove decorative overlays after completion. Account for reflow, rapid changes and mid-transition unmount.
3. Assemble the hero aperture, original SVG stroke sequence and CTA/chrome reveal. Keep a stable first paint while fonts or video load. Vary the heading length and video aspect ratio before approving the intro.
4. Assemble the index, sticky process, profile, cards and controls. Drive the active item from scroll, pointer or focus. For content swaps, queue the newest intent, cover, change content, move focus where appropriate and uncover. Keep review and pricing stages stable across different copy lengths.
5. Implement WarmReveal as a separate original renderer following the [canvas specification](CANVAS_EFFECTS.md). Start with one image. Verify cover alignment and luminance before adding touch focus, then mouse dye, then shared rendering for multiple cards. Expose palette, intensity, radius, quality tier and source image as inputs.
6. Integrate the route cover only after core routes and restoration work. Keep the old view mounted through cover, change routes under cover, restore or reset the target scroll, measure, uncover, and release input. Content and controls must remain usable if an animation is interrupted.

## 4. Verify with replaceable content

- Compare equivalent states at 390 × 844, 820 × 1180 and 1440 × 900. Check the local tablet and phone measurements. Match alignment, line-height, crop and sticky release before matching duration.
- For the hero, compare a frozen video frame at closed, partial and open aperture, then scroll through the exit. For each section compare one-shot, scrub or content-swap frames as appropriate. Use the section-specific targets and timing in [the atlas](SECTION_BREAKDOWN.md) and [motion inventory](ANIMATION_SYSTEM.md).
- For the print shader, hold the pointer still, sweep once, leave the image and let the wake decay. Repeat on a touch viewport by scrolling the image center through 0.38 and 0.12 viewport-height offsets on both sides of center. Check that an inactive gallery stops drawing and cleans up after navigation.
- Test absent GPU support, context loss, a slow image, reduced motion, keyboard-only navigation, resizing mid-reveal and changing a route during an animation. Check that the base image/text remains visible and that focus returns from overlays.
- Swap in a long name, multiline heading, portrait and landscape photographs, a different film and a different number of options. Recheck crops, masks, cover geometry and active-index behavior. Review fluidity on physical pointer and touch devices. Headless measurements establish visual targets and timing, not a device frame-rate guarantee.

All proposed assets and graphics should be independently authored or licensed for Corpverse. The screenshots are inspection evidence only.
