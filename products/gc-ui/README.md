# GoreeCloud UI — Official Aperture Weave identity

**Current design direction (November 11, 2026):** The founder now requires an entirely new GoreeCloud UI logo/icon/artwork family, separate from the permanent GoreeCloud umbrella mark. This page preserves the November 6 Aperture Weave design and its original approval as **historical/interim source**, not approval of a new replacement. See [identity boundaries](../../docs/GOREECLOUD-IDENTITY-BOUNDARIES-2026-11-11.md) and [replacement design issue #18](https://github.com/GoreeCloud/brand-assets/issues/18).

**Status:** Founder-approved design direction (November 6, 2026). This document describes the official SVG master sources; a feature branch is not a deployed consumer release.

## Rejected replacement experiment — November 15, 2026

A proposed source-only identity family was created in
[Frame Relay v1 — REJECTED ARCHIVE](candidates/frame-relay-v1/README.md). The founder reviewed it on November 15, 2026 and rejected the visual design as unacceptable. It contains
six archived SVG sources: standalone symbol, launcher icon, SVG favicon,
light/dark wordmarks and an unsuccessful Canvas/Surface/Lens artwork study.
[Its revision-pinned manifest](candidates/frame-relay-v1/manifest.json) and
new automated validator preserve source integrity and explicitly reject promotion. The [new-identity design brief](REPLACEMENT-IDENTITY-DESIGN-BRIEF.md) records why this concept failed and sets review gates for a distinct replacement.

**Founder rejection is recorded; this is not a live or reusable candidate.** No official PNG/ICO derivatives, consumer migration or production identity cutover occurred. The canonical Aperture Weave assets,
their approved November 6 provenance, all existing pins and raster outputs remain
unchanged. The original founder-owned GoreeCloud umbrella circular-G remains
completely separate; continue tracking approval in
[new identity issue #18](https://github.com/GoreeCloud/brand-assets/issues/18).

The founder reviewed the rendered Aperture Weave icon, light/dark wordmark, and interface artwork and explicitly approved the design. The app icon and symbol masters are byte-for-byte identical to the original candidate sources, protected by their SHA-256 manifest. The two wordmarks are outlined from those sources; see [wordmark lettering](#wordmark-lettering--december-22-2026).

| Canonical master | Approved original source | Usage |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | [aperture-app-icon.svg](candidates/aperture-app-icon.svg) | App tile and favicon master |
| [gc-ui-symbol.svg](gc-ui-symbol.svg) | [aperture-symbol.svg](candidates/aperture-symbol.svg) | Standalone open-center mark |
| [gc-ui-logo.svg](gc-ui-logo.svg) | [aperture-logo.svg](candidates/aperture-logo.svg) | Light wordmark |
| [gc-ui-logo-dark.svg](gc-ui-logo-dark.svg) | [aperture-logo-dark.svg](candidates/aperture-logo-dark.svg) | Dark wordmark |

The approved fifth asset is now published under [artwork/interface-constellation.svg](artwork/interface-constellation.svg) as the **official GC UI visual artwork master**, copied byte-for-byte from the founder-approved November 6 candidate [aperture-interface-artwork.svg](candidates/aperture-interface-artwork.svg). It illustrates Canvas, Surface and Lens as a conceptual composition; it is not an application screenshot or active interface. The source SHA-256 is `50661cf8d84818240ac7ac5e273123e041f9471ef4aa953d2be05019e4aef6aa`. Consumers must verify a pinned copy and meaningful use. A central artwork file does not by itself certify favicon/consumer rollout or product release. Assets use original standalone SVG source, no external images or scripts.

## Wordmark lettering — December 22, 2026

The approved wordmarks used live text in each device's system font, so the subtitle was cut off at the canvas edge on most devices. With founder approval on December 22, 2026, the lettering in both masters is now vector outlines.

- **Typeface:** Inter Bold 4.001, SIL Open Font License 1.1. This matches how the approved source renders in Chromium on Linux with Inter as the system font.
- **One spacing change:** subtitle letter spacing is 6 instead of 8. At 8, the subtitle passes the 710-unit canvas even in Inter.
- **Unchanged:** symbol, canvas, colors, type sizes and baselines. "GoreeCloud" keeps its approved spacing.
- **Rebuild:** `python3 scripts/build-gc-ui-wordmarks.py <folder with Inter-Bold.ttf>`. No font file is stored here.
- **Check:** `scripts/verify-gc-ui-wordmarks.mjs` rejects live text, lettering outside the canvas and any change to the symbol or colors.
- **Rollback:** the original approved sources remain in [candidates](candidates/README.md). Previous master Git blobs: light `6522c7955a227490408e453fd23845af2bbeffc1`, dark `46ce79ed0d6200dd6a49f1f2f02c2fa57c8adb89`.

## Historical source integrity

The prior GC-letterform identity was canonical from October 29 to November 6, 2026. Its original Git object IDs are preserved here and in history for recovery:

- Old app-icon.svg / GC UI gc-mark.svg: d3d2f4f2ae241e172691de8c8f6bef628331a350
- Old gc-ui-symbol.svg / gc-symbol.svg: 613dfb1747f251d86a1faa6e12c83836b2a950b7
- Old gc-ui-logo.svg / gc-logo.svg: 95a7b63c6928d4e2d79f6afbd41025bc887d7c1c
- Old gc-ui-logo-dark.svg / gc-logo-dark.svg: 9c36aec87107552fa703798a2b09adb610175572

## Derivatives and rollout

Only app-icon.svg is used to generate the GC UI 16–512px PNG sizes, favicon.ico, and SHA-256 raster manifest. The pinned Sharp generator is npm run icons:build; npm test verifies all checked-in vector sources and 65 derivative files across seven products. See [raster derivative guidance](../../docs/RASTER-DERIVATIVES.md).

Promote the validated central masters before synchronizing exact-byte GC UI consumer SVGs and tests. Validate browser favicon and native packaging separately, including tiny-size clarity, accessible contrast, and proper platform conventions. Other ecosystem product brands, public profiles, installed native applications and production deployments are not yet migrated. Approval of an identity does not convert an experimental GC UI workspace to Stable.
