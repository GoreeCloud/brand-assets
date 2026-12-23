# GoreeCloud Android Access — Plugged-in shell

| Document control | Value |
| --- | --- |
| Status | Official app icon, approved by the founder on 2026-12-23 |
| Internal document revision | rev.1 |
| External document version | 1.0.0 |
| Last edited | 2026-12-23T10:06:26+00:00 |

**Approval:** the founder turned down a first set of three concepts and asked that the icon "look more like a ADB based icon". Shown three ADB concepts on 2026-12-23, the founder answered: "I like the first option". That was Plugged-in shell, this icon. Keep the shapes and colors of [app-icon.svg](app-icon.svg). Any change needs new approval.

| File | Use | Git blob |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | Official source, SHA-256 `81165b9d3f0c530f6b725ddc13940010fc0d167c83a91989853a2e85c7341964` | `b7dcf756071f85e23e3d915273dfa8b93a68f8e0` |
| [access_launcher_foreground.xml](android/drawable/access_launcher_foreground.xml) | Android adaptive foreground | `13ddb4abfe98fde09022372fd4f33095e74df71a` |
| [access_launcher_monochrome.xml](android/drawable/access_launcher_monochrome.xml) | Android themed icon | `2b629f45d4622074873c3bcaa0863a76ce52a0f9` |
| [ic_launcher.xml](android/mipmap-anydpi-v26/ic_launcher.xml) | Android adaptive icon | `1e3a83bf45690d1c847cd31f4cfb8188b36a8487` |
| [access_launcher_colors.xml](android/values/access_launcher_colors.xml) | Android background color | `4d3aaa26d05e5c6bd2ca293c91208aa1f531429d` |

**Meaning:** a phone with a command prompt on its screen and a cable plugged in. ADB is a bridge into the phone, and Android Access puts the owner in charge of it.

**Origin:** hand-written SVG. No image model, third-party artwork, font, raster or external reference. It does not use the Android robot or the USB symbol. Colors: dark green `#152724`, mint `#A7DEC6` and amber `#F0B75E`.

**Android:** the adaptive layers use the same shapes at the same proportions. The cable runs past the visible area so that it still reaches the edge in every launcher shape. Apps that support only Android 8 or later may keep `ic_launcher.xml` in `mipmap-anydpi`.

**Checked:** a drawing of the Android foreground matches the approved icon at 260 pixels. Square, round and one-color forms were reviewed at 260 and 48 pixels.

**Not checked here:** a real launcher, a phone, and trademark clearance. No external artwork or trademark license is granted.

**Not chosen:** Phone shell and Approved prompt, and the earlier One app unlocked, Timed pass and Open door.
