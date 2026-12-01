# Kaba Digital: Matter implementation

Approved direction: Matter, November 2026. The selected charcoal and blue palette and Manrope type replace the earlier random design exploration. The hero uses existing isometric Hairline product layers, rather than Three.js. No WebGL dependency is added.

Purpose: establish an AI venture studio that founds its own products and co-builds with startup founders. ClawBuilders is the public proof. Unannounced ventures remain filtered out. Learning resources support the studio rather than define its primary offer.

Palette: #111315 ground; #f0f2f6 text; #a9c2ff accent; #1b2027 panel. Self-hosted Manrope under the SIL Open Font License in public/fonts. ClawBuilders screenshot recovered from the existing site, captured October 2026.

Homepage argument: the studio builds products → ClawBuilders demonstrates ownership → founders can co-build → practical learning is shared → start a conversation. Other pages retain substantive original learning, platform, contact, and legal material.

Illustration-led design: the few-pictures inspector allowance is intentional. No stock photographs are needed; the real product screenshot and isometric illustration are the relevant imagery.

No NVIDIA membership, vendor endorsement, funding, or unverified product statistics are implied. No live deployment or DNS cutover is part of this implementation.

## Initial validation (before the content restoration pass)

- Production build: 29 pages (including the custom 404), plus 8 legacy redirect documents. 28 Markdown twins and regenerated llms indexes.
- TypeScript: `tsc --noEmit` passes. Corrected the pre-existing generated-types include path so content collection types are checked.
- Internal references: 1,096 links and asset references checked in the built HTML, with no missing targets. Hidden venture content is absent from HTML, Markdown, indexes, and sitemap.
- Source design lint: 37 first-party page/component/style files, zero findings. Existing unused UI library primitives and old exploratory drawings were not restyled.
- Rendered in Chrome at 1440, 768, and 390 pixels: home, ventures, co-build, contact, about, technology, a lab, a long article, and workshops. Fixed long headings, tablet email overflow, cropped product imagery, and a privacy panel that covered content.
- Native Chrome interactions verified: animation pause control state, learning navigation, Escape returning focus, contact required-field validation, keyboard tab switching, and the Cal.com calendar rendering its existing $80 price. No message, newsletter request, booking, or payment was submitted.
- Build and review artifacts are local. No production deployment, DNS changes, or external announcements.

Inspection allowances: `few-pictures` reflects the approved illustration-led direction and the one genuinely public product screenshot. `still-page` is allowed because the existing Hairline animation updates SVG geometry rather than the transforms/opacity tracked by the inspector; informational pages deliberately avoid repeated entrance effects. No footage is added: the approved isometric illustration is the motion medium. Some size-count and informational-page first-action warnings remain; long-form pages prioritise reading and orientation, while the home, co-build, contact, and lab pages provide explicit actions.

ROUND 1
Seen in one second: charcoal, oversized type, product layers.
Idea: a shared set of layers becomes separate products; the public venture demonstrates actual ownership.
Live thing: the isometric product responds to a pointer, with an idle motion pause control.
Layout words by section: hero=split / venture=product showcase / co-build=blue statement / learning=editorial list / close=invitation.
Scores: design 6.5 · usability 6 · creativity 6.5 · content 8 → overall 6.0 after the covered-text cap.
Caps applied: text coverage in the initial privacy overlay.
Top three problems fixed: headings over two lines, consent covering copy, screenshot crop.

ROUND 2
Seen in one second: independent AI venture studio, with a clear venture destination.
Live thing: the same isometric interaction, with accessible contact and navigation controls verified.
Layout words by section: split / product showcase / blue statement / editorial list / invitation.
Scores: design 7.5 · usability 8 · creativity 6.5 · content 8 → overall 7.5.
Caps applied: the approved illustration direction overrides the photograph-count floor; creativity remains below 7 because the composition could be shared by another studio.
Remaining limits: only one public venture is available to showcase; the visual language is a tasteful established approach rather than a completely original brand identity. Further distinctiveness should come from additional real products and original product media when available.

## Current site validation · November 28, 2026

The content restoration pass supersedes the initial page and link counts above. The production build now emits 42 real pages, 10 legacy redirect documents, and 41 Markdown twins. Generated AI indexes and sitemap were rebuilt. TypeScript, `git diff --check`, the design source lint, and a built-site audit pass; the audit checked 3,929 local links and assets across 52 HTML documents with no missing targets.

Rendered the homepage, founder co-build guide, AI agent page, and investor page in Chrome at 1440, 768, and 390 pixels. No horizontal overflow was measured. The homepage and AI agent page have no inspector failures. The founder and investor guide each retain one inspector eyebrow warning: the detector classifies the final substantive FAQ question above the next section title as a kicker, though it is rendered as a disclosed FAQ row. The founder tablet heading reported on the first pass was shortened to “The whole AI product.” No application was submitted.

The visible motion toggle has been removed from the current implementation; the earlier pause-control references above describe an intermediate exploration only. Reduced-motion preferences are still honored. Local preview is at `http://localhost:4321/`; no deployment or DNS change was made.

Brand refinement after the content pass: replaced the K monogram with a white, flat isometric stack mark that echoes the product-layer illustration. The navbar, SVG/PNG favicons, and Open Graph image use the same symbol and white treatment.
