# Product wordmark lettering

Official wordmarks contain vector outlines, not live text. Live text is drawn in whatever font a device has, so the same logo looked different everywhere and could be cut off at the edge of its canvas.

The founder approved outlining the GoreeCloud UI wordmark and then the remaining product wordmarks on December 22, 2026.

## Rules

- The approved lettering position, size, color and spacing are kept. Symbols and canvases are unchanged.
- System-font lettering is outlined in Inter Bold 4.001 (SIL Open Font License 1.1), the face Chromium on Linux draws for these sources when Inter is the system font.
- TV Launcher lettering keeps DejaVu Sans, the font its source names. Its raster files were drawn with the same font and are unchanged.
- Font files are not stored here.

## Two size or spacing changes

| Asset | Change | Reason |
| --- | --- | --- |
| GC UI wordmarks | Subtitle letter spacing 8 to 6 | The subtitle passed the canvas edge |
| `products/tv-launcher/tv-banner.svg` | "GoreeCloud TV" size 61 to 51, baseline 238 to 234 | The text passed the canvas edge in its own font |

## Rebuild and check

`python3 scripts/outline_wordmarks.py` outlines any product wordmark that still has live text. `npm run logos:build` and the Browser and TV Launcher generators call it. It needs `fonttools`, `uharfbuzz` and the exact fonts recorded in the script.

`npm test` rejects live text, lettering outside its canvas, and light and dark versions that differ in shape.

## Rollback

Previous Git blobs, available in this repository's history:

| Master | Previous blob |
| --- | --- |
| `products/ai-chatroom/logo.svg` | `59906d77a9c8c5192acea3e59ab4280687fd8068` |
| `products/ai-chatroom/logo-dark.svg` | `b5338b6546927fae0936c7d1269124adf0ddf4b8` |
| `products/browser/logo.svg` | `5380ea8aebdddc1415ad20742b0b94c5793d3755` |
| `products/browser/logo-dark.svg` | `734348ecd3d7464d6254a6342a7e2c34fec4844e` |
| `products/browser-mobile/logo.svg` | `f21054e801b5ed909004d69220418153e0367961` |
| `products/browser-mobile/logo-dark.svg` | `2bdf175bc963e437717294283de5fc88df230d2b` |
| `products/messenger/logo.svg` | `2169ba4d003fa36beb4c6ff6ec2c66a2d9e4cd5d` |
| `products/messenger/logo-dark.svg` | `61195af10615b917438fab22eb6357b0e2e86fa6` |
| `products/music/logo.svg` | `bc474645bc8d8372bf60fc252c8228a995ef4034` |
| `products/music/logo-dark.svg` | `2e5b625d95e7db214257cf8c5b1d1834abef447b` |
| `products/notes/logo.svg` | `15b4a9ef877505ed4f9d2f54bfb4f5a8d406b854` |
| `products/notes/logo-dark.svg` | `c9c4fbb36bbcda36468c07e72971eba84b69042b` |
| `products/notify/logo.svg` | `3b292de275815b855e06010b3cd83fccc146063e` |
| `products/notify/logo-dark.svg` | `ff09790832571536c5db62f08df3fd52678a9e0d` |
| `products/photos/logo.svg` | `88091928819ba91539240fc024d3d0dc54eab1fb` |
| `products/photos/logo-dark.svg` | `9195bb3dfcdd545c8beae0e9a8d8d61452a07b5f` |
| `products/search/logo.svg` | `226c223f4880a313eebc0cf3c5a960b9b2dc45fd` |
| `products/search/logo-dark.svg` | `16ee4f1bfea7017186d5d2792c555e61b116af5f` |
| `products/tv-launcher/logo.svg` | `aa3ab1c28d8fd9eb02087fae0f6c80a9f25e5add` |
| `products/tv-launcher/logo-dark.svg` | `be200ffe097ecbc62ff1b7a4f166c72bfe7404a6` |
| `products/tv-launcher/tv-banner.svg` | `05838eae7b8f696d672160605e8ff0012de04dae` |
