# GoreeCloud Viewer — Reading Page

| Document control | Value |
| --- | --- |
| Status | Official app icon, approved by the founder on 2026-12-23 |
| Internal document revision | rev.2 |
| External document version | 1.0.0 |
| Last edited | 2026-12-23T09:28:51+00:00 |

**Approval:** the founder was shown three finalists on 2026-12-23 and answered: "I like "A"". A is this icon. Keep [app-icon.svg](app-icon.svg) byte for byte. Any change to its shapes or colors needs new approval.

| File | Use | Git blob |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | Official source, SHA-256 `8ab7a8bec5c0c02af421cd1f66b6f43a5e05b62d7f933632f413b0b08c79426c` | `f92bdc2902f47628b3a0e77bbdbe2f35efff0dbe` |
| [viewer_launcher_foreground.xml](android/drawable/viewer_launcher_foreground.xml) | Android adaptive foreground | `926f9ba3d1492afc19fe26a2cce53b22c5656b14` |
| [viewer_launcher_monochrome.xml](android/drawable/viewer_launcher_monochrome.xml) | Android themed icon | `fd58d7f34eaea6b34c441fb887b4c6e695ec802e` |
| [ic_launcher.xml](android/mipmap-anydpi-v26/ic_launcher.xml) | Android adaptive icon | `a195d464320d2966ed55f221c202adc22c180453` |
| [viewer_launcher_colors.xml](android/values/viewer_launcher_colors.xml) | Android background color | `ec88aee5c2b78a88879a63f7c046ce7457b842a7` |

**Meaning:** the whole icon is a page of text with a corner being turned. One line stands out as the line being read.

**Origin:** hand-written SVG. No image model, third-party artwork, font, raster or external reference. Colors: indigo `#5367AC`, porcelain `#F6F7FA` and graphite `#22242B` from the Viewer design plan, with a light tint `#C9D2F2` and a deep shade `#2E3B70` of the indigo.

**Android:** the adaptive layers use the same shapes at the same proportions. The dark corner continues past the visible area, so no launcher shape leaves a gap. The themed icon leaves out the dark corner and cuts the highlighted line out of its band.

**Checked:** the file renders exactly like the picture the founder approved, at 32, 128 and 512 pixels. The Android shapes were reviewed as drawings in round, rounded-square and single-color forms on light and dark backgrounds.

**Not checked here:** a real launcher, a phone, and trademark clearance. No external artwork or trademark license is granted.

**Rejected on 2026-12-23:** Page Eye and Page in View, two earlier candidates based on an eye. Do not reuse them. They remain only in the history of [PR #66](https://github.com/GoreeCloud/brand-assets/pull/66).
