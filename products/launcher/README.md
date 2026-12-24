# GoreeCloud Launcher icon

A home that opens onto a sunset, with three raised apps on the water, on a violet to navy tile. It says what the launcher is: your home screen, its view and the apps you start from it.

**Approval:** on December 24, 2026 the founder looked at the earlier icon again and said: “I didn't like the app icon”. Four new concepts followed. The founder answered: “I like 1 and 4”, Horizon and Floating apps. A blend of both was shown as number 5 in all four versions, and the founder answered: “I like 5”. This is that blend. Any change to its shapes or colors needs new approval.

**Four versions:** standard, dark, light and one color, seen side by side at about 210, 150, 56, 36 and 24 pixels on light and dark. The one-color version is simplified: a half sun, and flat apps left open in the water.

| File | Use | SHA-256 |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | The approved drawing, full color | `72697d8ad25945355d318469e5b28e9bc7dba99cf70dd53b7eb34073286b5874` |
| [app-icon-dark.svg](app-icon-dark.svg) | For dark home screens and pages | `e7180c4fd83934bbd7fd5ef192107a753dc49b9ab266b8a56418103591c6485a` |
| [app-icon-light.svg](app-icon-light.svg) | For light pages and print | `d84af8fb89dcc4783ebce66c5bebdc0329d8b913c2e7ba9c3e3dcadd834132f3` |
| [monochrome.svg](monochrome.svg) | One color with no tile | `cf83300c9066126dab6f34e3f68fe78c536b274fde43e1f9be366dca060d9677` |
| [android/drawable/launcher_foreground.xml](android/drawable/launcher_foreground.xml) | Android foreground | `5ce2d567a587453b92dd977ae31dc60eb24cbe647146e869dd96a031d7a6b36f` |
| [android/drawable/launcher_background.xml](android/drawable/launcher_background.xml) | Android background | `4c7a264643c9869fb8d1cce4e3d252eeb563c290bf1532faa1994c35d8132e4d` |
| [android/drawable/launcher_monochrome.xml](android/drawable/launcher_monochrome.xml) | Android themed layer | `7ccd614710e461096ade4f1008ef3204c2a0f8c1f5ad61028c5825fbeea3bd2f` |
| [android/mipmap-anydpi-v26/ic_launcher.xml](android/mipmap-anydpi-v26/ic_launcher.xml) | Android adaptive icon | `4bd3180dc789abd1b331fe2a11a828570e5bc5e6aa7dfc5f61c5e483fe705fa5` |

| Color | Standard | Dark | Light |
| --- | --- | --- | --- |
| Tile | `#3B2A8C` to `#15204F` | `#0C0A1C` to `#070711` | `#FFFFFF` to `#E1E4FA` |
| Frame of the home | `#FFFFFF` | `#B9C2E6` | `#3A2D93` |
| Sky | `#6D5BE8`, `#F0719B`, `#FFC36B` | `#3A2F9C`, `#C94F86`, `#F59A55` | As standard |
| Water | `#2BA6B8` to `#0C4A73` | `#1B7C93` to `#07294A` | As standard |

- Every file is drawn by [build-launcher-icon.py](../../scripts/build-launcher-icon.py). Run it with `--check` to compare the files with the drawing.
- The Android files are byte for byte the ones in the [launcher app](https://github.com/GoreeCloud/launcher). The SVG shows the part of the Android icon a launcher shows. Its rounded corners are the only addition; on Android the launcher sets the outer shape.
- The shapes are original and written by hand. No outside artwork, font or image generator was used.
- The launcher has no web address, so there is no favicon here yet.
- Earlier icons stay in Git history: Focus Grid (approved December 2, 2026) and a white home with Personal and Work windows (approved on the morning of December 24, 2026 and never released).
- There is no wordmark. Trademark clearance was not checked. This file grants no artwork or trademark license.

Internal document revision: rev.3. Last edited: 2026-12-24T19:17:51Z.
