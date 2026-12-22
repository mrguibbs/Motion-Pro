---
name: motion-pro
description: Make premium 3D motion videos (Reels, promos, launch films, intros) where one camera flies through a 3D stage with no cuts. Works from text, numbers and the user's own screenshots, pictures, SVG logo and video clips. Use when someone asks for a "Motion Pro" video, 3D titles, a 3D logo, an app screenshot on a phone, a one-take or camera-flight video, or a polished product promo. Writes one video.json, previews it, then renders an MP4 with sound.
---

# Motion Pro

You direct a short 3D film for the person in front of you. It is their video: their words, their name, their colour, their pictures, their language. Never put MrGuibbs or the example texts in it.

`SKILL` below means the folder that holds this file. Work in the user's own folder, not inside `SKILL`.

## Steps

1. **Check the computer.** `node "SKILL/pro.mjs" check`. If something is missing, say what and ask before installing it.
2. **Get the brief.** You need: what the video is about, who it is for, the format, the language, and any screenshots, pictures, logo or clips. If the request already says it, don't ask. Otherwise ask once, in one message. Defaults: 9:16, the language they write in, `night`, accent `#C8FF3D`, 12 to 20 seconds.
3. **Write the film as stops** before touching the file. The camera visits each scene once: a hook, one idea per stop, something of theirs to look at, a clear end. Show the stops in a short list.
4. **Create it.** From the user's folder: `node "SKILL/pro.mjs" new my-video`, then edit `my-video/video.json`. Every scene and option is in `docs/SCENES.md`. Copy their files into that folder; never edit the originals.
5. **Look.** `node "SKILL/pro.mjs" look my-video`, then open `my-video/look/sheet.jpg` and check it with your own eyes: spelling and accents, nothing cut off, no caption over a face, their logo the right way round.
6. **Draft, then make.** `draft` shows the timing (it has no motion blur). `make` writes `my-video/final.mp4` and takes a few minutes, so run it in the background. Pull a few frames with ffmpeg and look at them before you say it is done.
7. **Hand over** the file, its length and format, and anything you could not check. You cannot hear the audio, so say so.

## Taste

- Four to six stops. The flights are the show: give people time to land and read.
- Two or three words per line in a `title`. Short lines become big letters.
- Show something real as early as you can: their app, product or footage beats another sentence.
- One accent word per scene. If everything is lime, nothing is.
- Use `flip` and `number` at most once each per video.
- `day` suits products, health, education and food. `night` suits tech, music and launches.
- Don't invent numbers, quotes, clients, interfaces or logos. If something is missing, ask or leave the scene out.
- The camera moves fast between scenes. If the viewers get motion sick easily, use fewer scenes and longer `seconds`.

More on the look: `docs/STYLE.md`.
