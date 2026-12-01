# Design system

## Confirmed color roles

| Color | Where it matters |
|---|---|
| #FFFFFF | Main editorial surfaces, hero type and logo strokes |
| #12120F | Primary ink, headings, strip masks, rules, dark booking panel, WarmReveal shadows |
| #F5F1E9 | Warm paper, inverse text and CTA states, contact surround |
| #E9D6C4 | WarmReveal highlight endpoint |
| #5E5D57 / #8B8A85 | Secondary copy, quieter labels and disabled controls |
| #E6DDCE / #9E9689 | Muted paper and neutral details |
| #14453A / #0E2A24 | Deep green accent and darker control state |
| #000000 | Dark text on the white navigation CTA |

Opacity carries much of the hierarchy. Repeated hairlines use ink at 0.12, 0.14, 0.16, 0.20 or 0.22. The video subtitle is white at 0.88. A letter can move from 0.14 or 0.18 opacity to solid ink without changing its RGB value. The inventory retains exact serialized source colors, including alpha and the occurrence count across readable linked stylesheets. It includes secondary-route rules. Photographic pixels and blended output have a continuous color range. [Full color and hover inventory](evidence/style-inventory.json) · [Rendered CSS and SVG paints](evidence/computed-paints.json)

## Typography

Forma DJR Display carries large headings, prices and numerals. Forma DJR Text carries prose, navigation and controls. Both stacks include a named fallback, Arial and sans-serif. Loaded upright faces included Display 500/600/700 and Text 400/500/700. Requested CSS weights, including button weight 600, can differ from the loaded face. Base body type measured 17/27.2 px. Desktop scales are fluid and role-specific.

| Role at 1440 px | Size / line height, px | Weight | Tracking, px |
|---|---:|---:|---:|
| Credibility numeral | 374.4 / 299.52 | 700 | −22.464 |
| Program name | 136.8 / 117.648 | 700 | −6.156 |
| Review headline | 80.64 / 80.64 | 700 | −2.016 |
| Pricing headline | 69.12 / 69.12 | 700 | −2.074 |
| Hero title | 66.24 / 69.552 | 700 | −0.662 |
| Contact title | 63.36 / 63.36 | 700 | −1.901 |
| Process title | 54.72 / 55.814 | 700 | −1.368 |
| Profile name | 51.84 / 51.84 | 700 | −1.037 |
| Process step | 43.2 / 43.2 | 700 | −0.864 |
| Journal section label | 37.44 / 59.904 | 500 | −0.749 |
| Program / quiz heading | 34 / 40.8 | 500 | normal |
| Journal article title | 28.8 / 31.68 | 700 | −0.576 |
| Plan title | 27.36 / 31.464 | 600 | normal |

Use the selected CSS measurements for the original clamp ranges and breakpoint conditions. The section files give resolved sizes at three widths, including smaller labels and body styles. [Fluid type and layout declarations](evidence/layout-values.json) · [Section atlas](SECTION_BREAKDOWN.md)

## Layout, spacing and controls

- At ≥1024 px the credibility, process and profile layouts use twelve equal columns. A common outer inset is clamp(16px, 3vw, 32px). Grid gap is clamp(16px, 2vw, 32px), measuring 28.8 px at 1440. The wide wrapper caps at 1600 px. The program index instead uses 7:4 tracks with an 86.4 px gap and 48 px insets. Pricing uses a narrower container. These differences establish the page's rhythm.
- Repeated internal gaps include 4, 8, 12, 16 and 32 px. Larger spacing scales with the viewport. At desktop the credibility rows are separated by 100.8 px, process steps by 129.6 px, journal columns by 37.44 px and journal rows by 64 px. The measured values vary continuously between clamp endpoints.
- Most surfaces have square corners. The visible-element survey found radii of 0, 1, 2, 3, 4 px and 50%. Common CTAs have a 2 px radius, 1 px border, 0.9rem × 1.6rem padding, 0.5rem internal gap and 1rem text at weight 600. The nav CTA is more compact. Primary uses ink/paper inversion. Ghost uses a transparent fill with a current-color border.
- Button fill is an expanding circle of diameter 250% of button width, clipped inside the control. Mouse entry and exit set its origin in local coordinates. Keyboard focus uses the fallback origin (center/bottom). Transition 0.4 s, cubic-bezier(0.22, 1, 0.36, 1). Press translates the control down 1 px.
- Cursor styles observed include pointer, default, inherited and not-allowed. WarmReveal responds to movement in the image while the system cursor remains available. The supplied styles and rendered DOM provide no evidence of a page-wide replacement cursor.

## Corpverse design decisions

Define separate tokens for surface paper and print paper, as they participate in different contrast relationships. Keep typography by editorial role. Set aspect ratio, focal point, crop and layout span per content slot. Match a licensed display font by numeral proportions, cap height and line wraps using the section atlas, then tune tracking. Content length must determine mask size and line count.
