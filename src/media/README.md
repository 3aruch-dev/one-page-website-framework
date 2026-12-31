# Photos and videos

Put the finished files here and add a line for each one to `media.json`. The order in the list is the order on the page.

```json
[
  {
    "file": "crowd.mp4",
    "poster": "crowd.jpg",
    "slot": "hero",
    "source": "IMG_1234.MOV",
    "people": "yes",
    "to": 4.5,
    "focus": "50% 30%"
  }
]
```

| Key | Meaning |
| --- | --- |
| `slot` | `hero`, `about`, `offers` (three), `gallery` or `contact` |
| `source` | The name of the original. The check stops when one is used twice. `"again": true` allows it |
| `people` | `yes`: they agreed. `none`: nobody can be recognised. `ask`: not confirmed, and it stops the launch |
| `poster` | The still picture of a video. Needed for each video |
| `to` | Hero videos only: the second at which the next one starts |
| `focus` | The part to keep in view when the picture is cropped |
| `alt` | What a photo shows, for screen readers: `{ "en": "...", "he": "..." }` |
| `href` | Gallery only: where a tap goes |
| `stock` | `true` for a picture that is not the client's. It stops the launch |

Keep videos under 3 MB and photos under 0.6 MB. A cut for the web, without sound:

```sh
ffmpeg -ss 2 -to 7 -i original.mov -an -vf "scale=-2:1080,format=yuv420p" -c:v libx264 -crf 26 -movflags +faststart crowd.mp4
ffmpeg -i crowd.mp4 -frames:v 1 crowd.jpg
```

An iPhone video in HDR looks grey after this. Convert its color first, and compare a frame with the original.
