# InteractiveUI icon — Building blocks

A dial and a slider are in place, and a chart is dropping in beside them. It says what InteractiveUI does: it puts working controls and results together for you.

**Approval:** on December 23, 2026 the founder was shown a third round of two designs, each large in orange, small in orange, and at 68 pixels in indigo and graphite. Asked which icon and color to use, the answer was: “H in indigo”. H is this icon. Any change to its shapes or colors needs new approval.

| File | Use | SHA-256 |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | The approved drawing | `6f51cabd078875dd8795bd3eb8c5cd5efa5c603b625bff43e4605cac819fdb45` |
| [favicon.svg](favicon.svg) | The same file, for browsers | `6f51cabd078875dd8795bd3eb8c5cd5efa5c603b625bff43e4605cac819fdb45` |
| [monochrome.svg](monochrome.svg) | One color with no tile, for themed icons and print | `7d537d6e5de61781da73258b7f7e24d609099811bc5b77e0807b53a223735663` |
| [interactive_ui_launcher_foreground.xml](android/drawable/interactive_ui_launcher_foreground.xml) | Android adaptive foreground | `dd7ad28eddae09a7a174f9e6f5db25aa7ff820dca4e2739d9a94c63662cdf271` |
| [interactive_ui_launcher_monochrome.xml](android/drawable/interactive_ui_launcher_monochrome.xml) | Android themed icon | `cf85aa1385af4e7649529215430209bf7140694896aacf335156b7f0aec7a098` |
| [ic_launcher.xml](android/mipmap-anydpi-v26/ic_launcher.xml) | Android adaptive icon | `98670cb46f9ff89ebaa174c6f90feebe6d039b493280ae02fa28759d042a4cf3` |
| [interactive_ui_launcher_colors.xml](android/values/interactive_ui_launcher_colors.xml) | Android background color | `ccb957d50fc41a14010582b349d4ad8c10bc8d0177e3ebb7d9f48a20bd236f50` |
| [raster/](raster/asset-index.json) | PNG from 16 to 512 pixels, and `favicon.ico` | In the index |

| Color | Value |
| --- | --- |
| Tile, dial and slider | `#4338B0` |
| Blocks | `#F1F0FF` |
| Rest of the slider | `#C3BFF2` |
| Empty space under the chart | `#2A217C` |
| Chart block | `#FFC857` |
| Chart bars | `#17124A` |

- The label for screen readers is “InteractiveUI”. The shapes and colors are those of the approved drawing, unchanged.
- The one-color file has real holes, so any background shows through. It leaves out the dark space under the chart block, and the slider's two halves look the same.
- The Android layers hold the same shapes, a little smaller, so that a round icon does not cut off the blocks.
- The shapes are original and written by hand. No outside artwork, font or image generator was used.
- The Android and one-color versions were checked after the approval, at 16 to 150 pixels on light and dark and under round and rounded-square masks. The founder has not seen those two versions yet.
- Not chosen: A to C, which looked like messaging icons, D to F, and G. They are not in this repository.
- There is no wordmark. A new design needs the founder's approval.
- No real launcher or phone was tried, and trademark clearance was not checked.
- This file grants no artwork or trademark license.

Internal document revision: rev.1. Last edited: 2026-12-23T18:48:03Z.
