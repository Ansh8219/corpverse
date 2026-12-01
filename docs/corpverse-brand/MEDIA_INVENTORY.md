# Media inventory and placement decisions

**Production availability.** The public source tree and compiled deployment contain zero Corpverse photographs, zero video files and zero supplied production logo masters. There is one unique project favicon and two configured Instagram permalinks. A published post, an embed and a local master have different uses. This audit treats the social previews as sourcing leads. No Instagram media was imported into production.

| Local asset or declared family | Actual dimensions / quality | Fit and disposition |
|---|---|---|
| public/favicon.svg; duplicate in dist | Scalable 64 × 64 viewBox, 1:1. Rounded black tile with white CV text. | Usable existing small browser icon. Lacks the official avatar lockup and suitable trace geometry. |
| hero.mp4 and hero-poster.jpg | Neither exists; dimensions, crop, quality unknown | Hero, fullscreen and social preview depend on delivery. Current homepage renders court lines. |
| sports/{padel,cricket,football,basketball,volleyball,badminton,pickleball}.jpg | Seven absent files | Sports navigation and storytelling. Map real documented disciplines to images. |
| events/{padel-cup-5,padel-cup-4,padel-cup-3,season-2,sports-fiesta}.jpg | Five absent files | Archive, detail, previews and potential journal WarmReveal. Require matched event ID and descriptive alt. |
| rannvijay.jpg, rannvijay.mp4, venue.jpg | Three absent files | Optional appearance clip/poster and Dubai venue image. Confirm reuse and event identity. |
| gallery/1.jpg through 8.jpg | Eight absent files | Media and lightbox. Replace generic repeated alt with actual subjects. |
| CourtLines SVG, CSS grain, outlined type, fallback stripes | Generated graphics with no photographic information | Preserve as decorative vocabulary where useful. Fullscreen imagery and reveal tests require real subjects. |
| Reference screenshots | Research images of another site | Layout and motion comparison only. |

All declared local media paths above are relative to /media/. The hero/celebrity videos are the two declared motion files among 25 missing photo/video paths. [Declared slots](../../src/data/content.js) · [Public media directory](../../public/media)

## Public preview selects

Dimensions below are the decoded browser video rendition or profile-grid photo preview. Reel covers on the grid were 360–361 × 640. All sampled videos were portrait 9:16; photo tiles were 512 × 640 (4:5). Their originals, audio licences, dynamic range, sharpness at output size and alternative crops remain unknown. Subject judgments use covers and captions. A cover alone cannot establish the quality of an entire sequence.

| Post, observed subject | Delivered preview | Best use if the owner supplies a cleared clean original |
|---|---|---|
| [January fiesta invitation](https://www.instagram.com/corpverse_uae/reel/DTNLxAUCCOi/) · person in kit on court, large event lettering | 720 × 1280, 15.8 s | Candidate for a short mobile story. Inspect raw takes for clean action and negative space before considering desktop hero. |
| [Season 2 announcement](https://www.instagram.com/corpverse_uae/p/DXol2MWiGN5/) · red poster with player and typography | 512 × 640 | Archive artifact only. Request the underlying photograph for canvas. |
| [Venue's May event](https://www.instagram.com/danubesportsworld/reel/DYcCCezu_Ul/) · indoor group in event kit | 720 × 1280, 27.9 s | Strong lead for a team story. Ask the venue for wide rushes and a separate still. A group at the edges needs a phone-specific crop. |
| [5.0 announcement](https://www.instagram.com/corpverse_uae/reel/DdoipktIgBT/) · layered registration poster | 720 × 1280, 22.0 s | Supports event research. Embedded details date the artwork and compete with UI. |
| [4.0 game day](https://www.instagram.com/corpverse_uae/reel/DdN-pWioytc/) · winner trophies in cover | 720 × 1280, 34.1 s | Request original trophy and reaction shots for a proof strip or process close. Good potential still subject for 4:5. |
| [September 1 promotion](https://www.instagram.com/corpverse_uae/reel/DcwlGUZIvUK/) · portrait and edition lettering | 720 × 1280, 10.1 s | Archive context. Seek text-free action elsewhere for full bleed. |
| [August 30 promotion](https://www.instagram.com/corpverse_uae/reel/Dcq8hiZoYMX/) · poster; public post marked AI content | 720 × 1280, 30.2 s | Exclude from authentic documentary selects. |
| [July 27 registration](https://www.instagram.com/corpverse_uae/reel/DbTc7acIQ5_/) · portrait campaign graphic | 720 × 1280, 26.8 s | Dated campaign/registration evidence. Hero and print overlay would obscure or duplicate type. |
| [July 23 promotion](https://www.instagram.com/corpverse_uae/reel/DbIHnBOIhUT/) · typographic cover | 360 × 640, 26.6 s | Low-resolution promotional reference only. |
| [July 22 partnership](https://www.instagram.com/corpverse_uae/reel/DbF8Ljco1RN/) · person on court | 360 × 640, 14.2 s | Candidate for an attributed partnership story after clearance. Request original rather than enlarging the preview. |
| [June creator collaboration](https://www.instagram.com/rannvijaysingha/reel/DaIUmxczolC/) · creator-led sports content | 360 × 640, 23.4 s | Optional editorial link. Require rights and an identifiable Corpverse event before using footage in brand storytelling. |
| [Edition 3 announcement](https://www.instagram.com/corpverse_uae/p/DYwxzq0Inhd/) · light-background player poster | 512 × 640 | Historical poster. Raw athlete image might suit a 4:5 card after crop and permission review. |

## Placement assessment

**Hero / fullscreen.** No supplied file qualifies yet. Seek an uninterrupted exchange with action in frame after cover cropping and 1.20× scroll scale. A landscape establishing shot can carry place; a separate portrait sequence can carry an individual serve. A text-heavy 9:16 export loses most of its height in a landscape crop.

**WarmReveal.** Four clean color stills with subject separation, midtone detail and purposeful kit/court color. A person, a rally, a team and a trophy are stronger candidates than a flyer. Test each at desktop card width and as a full phone column. Preserve the ordinary image beneath the canvas.

**Scroll storytelling.** Use the actual sequence of an edition: team arrival, preparation, play and result. Verify the event and subject for each frame. Office/team-organiser pictures, studio coverage and a wide Dubai establishing image remain unverified. For a compact delivery list and target resolutions see [missing assets](MISSING_ASSETS.md).
