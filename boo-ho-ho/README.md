# Boo Ho Ho!

*The Ghost of Christmas Presents.* A 3D browser game built with three.js.

You are a tiny ghost in a floppy Santa hat, living on a tiny snowy planet inside a snow globe.
The Humbugs have pulled every plug in town and Santa's sleigh has sprung a leak, so presents
are parachuting down all over the place. Get the lights back on before sunrise.

## How to play

1. Scoop up falling presents. They follow you in a wobbly conga line.
2. Float straight **through** the house whose roof matches the present (colour and symbol).
   Purple magic presents fit any house.
3. When a house has all its presents, its lights come on. Light all eight to win the night.
4. Humbugs chew through the light cables. Float close and shout **BOO!** to send them packing.
5. Fill the snow-globe meter, then **SHAKE** to pull every loose present on the planet to you.

Deliver quickly in a row for a HO! HO HO! HO HO HO! streak. Three nights lead up to Christmas Eve,
with a gift to unwrap between each, and bonus nights after that for as long as you can last.

| | Keyboard | Touch | Gamepad |
|---|---|---|---|
| Float | WASD or arrow keys | drag anywhere | left stick |
| BOO | Space or J | BOO button | A |
| SHAKE | Shift, E or K | SHAKE button | B or X |
| Pause | P or Esc | pause button | Start |
| Mute | M | speaker button on the title, or the pause menu | |

## Run it

```bash
npm install
npm run build        # writes dist/ (index.html, game.js, fonts.css)
node tools/serve.mjs # then open http://localhost:4173
```

`dist/` is checked in, so the game also runs from any static file host without building.
Everything is self-contained: models are built in code, all sound is synthesised, and the two
fonts are embedded.

## Layout

- `src/` – the game: `world.js` (planet, sky, snow globe), `ghost.js`, `house.js`, `actors.js`
  (presents, Humbugs, sleigh), `fx.js`, `game.js` (rules and camera), `ui.js` + `style.css`
  (the paper-tag interface), `audio.js`, `input.js`, `config.js` (every tunable number).
- `tests/` – browser checks driven by Playwright: `input.mjs` (real clicks, keys and touches),
  `balance.mjs` (a bot plays whole nights), `audio.mjs` (sound levels), `shot.mjs` (screenshots).
  They expect a Playwright with Chromium to be installed.
- `assets/fonts/` – Titan One and Grandstander, both under the SIL Open Font License.
