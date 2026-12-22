# Style

**One stage, one camera, no cuts.** Every scene is a real place on the same floor. The camera leaves one while it is still moving and arrives at the next.

## Rules

| Part | Value |
|---|---|
| Flight | 28 frames at 30 fps, fast in the middle, with a small bank and a rise |
| Rest | The camera never stops: it drifts around the object until it leaves |
| Letters | Lie on the stage and stand up, 1.5 frames apart, with a small overshoot |
| Lens | 30 degrees, so objects keep their shape |
| Motion blur | 24 sub-frames in flight, 6 while things settle, 2 at rest (`make` only) |
| Type | Inter. Bold for solid letters, 420 to 750 for flat text |
| Colour | One accent. Everything else is the stage, ink and metal |
| Light | Long softboxes in the reflections, one key light with a shadow, a rim in your colour |
| Floor | Reflects what stands on it, faintly |
| Pictures and clips | Shown with their own colours, not relit |

## Colours

| | `night` | `day` |
|---|---|---|
| Stage | `#0A0B0E` | `#DADDE2` |
| Ink | `#F5F5F2` | `#15171C` |

Bright accents (lime, orange, cyan) suit `night`. Deep ones (blue, red, green) suit `day`.

## Sound

Every effect is generated from the film's own moments: air for a flight, a low thud when something lands, ticks for the counter, a soft chime when an idea arrives. Videos with music or a voice aim for −14 LUFS; very short ones can come out louder.

## Changing the code

Scenes live in `pro/motion.js`, in the object `S`. A scene returns a group `g`, its height `h` and a function `up(f)` that sets everything from the frame number. Keep it that way: no `Math.random`, no clocks, no memory of the last frame. That is what makes every render identical.
