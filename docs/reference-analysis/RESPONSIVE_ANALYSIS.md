# Responsive behavior

## Confirmed dimensions

Widths are CSS viewport widths. Each touch-device measurement used a fresh page load with the actual dimensions asserted. Height is the full section height with default controls collapsed. The desktop is 1440 × 900, tablet 820 × 1180 and phone 390 × 844. Different section heights change the absolute scroll anchors.

| Section | Desktop height | Tablet height | Phone height |
|---|---:|---:|---:|
| Hero | 900 | 1180 | 844 |
| Credibility | 1033.3 | 1236.5 | 1287.6 |
| Program index | 2099.8 | 4140.9 | 2868.3 |
| Program quiz | 715.9 | 663.8 | 768.6 |
| Process | 3167.2 | 3019 | 3166.2 |
| About | 1488.7 | 1907.5 | 2032.6 |
| Testimonials | 1284.3 | 1305.2 | 1234.3 |
| Pricing | 1150.7 | 971.5 | 1884.3 |
| Journal | 1008.1 | 1505 | 2179.8 |
| Contact | 1393.3 | 1614.7 | 1930.5 |

## Confirmed adaptations

| Section | Change as width decreases |
|---|---|
| Hero | Hero remains one small viewport high. At phone size the 390 px mark is about 193 px tall at the bottom. Text takes the available width above it. |
| Credibility | Twelve-track outer grid on desktop, single outer column on tablet and phone. Proofs change from four across to two to one. |
| Program index | Stage sticks 96 px from the top on desktop. At 820 and 390 px each row includes its own image. This increases tablet page height despite the smaller type. |
| Program quiz | Choices occupy three columns on desktop, two at 820 px and one at 390 px. Phone places progress beneath the title. |
| Process | Desktop sidebar sticks at 92 px. Tablet switches to one outer column with two-column steps. Phone stacks the number/copy/image groups and uses the separate compact CTA placement. |
| About | Desktop portrait column sticks at 112 px. Tablet and phone stack the profile content into one outer column. |
| Testimonials | Desktop heading and rating share a row. The index and quote form a second asymmetric grid. Both become single-column groups on tablet and phone. |
| Pricing | Plan examples remain three across on tablet and stack on phone. The tighter pricing container creates a larger desktop inset than surrounding sections. |
| Journal | Three cards across at desktop, two at tablet and one on phone. Resizing keeps portrait media geometry and reflows text below. |
| Contact | Desktop booking copy and controls use two columns. Tablet stacks these regions but keeps three type choices abreast. Phone also stacks the choices. |

The readable CSS contains width rules at 480, 768, 1024 and 1280 px, including paired max-width boundaries of 479, 767 and 1023. The 1024 px transition switches the program index between inline and sticky media. The hero subtitle changes scale at 768 px. Use the selector-level inventory for individual overrides. [Breakpoint and fluid measurements](evidence/layout-values.json)

Device capability also matters. WarmReveal chooses its interaction from hover capability on mount. A narrow window with a mouse retains pointer interaction while lowering rendering cost below 800 px. Touch emulation at DPR 2 used the 1.25 DPR ceiling. Reduced-motion emulation on phone preserved the hero text and original images, hid WarmReveal, disabled Lenis and still played the native video. [Reduced-motion probe](evidence/reduced-motion.json) · [Touch and pointer probes](evidence/warm-render.json)

## Reproduction strategy

Let content and CSS establish the document height. Use component-level breakpoints and refresh triggers after the sticky/inline switch. Test touch capability independently of width. The mobile comparison frames are drawn from 35% of the available within-section scroll distance, so long sections show an interior sample. The full desktop sequences and three-width measurements remain linked per section. [Phone capture positions](evidence/mobile-captures.json) · [Section atlas](SECTION_BREAKDOWN.md)
