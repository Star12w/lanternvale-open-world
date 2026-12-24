// Lanternvale — entry dossier generator.
// Run with Node 22+:  node main.ts
// Writes out/dossier.md describing the game and verifying the build is
// fully self-contained (no external network references).

import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const gameHtml = join(root, "game", "index.html");

const GAME = {
  title: "Lanternvale — A Tiny Open World",
  genre: "2D open-world adventure (Canvas, keyboard + mouse)",
  world: "3600 x 2600 px valley: Ember Town, Windmill Hill, Mirror Lake, Pinewatch Tower, Old Stone Bridge, Crystal Shrine",
  quest:
    "Four-step main quest: receive the festival lantern from Mayor Hazel, " +
    "deliver it to Bram the Miller, gather 5 fallen star shards, light the " +
    "Pinewatch beacon, then return to Ember Town for the festival.",
  features: [
    "Free-roam scrolling world with meadows, pine forests, a lake, a river, mountains and a town",
    "Walk, run, ride a bicycle, or row a boat across Mirror Lake (terrain rules enforced)",
    "Named landmarks, roads, signpost labels and a live minimap with quest marker",
    "Five named NPCs with dialogue, rabbits, deer and birds",
    "Day / dusk / night cycle with lanterns, fireflies, stars and occasional rain",
    "All artwork drawn in Canvas code; all sound synthesized with WebAudio",
    "Start screen, quest HUD, toasts, and a festival victory screen with fireworks",
    "Zero external assets, fonts, libraries or network requests — fully offline",
  ],
  controls: "WASD / arrow keys to walk, Shift to run, E to talk / ride / row, M for sound",
};

function checkSelfContained(html: string): string[] {
  const problems: string[] = [];
  const external = html.match(/https?:\/\/[^\s"'<>]+/g) ?? [];
  if (external.length > 0) problems.push(`external URLs found: ${external.join(", ")}`);
  if (/<script[^>]+src=/i.test(html)) problems.push("external <script src> found");
  if (/<link[^>]+href=/i.test(html)) problems.push("external <link href> found");
  if (/<img[^>]+src=/i.test(html)) problems.push("external <img src> found");
  if (/url\(\s*['"]?https?:/i.test(html)) problems.push("external CSS url() found");
  return problems;
}

function main(): void {
  if (!existsSync(gameHtml)) {
    console.error(`Missing game file: ${gameHtml}`);
    process.exit(1);
  }
  const html = readFileSync(gameHtml, "utf8");
  const problems = checkSelfContained(html);
  const sizeKb = (statSync(gameHtml).size / 1024).toFixed(1);

  const dossier = [
    `# ${GAME.title}`,
    "",
    `**Genre:** ${GAME.genre}`,
    "",
    `**World:** ${GAME.world}`,
    "",
    `**Main quest:** ${GAME.quest}`,
    "",
    "**Features:**",
    ...GAME.features.map((f) => `- ${f}`),
    "",
    `**Controls:** ${GAME.controls}`,
    "",
    `**Build:** game/index.html (${sizeKb} KB, single file, offline)`,
    "",
    problems.length === 0
      ? "**Self-contained check:** PASS — no external network references."
      : `**Self-contained check:** FAIL — ${problems.join("; ")}`,
    "",
    "Open `game/index.html` in any desktop browser to play. " +
      "Screenshot scenes: append `?shot=1` … `?shot=5` to the URL.",
    "",
  ].join("\n");

  mkdirSync(join(root, "out"), { recursive: true });
  const outPath = join(root, "out", "dossier.md");
  writeFileSync(outPath, dossier, "utf8");

  console.log(GAME.title);
  console.log(`game/index.html: ${sizeKb} KB`);
  console.log(
    problems.length === 0
      ? "Self-contained check: PASS (no external references)"
      : `Self-contained check: FAIL (${problems.join("; ")})`
  );
  console.log(`Dossier written to ${outPath}`);
  if (problems.length > 0) process.exit(1);
}

main();
