# Existing project audit

**Verified in the checkout, 29 November 2026.** Corpverse is a static React/Vite site with client-side routing. It already has an event archive and a working enquiry UI. Preserve these journeys through the visual change. The audit covers the source, public tree, media manifest, build output, entry HTML, package/configuration files and deployment rewrites. Functionality below describes the source. No live enquiry was sent.

| Route | Content and behaviors to carry forward |
|---|---|
| / | “Play for your company.” Typographic court-line hero, rotating sports, latest-event ticket, links to register and browse, sports marquee, word reveal, stats, horizontal sports scroller, event hover previews, featured appearance, two Instagram embeds, partners and enquiry CTA. Hero film and poster are configured in data but the homepage hero renders court graphics. |
| /tournaments | Archive with sport filters derived from event records, per-filter counts and linked event rows. |
| /tournaments/:slug | Direct event pages for padel-cup-5, padel-cup-4, padel-cup-3, season-2 and sports-fiesta-cricket-cup. Date, venue, sport, edition, facts and next-event navigation wrap through the array. Invalid slugs render the missing-page view. Event CTA carries the slug to /contact?event=… . |
| /for-companies | Four company formats, six platform capability descriptions, illustrative scoreboard and four process steps. The board contains sample teams and scores. The repository supplies no live scoring, checkout, roster, fixture-generation or HR reporting backend. |
| /about | Community statement, Compete / Connect / Celebrate pillars, Danube Sports World feature, Rannvijay Singha feature, studio announcement, partner names and CTA. |
| /media | Two linked official Instagram embeds with direct-link fallback, eight configured gallery slots and click-to-open/close lightbox. |
| /contact | Team, host and sponsorship enquiries, email, WhatsApp, Instagram and venue information. Validates name, company, email, phone and intent. Sport, size and message are additional inputs. Recognized event query prefills sport, interest and message. |
| Other paths | Catch-all missing-page route. Static Vercel and Netlify rewrites support direct entry and refresh. |

The enquiry form posts to Web3Forms when VITE_WEB3FORMS_KEY is configured. Without a key it opens WhatsApp with an encoded summary. The current UI marks that handoff as “Received.” A future implementation should distinguish an opened draft from confirmed delivery. Contact copy promises a 24-hour reply. The supplied example contains no key and the configured contact destinations have an explicit replacement TODO. Verify the recipient and service promise before launch. Preserve the existing deep-link behavior, including its current default to the padel intent for non-cricket event slugs, and refine that mapping for multi-sport records. [Form](../../src/components/EnquiryForm.jsx) · [Content records](../../src/data/content.js)

## Source and visual inventory

| Group | Existing modules and purpose |
|---|---|
| Shell | App and main mount the router. Nav, Footer, WhatsApp, Preloader, Cursor and Page provide mobile navigation, active links, back-to-top, scroll-triggered chat link, entry progress, fine-pointer cursor, route titles and transitions. ReadyContext gates the opening. |
| Type and motion | FitText, Rotator, Reveal/Lines, ScrollText, Marquee, Stats, SportsScroller, CourtLines and PageHero implement fitting, masked titles, word progress, continuous motion, counting, sticky horizontal travel and vector court graphics. useMedia handles media queries. The current Lenis singleton has its own requestAnimationFrame loop. |
| Business and media | EventList, Partners, Celebrity, InstaEmbed, Img, CtaBand, EnquiryForm and Board. Failed images show a graphic fallback. Celebrity video falls back to the poster and then to the image fallback. Partners are listed as text. |
| Brand and files | Archivo variable sans with heavy expanded italic uppercase display, JetBrains Mono labels, Google-hosted font requests. Background #0A0A0A, foreground #FFFFFF, muted white 55%, rules 15%, inverted light sections. Grain uses an inline SVG effect. Nav/footer marks are typographic. The only standalone visual in public is a black-and-white CV favicon. |
| Stack | React 19, React Router 7, Vite 8, Motion and Lenis. No GSAP dependency in the manifest. Production dist contains compiled JS/CSS, the duplicated favicon, metadata and the media README. The 91 reference screenshots belong to design research. |

## Business content requiring editorial review

The project lists padel, cricket, football, basketball, volleyball, badminton and pickleball. Its four commercial formats are inter-corporate cups, private company leagues, sports days/fiestas and sponsorship/activations. Other copy describes registration, skill categories, auto fixtures, live scores, leaderboards and HR reports. Confirm which services are currently sold and which technology is operational.

Records describe January's sports fiesta/cricket cup, May's Season 2, June's third padel edition, August/September's fourth and October's fifth. All listed dates precede this audit. “Latest” is array order. No open future event is established. Stats, entry fees, dates, prizes and guarantees need edition-specific attribution. The public April announcement calls May's event a padel tournament while the local record categorizes Season 2 as multi-sport. Retain its slug and ask the owner to settle scope. Other items awaiting approval include the Ansar Gallery studio announcement, its named guest, and the relationship/usage status of InsuranceMarket.ae, UAE Sports For All Federation, BE.FIT, Maulee World and House of Biryani.

Much content is centralized, but hero lines, page introductions, section labels, event CTAs, one Instagram URL, venue text, form messages, contact promises and accessibility labels also occur in JSX or HTML. The later migration must include these surfaces. [Routes](../../src/App.jsx) · [Pages](../../src/pages) · [Components](../../src/components) · [Styles](../../src/styles.css) · [Metadata](../../index.html) · [Media manifest](../../public/media/README.md)
