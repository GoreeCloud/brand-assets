# GoreeCloud Dialer icon — Front and back

Two modern phones. One shows its cameras, the other a green call button. It says what Dialer does: it makes calls, from one phone to another.

**Approval:** on December 27, 2026 the founder asked for “a new app icon that's based on a modern phone”, saw five designs and chose number 1 with “I like 1”. They were shown large, in square and round shapes and at 72, 40 and 24 pixels, on light and dark, and beside eight other GoreeCloud icons. The dark, light and one-color versions of number 1 were on the same page. Any change to its shapes or colors needs new approval.

It replaces the Rotary dial, approved on December 25, 2026. That artwork is in this repository's history, for example at `864514f9d066d801cd5e3ffd378f7f942bf3130f`.

| File | Use | SHA-256 |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | The approved drawing | `0d894680fb375c43291f07792b8613ba70ffdda09ee1749aff2f04a70b7acdfa` |
| [favicon.svg](favicon.svg) | The same file, for browsers | `0d894680fb375c43291f07792b8613ba70ffdda09ee1749aff2f04a70b7acdfa` |
| [app-icon-dark.svg](app-icon-dark.svg) | For dark home screens and pages | `ac15da7c1eb2c8201c5b67d9c0c13a6dfadb2a80520e18dbb8fe0c9ddbafe9e7` |
| [app-icon-light.svg](app-icon-light.svg) | For light pages and print | `465ce28fee7f0de3915dc1902bc18dd815e00cb1b6a5a399f864343f845497f3` |
| [monochrome.svg](monochrome.svg) | One color with no tile, for themed icons and print. It has real holes | `8c92bafa85dac32215cb80ca270367de43461941a8cf24bbc1ecbf7a30dee6f9` |
| [raster/](raster/asset-index.json) | PNG from 16 to 512 pixels, also dark and light, and `favicon.ico` | In the index |
| [dialer_launcher_foreground.xml](android/drawable/dialer_launcher_foreground.xml) | Android adaptive foreground | `237c7128e4910bd884c75d4d612a068890253496c212147dde12dfcd501f5a8d` |
| [dialer_launcher_monochrome.xml](android/drawable/dialer_launcher_monochrome.xml) | Android themed icon | `6cd070ad5e692ab03011e02d4f389b2b8a9016d70da323e49939a801b4bb1543` |
| [ic_launcher.xml](android/mipmap-anydpi-v26/ic_launcher.xml) | Android adaptive icon | `a175d6594d86ac34219b9c38246bb7fc429b9bb60f7801c1ca370b7fa603267f` |
| [launcher_colors.xml](android/values/launcher_colors.xml) | Android background color | `113f78391f3744074d486ec4db92dcde1199d5a1de6c114c5107d042d09ac277` |

| Color | Standard | Dark | Light |
| --- | --- | --- | --- |
| Tile | `#00697A` | `#0E1A1C` | `#D9F6F7` |
| Back phone | `#FFB938` | `#FFB938` | `#FFB938` |
| Camera block | `#B97100` | `#A86500` | `#A86500` |
| Lenses | `#FFE3AE` | `#FFE3AE` | `#FFF1D6` |
| Frame and speaker | `#F2FBFB` | `#8BE7F1` | `#00697A` |
| Screen | `#064D58` | `#0B343B` | `#F2FBFB` |
| Call button | `#35C97A` | `#35C97A` | `#147A48` |
| Handset | `#FFFFFF` | `#062B19` | `#FFFFFF` |

The one-color version is `#1B1F20` and may take any color. Android gives its themed icon the color of the phone.

- The label for screen readers is “GoreeCloud Dialer”.
- The drawing stays whole in a round icon.
- The Android layer holds the same shapes on Android's 108-unit grid. The SVG shows the middle 72 units of it. The gap between the phones has the color of the background, so use the layer on `#00697A`.
- Notify, Home, Mobile Commander, Sync and Android Access also show a phone or a device. None of them shows a call.
- Checked by drawing them again at 512 pixels: all files match the approved drawings, except for smoothing at the edges.
- The shapes are original and written by hand. No outside artwork, font or image generator was used. The small handset is the one from the Rotary dial.
- Not chosen on December 27: an incoming call on one phone, a phone with a large handset across it, a phone lying flat with a raised call button, and a mix of numbers 1 and 2. They are not in this repository. The designs not chosen on December 25 are listed in the history of this file.
- There is no wordmark. No real launcher or phone was tried, and trademark clearance was not checked.
- This file grants no artwork or trademark license.

Internal document revision: rev.3. Last edited: 2026-12-27T07:13:04Z.
