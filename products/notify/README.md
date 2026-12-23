# GoreeCloud Notify icon — It just arrived

An alert pops out of a phone, wider than the phone itself. It says what Notify does: it brings an important event to your phone, where you see it at once.

**Approval:** on December 23, 2026 the founder rejected the earlier bell: “I don't like it”. He was then shown six new designs, A to F, large and small, and asked which one he liked. The answer was: “I like B”. B is this icon. Any change to its shapes or colors needs new approval.

| File | Use | SHA-256 |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | The approved drawing | `eba3e8bf5fd29da6025c6c025c51821007cafb24133b729595fd7bc611ee9cdd` |
| [favicon.svg](favicon.svg) | The same file, for browsers | `eba3e8bf5fd29da6025c6c025c51821007cafb24133b729595fd7bc611ee9cdd` |
| [monochrome.svg](monochrome.svg) | One color with no tile, for print | `281a45e5e645587e52e02f6b1286b9202f72416386c4f729e13b7ee18b355cd1` |
| [notify_launcher_foreground.xml](android/drawable/notify_launcher_foreground.xml) | Android adaptive foreground | `71eb125afd577ce100a8891ea284188963f26179350c930ad3b155b450ffd01c` |
| [notify_launcher_monochrome.xml](android/drawable/notify_launcher_monochrome.xml) | Android themed icon | `32dd779e6a8c115a2cd4a4a48f3a70cda30e6aeeddfcac226edc66a9540757c4` |
| [notify_status.xml](android/drawable/notify_status.xml) | Android status bar | `1423af14dda857201a277b603213bc6cc6b05dbe57a5f2f259d0da1ef090ec0e` |
| [ic_launcher.xml](android/mipmap-anydpi-v26/ic_launcher.xml) | Android adaptive icon | `9e81c7d13e0b500d262f1eb23911b982211fc4ee2d2a3777efd46f07ee1766ee` |
| [notify_launcher_colors.xml](android/values/notify_launcher_colors.xml) | Android background color | `22a7a8c5c3c43313196f6745e2b2fe6ee3254c631e9ac07ee9a64616befe3799` |
| [raster/](raster/asset-index.json) | PNG from 16 to 512 pixels, and `favicon.ico` | In the index |

| Color | Value |
| --- | --- |
| Tile | `#FFB72B` |
| Phone and outline | `#2A1A4A` |
| Screen | `#7A5BC7` |
| Alert | `#FFFFFF` |
| Alert's dot | `#E2432F` |
| Alert's second line | `#B9A9DD` |

- The label for screen readers is “GoreeCloud Notify”. The file draws the same pixels as the design that the founder saw.
- The Android layers hold the same shapes, a little smaller, so that a round icon does not cut off the alert.
- The one-color versions have real holes, so any background shows through. The one for print shows a longer phone than the color icon, because a short outline looked like a printer. The one for the status bar is redrawn for 24 dp: thicker lines, one line of text and no camera, because the full drawing was too busy there. The founder had not seen the one-color versions when he chose B.
- The shapes are original and written by hand. No outside artwork, font or image generator was used.
- Not chosen: A (ringing out), C (loud by day, quiet by night), D (front desk bell), E (delivered) and F (the flag is up). They are not in this repository.
- There is no wordmark. A new design needs the founder's approval.
- Trademark clearance was not checked. This file grants no artwork or trademark license.

## Retired on December 23, 2026

Do not use these again. Git history keeps every file.

| Artwork | Git blob |
| --- | --- |
| Violet bell, the earlier app icon. A copy is in [candidates/linux-app-icon.svg](candidates/linux-app-icon.svg) | `cd95f8f3e578b70691e738f63646ff9c06e2d7f3` |
| Outlined bell, an earlier web icon. A copy is in [candidates/web-favicon.svg](candidates/web-favicon.svg) | `296eb78deb3eddff5a45b076c5cbb3b896e7c3ea` |
| Light wordmark with the violet bell | `bb879c5491a103a2e80f6549a8a951955e711e70` |
| Dark wordmark with the violet bell | `823587ab5c8bee6433c61c4989fb47287bef34ef` |

They came from earlier Notify apps, whose repository was deleted on November 18, 2026.

Internal document revision: rev.3. Last edited: 2026-12-23T18:16:47Z.
