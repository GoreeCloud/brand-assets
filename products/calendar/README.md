# GoreeCloud Calendar icon — Everyone together

Three calendar pages in three colors, one behind another, with one day lit on the front page. It says what the app does: it puts the plans of several people into one calendar.

**Approval:** on January 1, 2027 the founder set two flat rounds aside and asked for “a more premium, modern icon”. Of the six drawings that followed, the answer was: “I like 4”. The founder then asked for bigger calendars, saw the whole set again with the question whether to approve it, and answered: “Yes to all”. Any change to its shapes or colors needs new approval.

| File | Use | SHA-256 |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | The standard icon | `1167a9257c4e70e5202be626c013e5b85d00b3ca2ab2a2f14873b88f708a51c1` |
| [app-icon-dark.svg](app-icon-dark.svg) | For dark home screens and pages | `6009acaccefb130f2486ce878854971dddb0941457184a42eaee21ae14d9cc53` |
| [app-icon-light.svg](app-icon-light.svg) | For light pages and print, with a thin edge | `ac37de044e94efa507e751c938fcd2718eef7e05872b7e9dd00ef5829183dd02` |
| [favicon.svg](favicon.svg) | A simpler drawing for browser tabs: larger pages and fewer days | `867fac896bae8ff16ea3e184cb8419573e10892a6b02db6c6ebf54cf019f3300` |
| [monochrome.svg](monochrome.svg) | One color with no tile, for tinted icons and print | `207c805f861dc7028092fe332f3803b66baf63c4eab2e5e91a5027488f1d553f` |
| [calendar_launcher_background.xml](android/drawable/calendar_launcher_background.xml) | Android adaptive background | `6165d233a43c15633c35f02d6211ebd5c005639e9c8e42fb39f8f3ec5589065f` |
| [calendar_launcher_foreground.xml](android/drawable/calendar_launcher_foreground.xml) | Android adaptive foreground | `e9f62c5596ef8092117f10f9d5390e6743048e0687ad3f2a44ae8a18c6ffe234` |
| [calendar_launcher_monochrome.xml](android/drawable/calendar_launcher_monochrome.xml) | Android tinted icon | `b10eaeac3add7deb24ec5d76fd4fd7ba3d85488ce045b3652581274a73cf2ebd` |
| [calendar_launcher.xml](android/mipmap-anydpi-v26/calendar_launcher.xml) | Android adaptive icon | `e2be13d9f58176b3fef6c9820bf87ad645aa77e84977fdedc617e19eba0ff2d4` |
| [raster/](raster/asset-index.json) | PNG from 16 to 512 pixels of the standard, the dark and the light version, PNG of the browser tab version, and `favicon.ico` from it | In the index |

Each color runs from the first to the second value.

| Color | Standard | Dark | Light |
| --- | --- | --- | --- |
| Tile | `#F1ECFF` to `#AFC1FF` | `#2A2354` to `#0C0A1E` | `#FFFFFF` to `#EFEBFC`, edge `#D9D1F5` |
| Front page | `#8B5CFF` to `#5A2BE0` | `#9D74FF` to `#6A39F0` | as standard |
| Left page | `#22D3B6` to `#0B9AA8` | `#35E6C8` to `#0FA6B4` | as standard |
| Right page | `#FFB443` to `#FF7A2F` | `#FFC25C` to `#FF8438` | as standard |
| Rings, line and days | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |

The one-color version is `#2A1A66` and may take any color. It has real holes, so any background shows through.

- The label for screen readers is “GoreeCloud Calendar”.
- The SVG files use soft shadows. Use the PNG files where a program can't draw them. Android can't either, so its foreground builds the same shadows from thin layers, and its shapes are a little smaller, so that a round icon does not cut them off.
- It was compared side by side with the icons in this repository on that day. The calendar pages in the DAV icons are small parts of other pictures.
- The shapes are original and drawn by a small program. No outside artwork, font or image generator was used.
- Not chosen: two flat rounds, and in the third one a page of glass, a page of porcelain, pages in layers, a turning page, and black and gold. The older draft Date Window was not used. They are not in this repository.
- There is no wordmark. The app has no screens yet, and the icon was not tried on a real phone.
- Trademark clearance was not checked. This file grants no artwork or trademark license.

Internal document revision: rev.1. Last edited: 2027-01-02T02:47:59Z
