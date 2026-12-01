# Rendering stack and evidence guide

The homepage has two rendering systems. Most of its motion uses the DOM, SVG, CSS and GSAP. Four image frames share a small raw WebGL2 renderer that hands finished pixels to visible 2D canvases. The existing Corpverse React/Vite application can implement both systems. [Reference homepage](https://www.reconnectmethod.fr/)

## Confirmed observations

| System | Evidence and role |
|---|---|
| Next.js and React | The prior investigation identified the Next app and React DOM bundles. The homepage renders ten semantic sections with progressively enhanced controls. Next Image supplies responsive images to both DOM and GPU. |
| GSAP 3.15.0 | Live core version. ScrollTrigger, CSSPlugin, SplitText, ScrambleTextPlugin, DrawSVGPlugin, CustomEase and the React GSAP integration appear in registration or runtime evidence. The Observer implementation ships with ScrollTrigger. Registration alone says little about which effect uses a plugin. The hero traces, for example, update stroke offsets by measured path length. |
| Lenis 1.3.26 | Live version and options, GSAP ticker integration and native document scroll. [Runtime evidence](evidence/runtime-design.json) |
| Graphics | One detached WebGL2 context, four attached 2D surfaces. Shader draws and canvas-to-canvas copies were counted during interaction. [Initial contexts](evidence/initial-graphics.txt) · [Draw counts](evidence/warm-render.json) |
| Media and type | Native muted looping MP4, responsive images, inline SVG traces/fills and Adobe Typekit Forma DJR Display/Text. Loaded faces and their weights are recorded in the [runtime inventory](evidence/runtime-design.json). |

## Reading the measurements

Inspected on 29 November 2026 using headless Chrome DevTools MCP. The earlier 1440 × 900 viewport screenshot and context log are retained. New results combine computed styles, live ScrollTrigger instances, browser-side inspection of the delivered homepage modules, instrumented draw calls, interactive captures and separate touch emulations. No application bundle, shader, font file, photograph, video or logo file is included. The screenshots document the reference and are not implementation assets.

Desktop section JSON records one rendered representative per class combination. Coordinates are CSS pixels in document space. Rectangles include any active transform. Grid sizes, gaps and type are computed values. The style inventory includes rules delivered for related components and secondary routes as well as home. A stylesheet occurrence is weaker evidence of homepage use than a measured element.

Start with [the section atlas](SECTION_BREAKDOWN.md) for images, [canvas effects](CANVAS_EFFECTS.md) for rendering, [the motion system](ANIMATION_SYSTEM.md) for clocks and triggers, and [the implementation plan](IMPLEMENTATION_PLAN.md) for Corpverse decisions.
