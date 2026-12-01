# Content architecture

**Current state.** src/data/content.js centralizes many records. JSX and index.html still own some business copy, hardcoded links and metadata. **Proposed contract.** An owner edits one structured content directory and replaces files in a first-party media library. A future CMS can serialize the same records. The existing React pages, independent WebGL renderer and GSAP hooks consume resolved values. This design requires no particular CMS.

| Collection | Editable fields | Consumers |
|---|---|---|
| identity and theme | Display and legal names, descriptor, logo asset IDs for light/dark, logo trace asset, alt, approved ink/paper/accent, licensed font roles | Metadata, header/footer, hero, print palette |
| contacts and channels | Channel ID, purpose, public label, verified destination, approval date, visibility; phone display and normalized WhatsApp digits; social profile and allowed embed permalinks | Header/footer, profile, contact, enquiry transport, floating link |
| media | Stable ID, kind, owned delivery path, variants with intrinsic width/height, MIME type, poster ID, desktop/mobile focal points in 0–1, caption, alt or decorative flag, event/subject, credit, approved uses and expiry | Responsive picture/video, archive, lightbox, print images, social metadata |
| sports and services | Stable ID, short label for oversized rows, long title, summary, detail bullets, scope, media ID, enquiry intent and destination | Index, sport filters, finder, companies page |
| events and facts | Stable ID, immutable public slug, edition, sport IDs, local dates and timezone, status, venue, teaser, media IDs, source links. Typed facts with value, unit, scope, date and qualifier such as “advertised” | Existing detail pages, list filters, proof counter, journal, comparison and enquiry prefill |
| stories and testimonials | Separate record types. Story fields include title, editorial text, event ID, source and image. Testimonial fields include exact approved text, attribution, role, optional organisation, approval and permitted uses | Quote stage or documentary alternate, gallery |
| offers and enquiry | Intent ID, label, enabled options, form fields, collection rules, approved price/date/unit or enquiry-only, event registration destination and external channel policy | Three participation cards, ticket detail, finder, contact |
| pages and site copy | Heading, description, CTA label and typed destination, section record IDs, navigation labels, metadata/share image, form labels/messages, footer, FAQ question/answer and disclosure order | Every route, HTML metadata and accessibility labels |

### One record, several presentations

A factual entry can be edited once and referenced by ID. This example encodes the September game-day caption. It is a specification example, independent of the app's current JS schema. [Original post](https://www.instagram.com/corpverse_uae/reel/DdN-pWioytc/)

```json
{
  "id": "cup4-teams",
  "eventId": "padel-cup-4",
  "kind": "reported-team-count",
  "value": 24,
  "unit": "teams",
  "asOf": "2026-09-13",
  "scopeLabel": "Padel Cup 4.0",
  "sourceUrl": "https://www.instagram.com/corpverse_uae/reel/DdN-pWioytc/"
}
```

The proof section reads the value and scope label. The archive reads the same fact in a sentence. The count animation receives its end value from the view; editors never set tween duration, shader uniforms or pixel coordinates. Keep source-observed, owner-approved, draft, expired and withdrawn states explicit. Publication approval is separate from the evidence supporting a statement. Omit unavailable optional records. Never render default business contacts, stock testimonials or an inferred zero price.

### Presentation boundary

- A section record references content and one permitted visual role, such as hero, sticky index, process, quote stage or print card. The role determines the section's semantic DOM and the centrally defined motion preset. Content cannot inject executable code, raw shader fragments or arbitrary selectors.
- Hero accepts poster, film variants and brand paths. The renderer derives path lengths and line masks after font load. Preserve aspect ratio and approved lockup spacing when the brand changes. Recompute on width/font changes.
- A print slot receives the resolved image, matching crop and approved palette. Feed the GPU from the same decoded source as the fallback image; map focal point into both crops. Four instances may share one context. No Instagram asset URL enters this interface.
- Keep original scroll thresholds, easing, scrub, sticky offsets and the reduced-motion branch in the presentation layer. Recalculate geometry and invalidate triggers on meaningful content changes. Key cards by stable IDs so a reordered collection cannot display another event's picture, quote or price.
- Public channel URLs and phone numbers belong to content. Deployment owns form transport configuration. A published event enquiry uses the existing event slug query. Add explicit, validated intent/sport parameters only when implementing the new finder.

### Owner workflow and validation

1. Add the licensed original to controlled storage; export first-party web variants. Enter the original ID, approval scope, event ID, credit, dimensions, focal points and alt. Keep private releases and raw masters outside the public web tree.
2. Edit a draft record, including short and long title variants where needed. Choose links from route/event/channel IDs. Update the CTA, card and share metadata by reference. Preserve old event slugs or add an explicit redirect if owners must rename them.
3. Validate unique IDs, reference integrity, dates, currency/price unit, permitted destinations, missing sources, image decode, variant aspect ratios and allowed placement. Require attribution and reuse approval to publish a testimonial. Require approved and current contacts for email or WhatsApp actions. Treat social embeds as optional enhancements.
4. Preview short and long copy, reordered cards, absent optional assets and desktop/mobile crops. Remove a published asset by withdrawing its media record and regenerating resolved references. A revoked photo falls back to another approved image or a text treatment; a still-valid poster can support a temporarily unavailable film. The DOM stays readable with GPU support or animation disabled.
5. When migrating the existing data, preserve routes, gallery records and enquiry intents first. Move remaining literals from JSX, metadata and social links second. An owner should be able to change a heading, one event image, a film, a testimonial, a service or a number once and see the change on every consuming surface.
