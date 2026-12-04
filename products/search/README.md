# GoreeCloud Search — Focus Lens

Founder approval, December 4, 2026: “I see now. The new icon is perfect.” Approval followed the actual USB-connected phone preview using exact candidate source fc3d6929de1da31b17cc51e924cfe76c37505470 (Search consumer abf5e3efb4d2528a8df8e1031497fd68b741c2e8). This approves the displayed full-color icon, not the complete application or release. Matching wordmarks and monochrome are derived from the approved geometry; separate display approval of each derivative is not asserted.

Canonical source files are exact copies of the preserved Focus Lens candidate. The original overlapping diamond/lens identity remains available in Git history at ae8a5df158809c9635bcb5846df0b6ba2fb719f1. No new artwork license or trademark grant. The earlier icon was explicitly rejected.

- [app-icon.svg](app-icon.svg) — SHA-256 98f3b651d20a7368f91ce8d3e1a0ef3b1c78cb5b48c83e14d49220abef2fd59e
- [logo.svg](logo.svg) — SHA-256 9e9c81d3863eb61d4f1fa546945856be077a3ec2841c6ae1786942909ce0a43f
- [logo-dark.svg](logo-dark.svg) — SHA-256 c24e5e7c2524f19466a5ed587697344ddbd34d734f81fea488c6f23234f257d1
- [monochrome.svg](monochrome.svg) — SHA-256 eb9cbb1413b91eb13b45a8617e6375b3d9ff4390ee5a70af0799c76a43dade2a

Eight-size PNG and ICO derivatives are regenerated with the existing pinned sharp pipeline. Actual phone preview favicon delivery, 16–512 px raster checks, 16.05:1 solid icon contrast and 17 browser captures were verified. Production deployment and independent visual fidelity acceptance remain separate gates. See PR #53 and GoreeCloud/search#11.

## Historical source record

# GoreeCloud Search identity

**State (2026-10-29):** The official Search app icon was recovered without visual changes from the existing Search web companion's `web/public/favicon.svg` and published as [app-icon.svg](app-icon.svg).

- Original consumer: [GoreeCloud/search/web/public/favicon.svg](https://github.com/GoreeCloud/search/blob/main/web/public/favicon.svg)
- Exact source and central Git blob SHA: `d56a102da96080950efcf89ad84efdf975f571f6`
- Meaning: the existing Search icon combines a violet diamond and a teal search lens on a dark rounded-square background.
- The web companion already points to `/favicon.svg`, and its server has a favicon route. The central source is the authority for future changes; the existing consumer copy remains byte-identical for offline hosting.

**New first-party wordmarks (October 29, 2026):** [logo.svg](logo.svg) for light backgrounds and [logo-dark.svg](logo-dark.svg) for dark backgrounds were created in this central repository using the existing, verified Search icon without recoloring its signature diamond/lens. Both editable SVGs were rendered locally for inspection and verified by Git blob comparison. They are newly authored, not copies of an earlier approved upstream logo, and have **not** been verified as integrated in the Search client.

**Raster distribution:** [Eight-size PNG variants, an ICO favicon, and SHA-256 provenance records](raster/asset-index.json) are now prepared from the source-identical Search icon; see the [generation and verification guide](../../docs/RASTER-DERIVATIVES.md).

**Still required:** artwork appropriate to actual surfaces, platform-specific adaptive launcher/PWA integration where supported, app-header/native integration of the wordmarks, and runtime/native visual checks. Do not claim product-wide compliance from the existence of these files alone.

The requirement applies even during development and alpha. Follow the [central asset requirement](../../docs/ASSET-REQUIREMENT.md), and review the user-facing Search client and any native package before promotion.
