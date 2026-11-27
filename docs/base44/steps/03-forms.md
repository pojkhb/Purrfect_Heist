## 03 — Cat forms

附圖：`form-icons.png`、`model-forms.png`

````
Add Miru's five forms and the Wonder meter. Don't change the controls, the camera, the room or the HUD layout.

Forms (keys 1–5 select directly; Q cycles through unlocked forms; only unlocked forms are usable):
| form | radius | speed m/s | footstep noise radius | Wonder drain/s | visible to dogs | scale | camera distance / height |
| Normal | 0.30 | 3.7 | 2.2 | regains 10/s | 1.0x | 1 | 2.3 / 0.95 |
| Mini | 0.13 | 2.7 | 0 | 3 | 0.6x | 0.32 | 1.05 / 0.30 |
| Giant | 0.62 | 2.4 | 5 | 15 | 1.4x | 2.7 | 4.4 / 2.4 |
| Liquid | 0.28 | 3.0 | 0 | 6 | 0.75x | – | 2.1 / 0.85 |
| Shadow | 0.26 | 4.0 | 0 | 8 | invisible | – | 2.3 / 1.0 |

Rules:
- Wonder max 100. You can't transform into a non-Normal form below 8 Wonder; at 0 the cat changes back to Normal with the hint "Out of Wonder. Back to Normal Cat."
- If the new form doesn't fit where you stand, find the nearest spot within 0.8 m that fits; if there is none, refuse with "Too cramped to become Giant Cat here."
- Mini passes 'c' and 'T' gap tiles. Giant is loud: each step makes noise and shakes the camera slightly.
- The look of every form is already in miru.js: pass state.form to miru.update(...). Also pass state.morph = the seconds left of a 0.35 s timer that starts on every transform (it makes the squash-and-stretch pop).
- Shadow can only be entered and used on shadow tiles (none in the Prologue). Light forces it back to Normal.
- Transform effect: on top of the pop, add a puff of particles and a small pop-up of the form icon plus its name in the upper middle of the screen (72 px icon, fades out within 0.9 s; it doesn't count as a toast).

Form buttons (bottom-right, desktop and mobile): one 58x62 px sticker button per unlocked form, using the icons in the attached form-icons.png (Normal: orange cat face; Mini: small face with sparkles; Giant: big face with red corner arrows; Liquid: a cat melted into a puddle with drips and a curled tail; Shadow: a dark-purple cat silhouette with golden eyes). The hotkey number goes in the top-left corner and the short name under the icon. The current form's button is tuna blue, raised 4 px and bobbing gently (the Liquid one squishes). Forms you can't switch to right now are dimmed with a grey filter.

For testing only: make all forms unlocked when the URL has ?cheat=1.

Check:
1. Keys 1–5 and Q switch forms (with ?cheat=1) and the HUD chip updates.
2. Wonder drains and regenerates as specified.
3. Mini fits through the 'c' tiles; Normal doesn't.
4. Giant can't transform inside the crawl gap.
5. The buttons look like form-icons.png.
````
