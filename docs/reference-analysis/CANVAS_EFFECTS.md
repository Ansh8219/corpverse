# WarmReveal and the detached renderer

The effect starts as an ink-and-paper print of the underlying photograph. Pointer motion exposes the original colors in a local, flowing wake. On a hoverless device the whole print gains color as its center approaches the viewport center. The photograph keeps its shape throughout.

## Confirmed pipeline

1. After mount, the effect finds its canvas and the sibling image inside the frame. It skips high-priority images, respects reduced motion, and keeps the ordinary image available beneath the overlay. Four mounted instances use the same settings. Their subjects are the coach using ropes, running on the beach, a mobility stretch and active recovery. Each samples its own responsive DOM image.
2. The first eligible instance creates a shared detached 2 × 2 WebGL2 canvas. It grows as required, capped at 4096 per dimension. Low-power context, no antialiasing, depth, stencil or preserved drawing buffer. Each attached canvas requests an alpha-enabled 2D context. An intersection margin of 120% starts image loading and releases distant GPU image textures. A second margin of 30% enables rendering. ResizeObserver tracks each frame's CSS size.
3. Once the image decodes, upload it as an RGB source from the DOM image with vertical flip, mipmaps and clamped edges. The print pass calculates a centered cover crop. It converts RGB to luminance using 0.2126, 0.7152 and 0.0722. A smooth ramp from 0.06 to 0.90 sets the tone. Blend 35% toward the square root of that tone, add subtle position-seeded grain of amplitude 0.02, then interpolate between ink **#12120F** and paper **#E9D6C4**. Grain is generated procedurally with a random per-instance seed. The inputs contain no separate grain photograph.
4. The color mask is the greater of viewport-space dye intensity (smooth threshold 0.02–0.45) and center focus. Strength is 1. Interpolate between the print and original RGB. Displacement is applied to the simulated dye/velocity fields. The source photograph retains its crop and sampling coordinates. The final shader produces opaque pixels. The attached 2D context copies the rendered rectangle with one drawImage call. Pixel processing and masking happen on the GPU.
5. GSAP fades the attached surface to opacity 1 over 0.6 s with sine.inOut on its first visible draw, or sets it immediately when outside the viewport. The simulation runs its own demand-driven animation-frame loop. It stops when no wake or changing focus needs a frame. Context loss hides the overlays and the image remains available.

## Pointer and scroll

**Pointer.** A non-touch move within a frame or its approximately 38 px halo injects a 64 CSS px radius splat. The movement vector drives velocity (push 900), while speed controls deposited dye. Successive frames advect velocity and dye, compute divergence, relax pressure, subtract its gradient and dissipate the field. Floating-point render targets permit the full solver. Without float support the dye can still accumulate and decay. The fade parameter is 2.2. The decay coefficient is 3 / 2.2 per second, with an activity cutoff of 0.004. Restoring the print is gradual. Scrolling while a wake exists updates its viewport-to-image mapping.

**Hoverless.** Let d be the absolute vertical distance between the image center and viewport center divided by viewport height. Target focus is 1 inside d = 0.12, zero beyond d = 0.38, and follows an inverted smoothstep between them. Each frame approaches the target by the fraction 1 − exp(−dt / 0.45), with dt clamped to 1/240–0.1 s. Scroll position supplies the target and elapsed time supplies the catch-up. Scrolling past center reverses the reveal. Width below 800 lowers quality but only hover capability selects center-focus interaction.

**Resolution.** Velocity/pressure short-axis resolution is 72 desktop or 48 at low quality. Dye is 192 or 128. Preserve viewport aspect. Pressure takes 10 or 6 iterations. Device pixel ratio caps are 1.5 or 1.25. At 390 × 844 with DPR 2 the measured portrait bitmap was 448 × 560.

| Input | Rest / approach | Active | Settled |
|---|---|---|---|
| Pointer, same scroll position | [Print](screenshots/warm-pointer-before.jpeg) | [Swept color](screenshots/warm-pointer-during.jpeg) | [Wake faded](screenshots/warm-pointer-after.jpeg) |
| Touch, moving toward center | [Focus 0.00](screenshots/warm-touch-before.jpeg) | [Focus 0.59](screenshots/warm-touch-during.jpeg) | [Focus 0.98](screenshots/warm-touch-after.jpeg) |

The pointer test selected the hover-capable branch through a narrow media-query override because this headless browser reports hover:none even at desktop width. It dispatched mouse pointer movements over the portrait. Touch used native device emulation. During the pointer sample the instrumented page recorded 1,891 WebGL draws and 112 blits cumulatively. Both the draw target and the blit source were detached. The touch runs used one print draw per blit. [Probe measurements](evidence/warm-render.json)

## Independent implementation

Build a shared renderer with a per-frame registration API taking an image element, frame, palette, crop and strength. Implement an original luminance/print fragment pass first. Check it against the static print before adding a second texture carrying the color mask. Implement center focus and the temporal response next. For mouse input, add ping-pong dye buffers, then a low-resolution pressure-projected velocity field. Keep masks in viewport coordinates so a wake meets the correct part of a scrolling image. Blit only dirty visible frames, evict image textures on distance, and free observers, buffers, listeners and pending work on final unmount. Treat the DOM image as the default until the first good GPU frame. This requires WebGL2 primitives and a 2D presentation surface. Three.js adds no capability needed by this design.
