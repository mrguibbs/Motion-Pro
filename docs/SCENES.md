# Scenes

A video is a `video.json` file: a format, a look, a colour and a list of scenes. The camera visits them in order.

```json
{
  "format": "9:16",
  "look": "night",
  "theme": { "accent": "#C8FF3D" },
  "music": "song.mp3",
  "scenes": [
    { "type": "title", "text": "Say it|in 3D", "accent": "3D" },
    { "type": "end", "name": "@yourname", "line": "Make yours today" }
  ]
}
```

## Settings for the whole video

| Name | What it does | If you leave it out |
|---|---|---|
| `format` | `9:16`, `16:9`, `1:1`, `4:5`, or a size such as `1600x500` | `9:16` |
| `look` | `night` (dark stage) or `day` (light stage) | `night` |
| `theme.accent` | Your main colour | `#C8FF3D` |
| `theme.ink`, `theme.ground` | Text and stage colours | chosen by `look` |
| `music` | An audio file in the same folder. Use music you have the rights to | no music |
| `lang`, `locale` | Language of the page and of the number format (`pt-BR` writes 2.000) | `en`, `en-US` |
| `effects` | Volume of the sound effects, 0 to 1. Used when no clip has sound | `1` |

## The nine scenes

Every scene also takes `seconds`. Without it, the length comes from how much there is to read or see. The flight into a scene takes about one second and is part of that time.
In `title` and `flip`, a `|` starts a new line. `accent` is the word that gets your colour (its whole line lights up).

| Type | What the camera finds | Needs | Can have |
|---|---|---|---|
| `title` | Solid letters that stand up on the stage | `text` | `small`, `accent`, `cap` (tallest letter size, about 3) |
| `flip` | A slab that turns over: before, then after | `before`, `after` | |
| `number` | A counter that rolls and locks | `value` | `prefix`, `suffix`, `label` |
| `list` | Plates that swing up, one per point | `items` | `text` |
| `screen` | Your screenshot on a phone or in a window | `file` | `text`, `device` |
| `gallery` | A row of your pictures | `files` (2 to 6) | |
| `logo` | Your SVG as a solid object | `file` | `text`, `material` |
| `clip` | Your footage. The camera flies into it | `file` | see below |
| `end` | Your name, a line and a ring | `name` | `line` |

## Your files

Put everything in the same folder as `video.json`.

| File | Tips |
|---|---|
| Screenshot (`screen`) | Tall ones go on a phone, wide ones in a window. Force it with `"device": "phone"` or `"window"`. Very tall screenshots are cropped evenly at the top and bottom |
| Pictures (`gallery`) | JPG, PNG or WebP. Cropped from the centre: about 4:5 in vertical videos and 3:2 in the others |
| Logo (`logo`) | An SVG with filled shapes. If it is made of strokes or live text, convert those to outlines first. It becomes one material: silver, or your colour with `"material": "accent"` |

## Using your own footage

```json
{
  "type": "clip",
  "file": "me-talking.mp4",
  "start": 2,
  "seconds": 6,
  "captions": [
    { "at": 1.0, "text": "This is a normal caption" },
    { "at": 3.8, "text": "This one is big", "accent": "big", "big": true }
  ]
}
```

| Name | What it does |
|---|---|
| `start`, `seconds` | Which part of the clip to use. Without `seconds`, up to 20 seconds |
| `focus` | What to keep when the clip is cropped: 0 left, 0.5 middle, 1 right |
| `captions` | `at` is in seconds from the start of the scene. `big` makes it a headline |
| `mute` | `true` removes the clip's own sound |

The clip starts playing while the camera is still flying in, and fills the frame after about one second. Leave that first second without anything important. Its colours are not changed. The voice is kept, evened out, and the effects and music sit under it.
