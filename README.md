<p align="center"><img src="docs/media/banner.webp" width="100%" alt="The words Motion Pro standing on a dark stage while the camera flies past them"></p>

# Motion Pro

Turn your words, screenshots, logo and clips into 3D videos filmed by one flying camera, made by [Claude Code](https://claude.com/claude-code) and rendered on your computer with [Node.js](https://nodejs.org), [FFmpeg](https://ffmpeg.org) and [Google Chrome](https://www.google.com/chrome/).

**English** · [Português](README.pt-BR.md)

<table>
  <tr>
    <td align="center"><img src="docs/media/starter.webp" width="230" alt="Vertical example on a dark stage, in lime"></td>
    <td align="center"><img src="docs/media/pt-br.webp" width="230" alt="Vertical example in Portuguese on a light stage, in blue"></td>
    <td align="center"><img src="docs/media/your-files.webp" width="420" alt="Widescreen example with a logo, a phone, pictures and a clip"></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/starter/video.json">Vertical, night</a></td>
    <td align="center"><a href="examples/pt-br/video.json">Portuguese, day</a></td>
    <td align="center"><a href="examples/your-files/video.json">Your own files, widescreen</a></td>
  </tr>
</table>

Every video above was made with this repo. The files are in [`examples/`](examples).

## ✨ What you get

- **One take, no cuts.** Every scene stands on the same 3D stage, and the camera flies from one to the next.
- **Your things in 3D:** an app screenshot becomes a phone, an SVG logo becomes a solid object, your clip becomes a screen the camera flies into.
- **Nine scenes** to mix, two looks (`night` and `day`), and your colour, name, language and format.
- **Sound included:** air, landings and chimes are generated for your video. You can add your own music.
- **No paid service needed.** Everything here renders on your computer. Claude Code itself needs its own account.

## 🚀 Quick Start

### 1. Install what it needs

You need Node.js 22 or newer, FFmpeg, Google Chrome, [Git](https://git-scm.com) and Claude Code.

**Mac**, with [Homebrew](https://brew.sh):

```bash
brew install node ffmpeg git
```

**Windows**, in PowerShell:

```powershell
winget install OpenJS.NodeJS.LTS Gyan.FFmpeg Git.Git Google.Chrome
```

**Linux:** install Node.js 22+, FFmpeg, Git and Chrome with your package manager.

> Tested on a Mac with Apple silicon. The commands are written for Windows and Linux too, but have not been tested there yet.

### 2. Install the skill

**Mac and Linux**

```bash
git clone https://github.com/mrguibbs/Motion-Pro.git ~/.claude/skills/motion-pro
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/mrguibbs/Motion-Pro.git "$HOME\.claude\skills\motion-pro"
```

### 3. Check that everything is ready

```bash
node ~/.claude/skills/motion-pro/pro.mjs check
```

### 4. Ask for a video

Open Claude Code in any folder, start a new session, and write what you want:

```text
Use motion-pro to make a 15 second vertical video about my coffee shop.
My colour is #00C2A8 and my name is @mycoffee. Show me the preview first.
```

Claude writes the scenes, shows you a preview picture, and gives you `final.mp4`.

## 💬 Prompts to copy

**Show your app**

```text
Use motion-pro to make a 15 second vertical video about my app. The screenshots
are in this folder. Show one on a phone and the others in a gallery.
```

**Open with your logo**

```text
Use motion-pro to make a 6 second 16:9 intro. Start with logo.svg in 3D and end
with my name, @yourname. Light stage, my colour is #0057FF.
```

**With your own footage**

```text
Use motion-pro. Start with a 3D title, then fly into talking.mp4, caption what
I say, and fly out to my name. Keep my voice.
```

**Fix something**

```text
In scene 2 the text is too long. Make it three words and stay one second longer.
```

## 🎬 How it works

<p align="center"><img src="docs/media/process.jpg" width="100%" alt="The four steps: write, look, draft, make"></p>

| Step | What happens | Command |
|---|---|---|
| 1. Write | Your idea becomes a list of scenes in `video.json` | `new my-video` |
| 2. Look | One picture with every scene, in seconds | `look my-video` |
| 3. Draft | A half-size video, to feel the timing | `draft my-video` |
| 4. Make | The final video with sound, `final.mp4` | `make my-video` |

## 🛠️ Use it without Claude

It also works by hand. From the skill's folder:

```bash
node pro.mjs new my-video
```

Open `videos/my-video/video.json` in any text editor and change the words. Then:

```bash
node pro.mjs look videos/my-video
```

```bash
node pro.mjs make videos/my-video
```

## 🧩 The nine scenes

<p align="center"><img src="docs/media/scenes.jpg" width="100%" alt="One picture of each of the nine scenes"></p>

| Scene | What the camera finds |
|---|---|
| `title` | Solid letters that stand up on the stage |
| `flip` | A slab that turns over: before, then after |
| `number` | A counter that rolls and locks |
| `list` | Plates that swing up, one per point |
| `screen` | Your screenshot on a phone or in a window |
| `gallery` | A row of your pictures |
| `logo` | Your SVG logo as a solid object |
| `clip` | Your footage, which it flies into |
| `end` | Your name, a line and a ring |

Every option is explained in [docs/SCENES.md](docs/SCENES.md). The camera, light and timing are in [docs/STYLE.md](docs/STYLE.md).

## 🧰 Tech Stack

- **Skill:** [Claude Code](https://claude.com/claude-code), through `SKILL.md`
- **Runs on:** [Node.js](https://nodejs.org) 22+, plain JavaScript modules, no packages to install
- **3D:** [three.js](https://threejs.org) r186 and [opentype.js](https://opentype.js.org) 1.3.4, included
- **Render:** [Google Chrome](https://www.google.com/chrome/) draws each frame, [FFmpeg](https://ffmpeg.org) makes the MP4
- **Font:** [Inter](https://rsms.me/inter/), included

## 📁 Project Structure

```text
Motion-Pro/
├── SKILL.md              # what Claude reads to use this skill
├── pro.mjs               # the command: check, new, look, draft, make
├── pro/                  # the style
│   ├── motion.js         # the stage, the camera and the nine scenes
│   ├── outline.js        # prepares letters for 3D
│   ├── page.css          # captions over footage
│   └── sound.mjs         # generates the sound effects
├── examples/             # three videos you can copy
│   ├── starter/          # vertical, in English
│   ├── pt-br/            # vertical, in Portuguese
│   └── your-files/       # widescreen, with a logo, pictures and a clip
├── videos/               # your videos, never uploaded
├── docs/
│   ├── SCENES.md         # every scene and option
│   ├── STYLE.md          # the look, in numbers
│   └── media/            # images in this README and their sources
├── engine/               # frame renderer, by Tejas Makwana
├── vendor/               # three.js, opentype.js and Inter
├── LICENSE               # Apache-2.0
└── NOTICE                # credits
```

## 📜 Available Commands

```bash
node pro.mjs check            # what is installed and what is missing
node pro.mjs new my-video     # start a video
node pro.mjs look  <folder>   # a picture of every scene
node pro.mjs draft <folder>   # half-size video
node pro.mjs make  <folder>   # final video with sound
```

## ⚙️ Environment Variables

None are required.

```env
CHROME_PATH=/path/to/chrome   # only if Chrome is installed somewhere unusual
```

## 🩹 If something goes wrong

| What you see | What to do |
|---|---|
| Claude doesn't use the skill | Start a new session and write "use motion-pro" |
| `MISSING` in the check | Install that program, open a new terminal, and check again |
| `Google Chrome not found` | Set `CHROME_PATH` to where Chrome is |
| `video.json has a typo` | Usually a missing comma or quote. Ask Claude to fix it |
| Text is too small | Use fewer words, or split lines with `\|` |
| A face is cut off | Set `focus` in the clip scene: 0 left, 0.5 middle, 1 right |
| `this SVG has no filled shapes` | Convert strokes and text to outlines in your design app, then export again |
| It is slow | Use `look` and `draft` while you work, and close heavy apps |

To update, run `git pull` in the skill's folder. To remove it, delete that folder.

## ⚠️ Fast camera

The camera moves quickly between scenes, which can bother people who get motion sick. Use fewer scenes and a longer `seconds` when that matters.

## 🙏 Credits

The stage, camera, scenes, sound and guides are by **[MrGuibbs](https://instagram.com/mrguibbs)**. The frame renderer in `engine/` comes from **[motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing)** by **[Tejas Makwana](https://x.com/makwanatejas170)**. The 3D runs on [three.js](https://threejs.org). Everyone is listed in [NOTICE](NOTICE).

This is an independent project. It is not connected to other products or skill packs called "Motion Pro".

## 📄 License

[Apache-2.0](LICENSE). The videos you make are yours. The parts in `vendor/` keep their own open licences, listed in [NOTICE](NOTICE).
