# Lanternvale — A Tiny Open World

![make.fun competition](https://make.fun/badge/best-open-world-game-20261224-0000.svg)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Star12w/lanternvale-open-world/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Star12w/lanternvale-open-world/reward.svg)

Entered in the make.fun bounty [Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000).

A complete, original 2D open-world adventure that runs in any desktop
browser, fully offline. Every pixel is drawn with Canvas code and every
sound is synthesized with WebAudio — no external assets, fonts, libraries
or network requests.

## The story

Dusk is coming to the valley of Lanternvale, and the festival lanterns are
not lit yet. You are the lantern keeper. Mayor Hazel of **Ember Town**
entrusts you with the festival lantern: carry it north-west to Bram the
Miller on **Windmill Hill**, gather five fallen **star shards** scattered
across the valley, light the old beacon on **Pinewatch Tower**, then
return to town for the festival.

## The world

One continuous scrolling valley (3600 × 2600) with six named landmarks —
Ember Town, Windmill Hill, Mirror Lake, Pinewatch Tower, the Old Stone
Bridge and the Crystal Shrine — joined by dirt roads through meadows,
pine forests, a river, a mountain pass and golden fields. A live minimap
shows your position, the landmarks, the star shards and the quest marker.

## How to play

Open `game/index.html` in a desktop browser. No build step, no server.

| Key | Action |
| --- | --- |
| `WASD` / arrow keys | Walk |
| `Shift` | Run |
| `E` | Talk to people · ride the bicycle · row the boat · light the beacon |
| `M` | Sound on / off |

- The **bicycle** by the town plaza is fast on land.
- The **rowboat** at the Mirror Lake dock sails the lake; you cannot walk
  on water, and the boat cannot cross land. Step ashore with `E`.
- Mountains block the north except for the Crystal Shrine pass.

## Features

- Four-step main quest chain with HUD, golden marker, edge arrow and toasts
- Five named NPCs with dialogue; rabbits, deer and birds roam the valley
- Day → dusk → night cycle: lanterns glow, fireflies rise, stars and the
  moon come out, and soft rain sometimes drifts through
- Particles everywhere: fountain spray, chimney smoke, shard sparkles,
  boat wake, beacon embers and festival fireworks
- Synthesized ambient pads, birdsong, chimes, splashes and bells
- Start screen, quest HUD, minimap, and a victory screen with your stats

## Screenshots

![Ember Town](screenshots/lanternvale-1-town.svg)

![Mirror Lake at dusk](screenshots/lanternvale-2-lake.svg)

![Pinewatch Tower at night](screenshots/lanternvale-3-lighthouse.svg)

![Windmill Hill road](screenshots/lanternvale-4-windmill.svg)

## Project layout

```
main.ts            Node 22 entry: verifies the build, writes out/dossier.md
game/index.html    The whole game (single self-contained file)
screenshots/       Real screenshots of the game
LICENSE            MIT
```

Run the dossier generator with:

```
node main.ts
```

Screenshot scenes are built in for capture: open
`game/index.html?shot=1` … `?shot=5` (town, lake at dusk, beacon at night,
festival victory, windmill road). Normal play uses no parameters.

## License

MIT — see `LICENSE`. All artwork, names, music and code are original.
