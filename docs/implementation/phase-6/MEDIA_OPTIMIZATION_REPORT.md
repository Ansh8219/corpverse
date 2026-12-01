# Media optimization specification

No approved master files were available, so no authentic production derivatives were generated. This report defines the ready-to-run output contract rather than claiming completed encodes.

## Hero

- Desktop: 1920×1080 minimum, 24–30 fps, muted, 8–14 s seamless edit, WebM VP9 plus MP4 H.264 fallback; target 2.5–5 MB.
- Mobile: 1080×1920 preferred, 720×1280 acceptable after review; target 1.5–3.5 MB.
- Posters: WebP, matching first stable frame, 1920×1080 and 1080×1920, quality chosen to avoid gradients/banding.
- Edit only clean rushes. Remove baked-in promotional type, watermarks and licensed social music by returning to source—not by destructive retouching.

## Stills

- WarmReveal: 4:5 derivatives at 640×800, 1280×1600 and up to 1920×2400; preserve color and midtone texture.
- Program/process: 640 and 1280 px wide WebP, plus AVIF only when visual QA shows no objectionable texture loss.
- Strip metadata unless credit/licensing requires retention. Use sRGB and retain the ordinary image beneath the canvas.
- Target approximately 80–220 KB at 640 width and 180–500 KB at 1280 width, subject to visible quality.

## Loading policy

Hero video is eager because it is the first visual; poster remains present until playback. Below-fold images remain lazy through browser loading/intersection behavior. WarmReveal keeps the existing 120% texture-residency and 30% render margins, DPR caps and context-loss fallback. No Instagram CDN URL is a production dependency.

## Blocked work

Color grading, exact crops, encode sizes, LCP/video playback measurements and photographic WarmReveal tuning require the actual approved masters. The procedural fallback currently builds and remains functionally safe.
