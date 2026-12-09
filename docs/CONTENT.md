# Portfolio content maintenance

`src/data/projects.json` is the single project catalog. Its TypeScript contract is `Project` in `src/data/portfolio.ts`. Cards, categories, case-study dialogs and links derive from this catalog. Run `npm run export:profile` to generate the matching profile project block; review and commit it to the profile repository. No GitHub API or external content service is called at runtime.

Verify source at the repository HEAD before changing a capability, demo, result or status. `lastVerified` records a source review, not a repeat of every historical experiment. Historical metrics must name their recorded scope and limitations. Hosted and local editions require separate descriptions. Never add private preparation content or employer diagrams.

Experience and skills use the December 2026 Data Scientist resume. Business outcomes are resume-reported, not independently audited. The public resume preserves the supplied body and keeps the site's existing public contact details; the phone and alternate email are omitted. The RUC document is private reference material and must never be uploaded.

Update `npm run verify:content`, typecheck and build after changes. Review desktop/mobile navigation, every filter and dialog, focus restoration and assets before deployment. The site has no configured lint script; typecheck is not a substitute for lint. Existing Vercel project and configuration are preserved.

## Interactive components

- Featured project navigation adapts [shadcn/ui Tabs from 21st.dev](https://21st.dev/@shadcn/components/tabs).
- The career timeline adapts [shadcn/ui Accordion from 21st.dev](https://docs.21st.dev/%40shadcn/components/accordion).
- Components are styled with the portfolio's existing tokens. See the [upstream MIT license](SHADCN-UI-LICENSE.md).
- The featured descriptions point to reproducible evidence and distinguish local demos, public demos and research-only outcomes. CollabDocs links to its source and case study while its hosted document workflow is unavailable.

### Notebook introduction

The entry section is a new implementation of the public [Henry / Portfolio Hero by Clevision](https://21st.dev/@clevision/components/henry) reference, using Sai’s own portfolio facts, portrait, and visual identity rather than Henry’s stock demo content. Career notes and the keyboard-operable portrait comparison adapt the MIT-licensed [Popover](https://21st.dev/@shadcn/components/popover) and [Slider](https://21st.dev/@shadcn/components/slider) patterns from shadcn/ui on 21st.dev. See [upstream MIT terms](SHADCN-UI-LICENSE.md).

Case studies use the same accessible Tabs for Overview, Build and Results. Image framing adapts [shadcn/ui Aspect Ratio on 21st.dev](https://21st.dev/@shadcn/components/aspect-ratio), with a full-size link to the original project image.

Site-wide navigation adapts the [Origin UI Command pattern](https://21st.dev/@originui/components/command) with a native dialog and the [Cnippet Scroll Progress pattern](https://21st.dev/@cnippet-dev/components/scroll-progress) without adding an animation dependency. Search is local-only; reading progress is hidden when reduced motion is requested.
