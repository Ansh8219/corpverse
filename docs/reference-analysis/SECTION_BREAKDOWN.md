# Section atlas

The ten numbered sections are in DOM order. The marquee after section 2, band separators after sections 4 and 8, fixed chrome and footer are additional visual regions. Coordinates are CSS pixels. Each JSON file records representative visible layers, x/y/width/height, grid, gap, padding, margin, typography and stacking properties. Measurements describe the capture state.

The desktop traversal samples show entry, interior and exit compositions. Their exact scroll positions are in the [desktop capture log](evidence/desktop-captures.json). The separate motion triplets isolate one representative tween per section, seeking its playhead to 0.1%, 50% and 99.9% with callbacks suppressed. They illustrate interpolation. The additional live intro, quiz and review captures show callback-dependent content or logo changes. [Tween targets and durations](evidence/motion-probes.json) · [Trigger definitions](ANIMATION_SYSTEM.md)

## 1. Hero

**Composition.** Full-bleed media, exclusion-blended vector mark, masked heading and subtitle, then CTA. Header and floating booking controls sit outside the section.

**Motion.** Aperture opens, logo traces build, lines rise and chrome arrives. After entry, only the video scale and y offset track scroll. Booking CTA uses the shared pointer-origin fill. Menu shifts the page into a separate navigation state.

**Responsive behavior.** Hero remains one small viewport high. At phone size the 390 px mark is about 193 px tall at the bottom. Text takes the available width above it.

At 1440 px the section begins at y 0 and measures 1440 × 900. Its content measures 610.2 × 382.9, starts at x 781.8, has padding 0px and gap 28.8px.

Desktop title uses display 700, 66.24px / 69.552px, tracking -0.6624px. The subtitle uses text 400, 30.4px / 34.96px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-1.json) · [tablet](evidence/tablet-1.json) · [mobile](evidence/mobile-1.json).

[Entry](screenshots/desktop-01-start.jpeg) | [Interior](screenshots/desktop-01-middle.jpeg) | [Exit](screenshots/desktop-01-end.jpeg) | [Phone](screenshots/mobile-01-middle.jpeg)

[Motion start](screenshots/motion-01-start.jpeg) | [Motion middle](screenshots/motion-01-middle.jpeg) | [Motion end](screenshots/motion-01-end.jpeg)

[intro-start](screenshots/intro-start.jpeg) | [intro-middle](screenshots/intro-middle.jpeg) | [intro-end](screenshots/intro-end.jpeg)

## 2. Credibility

**Composition.** Large number and green plus, compact caption, statement, staggered ink bands, explanatory copy and four individually ruled proofs.

**Motion.** Counter and label run on elapsed time. Scrolling changes word opacity and band width. Proof bars precede their copy. No section-specific hover trigger identified. The marquee immediately below slows on hover or focus.

**Responsive behavior.** Twelve-track outer grid on desktop, single outer column on tablet and phone. Proofs change from four across to two to one.

At 1440 px the section begins at y 900 and measures 1440 × 1033.3. Its inner measures 1440 × 745.3, starts at x 0, has padding 0px 32px and gap 100.8px 28.8px.

Desktop lead uses display 500, 33.12px / 37.0944px, tracking -0.4968px. The proofText uses text 500, 15px / 21px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-2.json) · [tablet](evidence/tablet-2.json) · [mobile](evidence/mobile-2.json).

[Entry](screenshots/desktop-02-start.jpeg) | [Interior](screenshots/desktop-02-middle.jpeg) | [Exit](screenshots/desktop-02-end.jpeg) | [Phone](screenshots/mobile-02-middle.jpeg)

[Motion start](screenshots/motion-02-start.jpeg) | [Motion middle](screenshots/motion-02-middle.jpeg) | [Motion end](screenshots/motion-02-end.jpeg)

## 3. Program index

**Composition.** Section heading, four numbered rows with masked program names, descriptions, metadata and links. A sticky 4:5 image frame stacks one image per row. A footer action follows.

**Motion.** Rows rise once. Crossing the 58% viewport line changes the active row and reveals its image in horizontal slices. Only the latest requested image is queued during an existing wipe. Pointer entry and keyboard focus activate a row on wide screens. Inline links shift to muted gray and thicken their underline.

**Responsive behavior.** Stage sticks 96 px from the top on desktop. At 820 and 390 px each row includes its own image. This increases tablet page height despite the smaller type.

At 1440 px the section begins at y 2103.2 and measures 1440 × 2099.8. Its body measures 1440 × 1563.5, starts at x 0, has padding 0px 48px and gap normal 86.4px.

Desktop word uses display 700, 136.8px / 117.648px, tracking -6.156px. The text uses text 400, 17px / 26.35px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-3.json) · [tablet](evidence/tablet-3.json) · [mobile](evidence/mobile-3.json).

[Entry](screenshots/desktop-03-start.jpeg) | [Interior](screenshots/desktop-03-middle.jpeg) | [Exit](screenshots/desktop-03-end.jpeg) | [Phone](screenshots/mobile-03-middle.jpeg)

[Motion start](screenshots/motion-03-start.jpeg) | [Motion middle](screenshots/motion-03-middle.jpeg) | [Motion end](screenshots/motion-03-end.jpeg)

## 4. Program quiz

**Composition.** Heading and step counter sit above a question stage. Each answer is a button with a small band mark, title and explanation. A transient strip overlay covers the outgoing choices.

**Motion.** Initial question is readable without scrolling through a timeline. A choice initiates cover, content swap and reveal. Focus lands within the new question. Hover and focus-visible invert answer cards to ink with paper type. Secondary links change underline weight.

**Responsive behavior.** Choices occupy three columns on desktop, two at 820 px and one at 390 px. Phone places progress beneath the title.

At 1440 px the section begins at y 4203 and measures 1440 × 715.9. Its cards measures 1344 × 216, starts at x 48, has padding 0px and gap 16px.

Desktop h2 uses display 500, 34px / 40.8px, tracking normal. The cardText uses text 400, 15px / 21.75px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-4.json) · [tablet](evidence/tablet-4.json) · [mobile](evidence/mobile-4.json).

[Entry](screenshots/desktop-04-start.jpeg) | [Interior](screenshots/desktop-04-middle.jpeg) | [Exit](screenshots/desktop-04-end.jpeg) | [Phone](screenshots/mobile-04-middle.jpeg)

[Motion start](screenshots/motion-04-start.jpeg) | [Motion middle](screenshots/motion-04-middle.jpeg) | [Motion end](screenshots/motion-04-end.jpeg)

[quiz-old](screenshots/quiz-old.jpeg) | [quiz-changing](screenshots/quiz-changing.jpeg) | [quiz-new](screenshots/quiz-new.jpeg)

## 5. Process

**Composition.** A sticky heading, four labeled progress tracks and CTA accompany four numbered steps. Each step combines a number mask, copy and clipped photograph. Alternating offsets interrupt the grid.

**Motion.** Tracks fill reversibly while each step crosses the viewport. Numbers, headings and descriptions enter once. Images open in slices and the third title has an angled entry. CTA follows shared button behavior. The active progress track is driven by scroll.

**Responsive behavior.** Desktop sidebar sticks at 92 px. Tablet switches to one outer column with two-column steps. Phone stacks the number/copy/image groups and uses the separate compact CTA placement.

At 1440 px the section begins at y 5156.6 and measures 1440 × 3167.2. Its inner measures 1440 × 2951.2, starts at x 0, has padding 0px 32px and gap 64px 28.8px.

Desktop title uses display 700, 54.72px / 55.8144px, tracking -1.368px. The stepText uses text 400, 17px / 27.2px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-5.json) · [tablet](evidence/tablet-5.json) · [mobile](evidence/mobile-5.json).

[Entry](screenshots/desktop-05-start.jpeg) | [Interior](screenshots/desktop-05-middle.jpeg) | [Exit](screenshots/desktop-05-end.jpeg) | [Phone](screenshots/mobile-05-middle.jpeg)

[Motion start](screenshots/motion-05-start.jpeg) | [Motion middle](screenshots/motion-05-middle.jpeg) | [Motion end](screenshots/motion-05-end.jpeg)

## 6. About

**Composition.** A manifesto quote uses individually addressable words and short bands. Below it a portrait and transparent canvas share a frame alongside the name, role, introduction and biography.

**Motion.** Words and bands scrub independently. Profile elements rise once, the photo opens in slices and WarmReveal composites its print over it. Color wake follows mouse movement across the portrait. Hoverless devices use center focus.

**Responsive behavior.** Desktop portrait column sticks at 112 px. Tablet and phone stack the profile content into one outer column.

At 1440 px the section begins at y 8323.8 and measures 1440 × 1488.7. Its body measures 1376 × 695.7, starts at x 32, has padding 0px and gap 64px 28.8px.

Desktop name uses display 700, 51.84px / 51.84px, tracking -1.0368px. The bio uses text 400, 17px / 27.2px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-6.json) · [tablet](evidence/tablet-6.json) · [mobile](evidence/mobile-6.json).

[Entry](screenshots/desktop-06-start.jpeg) | [Interior](screenshots/desktop-06-middle.jpeg) | [Exit](screenshots/desktop-06-end.jpeg) | [Phone](screenshots/mobile-06-middle.jpeg)

[Motion start](screenshots/motion-06-start.jpeg) | [Motion middle](screenshots/motion-06-middle.jpeg) | [Motion end](screenshots/motion-06-end.jpeg)

## 7. Testimonials

**Composition.** Large claim, rating and review link precede the numeric index, quote stage, name/source/stars, counter, progress and previous/next controls. Ink bars temporarily sit above the slide.

**Motion.** Next/previous and the visibility-gated 8 s timer trigger a cover/swap/uncover. The quote is replaced under opaque strips. Review link shifts its glyph by 4 px. Arrow buttons change fill. Interaction and focus participate in autoplay gating.

**Responsive behavior.** Desktop heading and rating share a row. The index and quote form a second asymmetric grid. Both become single-column groups on tablet and phone.

At 1440 px the section begins at y 9812.5 and measures 1440 × 1284.3. Its reviews measures 1312 × 631.8, starts at x 64, has padding 57.6px 0px 0px and gap 32px 86.4px.

Desktop title uses display 700, 80.64px / 80.64px, tracking -2.016px. The quoteLead uses display 700, 50.4px / 52.416px, tracking -1.26px. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-7.json) · [tablet](evidence/tablet-7.json) · [mobile](evidence/mobile-7.json).

[Entry](screenshots/desktop-07-start.jpeg) | [Interior](screenshots/desktop-07-middle.jpeg) | [Exit](screenshots/desktop-07-end.jpeg) | [Phone](screenshots/mobile-07-middle.jpeg)

[Motion start](screenshots/motion-07-start.jpeg) | [Motion middle](screenshots/motion-07-middle.jpeg) | [Motion end](screenshots/motion-07-end.jpeg)

[review-old](screenshots/review-old.jpeg) | [review-changing](screenshots/review-changing.jpeg) | [review-new](screenshots/review-new.jpeg)

## 8. Pricing

**Composition.** Signature lines and section heading introduce three ruled example plans. A disclosure opens seasons, commitment options and prices. The expanded surface has a ticket-style stub and detail area.

**Motion.** Example bars rise ahead of plan bodies on entrance. Disclosure and selection reveal the price UI. Price values animate again on a change of group. Disclosure label changes tone. Season and commitment controls strengthen their outlines on hover. CTAs use the shared fill.

**Responsive behavior.** Plan examples remain three across on tablet and stack on phone. The tighter pricing container creates a larger desktop inset than surrounding sections.

At 1440 px the section begins at y 11096.9 and measures 1440 × 1150.7. Its plans measures 1120 × 402.8, starts at x 160, has padding 0px and gap 34.56px.

Desktop title uses display 700, 69.12px / 69.12px, tracking -2.0736px. The planDetail uses text 400, 15px / 24px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-8.json) · [tablet](evidence/tablet-8.json) · [mobile](evidence/mobile-8.json).

[Entry](screenshots/desktop-08-start.jpeg) | [Interior](screenshots/desktop-08-middle.jpeg) | [Exit](screenshots/desktop-08-end.jpeg) | [Phone](screenshots/mobile-08-middle.jpeg)

[Motion start](screenshots/motion-08-start.jpeg) | [Motion middle](screenshots/motion-08-middle.jpeg) | [Motion end](screenshots/motion-08-end.jpeg)

[Expanded price detail](screenshots/pricing-detail.jpeg)

## 9. Journal

**Composition.** Section heading and archive link precede three linked cards. Each includes a 4:5 frame with image and canvas, then category, title and summary.

**Motion.** Cards rise in sequence on entry. WarmReveal runs per visible frame using the shared GPU. The image element scales to 1.04 on link hover, the title mutes and the archive underline thickens. The canvas independently responds to the pointer while covering the image.

**Responsive behavior.** Three cards across at desktop, two at tablet and one on phone. Resizing keeps portrait media geometry and reflows text below.

At 1440 px the section begins at y 12485.2 and measures 1440 × 1008.1. Its list measures 1324.8 × 713.6, starts at x 57.6, has padding 0px and gap 64px 37.44px.

Desktop title uses display 700, 28.8px / 31.68px, tracking -0.576px. The chapo uses text 400, 15px / 24px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-9.json) · [tablet](evidence/tablet-9.json) · [mobile](evidence/mobile-9.json).

[Entry](screenshots/desktop-09-start.jpeg) | [Interior](screenshots/desktop-09-middle.jpeg) | [Exit](screenshots/desktop-09-end.jpeg) | [Phone](screenshots/mobile-09-middle.jpeg)

[Motion start](screenshots/motion-09-start.jpeg) | [Motion middle](screenshots/motion-09-middle.jpeg) | [Motion end](screenshots/motion-09-end.jpeg)

## 10. Contact

**Composition.** Warm-paper section with a dark booking panel, light rules, title and lead, type/day controls and CTA. Below are direct contact, a form disclosure and five FAQ disclosures.

**Motion.** Booking panel orchestrates horizontal bands, title uncover, description and controls. Form and FAQ use native details/summary. Booking types gain a stronger edge, action buttons invert or fill, and direct links change tone.

**Responsive behavior.** Desktop booking copy and controls use two columns. Tablet stacks these regions but keeps three type choices abreast. Phone also stacks the choices.

At 1440 px the section begins at y 13493.3 and measures 1440 × 1393.3. Its book measures 1376 × 628.7, starts at x 32, has padding 100.8px 72px 72px and gap 57.6px.

Desktop title uses display 700, 63.36px / 63.36px, tracking -1.9008px. The lead uses text 400, 17.28px / 26.784px, tracking normal. Measured styles and coordinates at each width are recorded for [desktop](evidence/desktop-10.json) · [tablet](evidence/tablet-10.json) · [mobile](evidence/mobile-10.json).

[Entry](screenshots/desktop-10-start.jpeg) | [Interior](screenshots/desktop-10-middle.jpeg) | [Exit](screenshots/desktop-10-end.jpeg) | [Phone](screenshots/mobile-10-middle.jpeg)

[Motion start](screenshots/motion-10-start.jpeg) | [Motion middle](screenshots/motion-10-middle.jpeg) | [Motion end](screenshots/motion-10-end.jpeg)

[Expanded FAQ](screenshots/contact-faq.jpeg)
