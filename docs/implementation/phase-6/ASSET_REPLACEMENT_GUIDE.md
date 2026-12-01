# Asset replacement guide

Production media is configured in `src/config/media.js`; animation and shader files do not contain asset paths. Each record has an ID, approval status, source(s), dimensions, alt text, focal point and `temporary` flag.

## Destination convention

Place approved derived outputs under `public/media/corpverse/`:

- `hero/hero-desktop-1920.webm`, `hero-desktop-1920.mp4`, `hero-mobile-1080.webm`, `hero-mobile-1080.mp4`, `hero-desktop-poster.webp`, `hero-mobile-poster.webp`
- `programs/{cups,leagues,sports-days,partnerships}-{640,1280}.webp`
- `process/{enquire,register,compete,celebrate}-{640,1280}.webp`
- `warm-reveal/{community,season-2,edition-3,cup-4}-{640,1280,1920}.webp`
- `brand/corpverse-mark.svg` and `brand/corpverse-wordmark.svg`

Do not put raw camera originals in the repository.

## Replacement procedure

1. Add the approval record to `MEDIA_SOURCE_MANIFEST.md` and retain the written authorization outside the public repo.
2. Produce the outputs in the sizes above from the owner-supplied master.
3. Update only the matching record in `src/config/media.js`; set `status: 'approved'`, `temporary: false`, production URLs, intrinsic dimensions, factual alt and focal point.
4. For hero, point `desktop`, `mobile` and poster fields to their respective files. Keep playback muted/looped/inline.
5. Test the four WarmReveal photos at rest, pointer wake, settled print and mobile center focus. Adjust per-image focal point before changing global shader constants.
6. Verify all four target viewports, network responses, console, layout stability, reduced motion, lint and build.

Never infer a private-league or partnership service from a generic tournament frame. Match every photograph to the claim it accompanies.
