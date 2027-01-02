# GoreeCloud Contacts icon — The card wheel

A card file on a desk, turned to one person. It says what the app does: it keeps the people you know, and finds the one you need.

**Approval:** on January 1, 2027 the founder asked for a new icon, saw four ideas in the sizes of a phone and beside six other GoreeCloud icons, and answered: “Icon 1.” The dark, light, one-color, round and browser tab versions were shown after that, with the question whether to approve them, and the answer was: “Yes to all”. Any change to its shapes or colors needs new approval.

It replaces the flat contact book of November 30, 2026, which was never approved. That artwork is in this repository's history, for example at `254a3d0bec1acbc4779bee4929a627d89e7ba6da`.

| File | Use | SHA-256 |
| --- | --- | --- |
| [app-icon.svg](app-icon.svg) | The standard icon, exactly the chosen drawing | `005b26456f62a7ffd5ed0b3278b6cfa77e75a0b5ebaea54863c90149bfe85f37` |
| [app-icon-dark.svg](app-icon-dark.svg) | For dark home screens and pages, with a thin edge | `d9d820b85919179423f3439f4b4de3388f73810212634d51b5512cdf20eb3e2f` |
| [app-icon-light.svg](app-icon-light.svg) | For light pages and print | `844a9d6aec60f663c02c4bdc6d3bfc9852100381e67c99cce593ad83e3cfa2da` |
| [favicon.svg](favicon.svg) | A simpler drawing for browser tabs: the person, two tabs and the knobs | `e6e8e91bfaaa09c2f20f09c0b5f8ba9a5c65a13b7cdd3d973d2d4a7d9a3f80c8` |
| [monochrome.svg](monochrome.svg) | One color with no tile, for themed icons and print. It has real holes | `68c756d612b2b62b39600e4f485fd9e9e3f0103ac85f29a2adf72f9cefe91f15` |
| [contacts_launcher_foreground.xml](android/drawable/contacts_launcher_foreground.xml) | Android adaptive foreground | `d0c0b56d9e284e04fc4d41b8bb237bd20a9a4ca9e12722f8bf860c407e5db01d` |
| [contacts_launcher_monochrome.xml](android/drawable/contacts_launcher_monochrome.xml) | Android themed icon | `5d800ba4f93af3eb55835d34c61123406f8e7d5d3ab9010907a828df8022fbd4` |
| [contacts_launcher.xml](android/mipmap-anydpi-v26/contacts_launcher.xml) | Android adaptive icon | `43285d1d637d091e1212219ac445ad23fe87531835793f7caa77f8a62d724639` |
| [contacts_launcher_colors.xml](android/values/contacts_launcher_colors.xml) | Android background color | `233116f41e6f30aea96f2e403a20a4ad51f001b47fd1b11b41ac0997f7c98697` |
| [raster/](raster/asset-index.json) | PNG from 16 to 512 pixels of the standard, the dark and the light version, PNG of the browser tab version, and `favicon.ico` from it | In the index |

| Color | Standard | Dark | Light |
| --- | --- | --- | --- |
| Tile | `#00697A` | `#0E1A1C`, edge `#2A3F43` | `#D9F6F7` |
| Front card | `#FFFFFF` | `#F2FBFB` | `#00697A` |
| Name line | `#064D58` | `#064D58` | `#FFFFFF` |
| Other lines | `#9CCFD4` | `#9CCFD4` | `#8BD8DF` |
| Cards behind | `#B9E4E6`, `#7CC3CA`, `#3F9AA6` | `#86C5CB`, `#458E97`, `#27626B` | `#2E8F9B`, `#5FB3BC`, `#9AD3D8` |
| Stand | `#043F4A` | `#00697A` | `#064D58` |
| Knobs | `#FFB938`, `#8A5400` | `#FFB938`, `#8A5400` | `#F0A017`, `#8A5400` |
| Tabs | `#FF7A59`, `#FFB938`, `#35C97A` | the same | the same |
| Picture | `#FFD58A` | `#FFD58A` | `#FFD58A` |
| Person | `#8A4B2B`, hair `#2A1610`, shirt `#00697A` | the same | the same, shirt `#064D58` |

The one-color version is `#1B1F20` and may take any color.

- The label for screen readers of the standard icon is “GoreeCloud Contacts”.
- The one-color version shows two cards behind the front one instead of three, so that the gaps stay open when it is small.
- The Android layers hold the same shapes at 88 percent, so that a round icon cuts nothing. Drawn again at 512 pixels, they match the approved drawings exactly. The gap around the front card has the color of the background, so use the foreground on `#00697A`.
- It was compared side by side with the 60 other icons in this repository on that day. None shows a card file. DAV keeps cards on a ring, Dispatch fans out cards, and Work is a ring binder.
- The shapes are original and drawn by a small program. No outside artwork, font or image generator was used.
- Not chosen: an address book with letter tabs, also in red, a person waving from behind a card, and a photo clipped to a card. They are not in this repository.
- There is no wordmark. No real phone or launcher was tried, and trademark clearance was not checked.
- This file grants no artwork or trademark license.

Internal document revision: rev.2. Last edited: 2027-01-02T02:00:15Z
