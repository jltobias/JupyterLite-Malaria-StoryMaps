const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const output = process.argv[2];
if (!output || process.argv.length !== 3) {
  console.error("Usage: node scripts/build-reuse-package.cjs <output-directory>");
  process.exit(1);
}

const root = path.resolve(__dirname, "..");
const project = "https://github.com/jltobias/JupyterLite-Malaria-StoryMaps";
const bibliography = "https://jltobias.github.io/JupyterLite-Malaria-StoryMaps/REFERENCES.html";
const storiesFile = path.join(root, "storymaps", "stories.js");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(storiesFile, "utf8"), context, { filename: storiesFile });
const tours = context.window.MALARIA_TOURS;

const paragraphs = [
  "# Malaria atlas map tours",
  "The contributors dedicate their rights in the original tour narratives and splash illustration to the public domain under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The full terms are in [LICENSE](LICENSE).",
  "The dates and approximate map pins accompanying each story are in [stories.json](stories.json). The project created [the splash illustration](malaria-atlas.jpg) with OpenAI’s image generation tool.",
  "Each stop links to its historical source. Those publications retain their own terms. [Full bibliography](" + bibliography + ") · [Project repository](" + project + ")",
];

for (const tour of tours) {
  paragraphs.push("## " + tour.title, tour.description);
  for (const stop of tour.stops) {
    paragraphs.push(
      "### " + stop.year + " · " + stop.name + " · " + stop.title,
      stop.text,
      "[" + stop.sourceTitle + "](<" + stop.sourceUrl + ">)",
    );
  }
}

fs.mkdirSync(output, { recursive: true });
fs.copyFileSync(path.join(root, "LICENSE"), path.join(output, "LICENSE"));
fs.copyFileSync(path.join(root, "assets", "malaria-atlas.jpg"), path.join(output, "malaria-atlas.jpg"));
fs.writeFileSync(path.join(output, "stories.md"), paragraphs.join("\n\n") + "\n");
const data = { license: "CC0-1.0", source: project, bibliography, tours };
fs.writeFileSync(path.join(output, "stories.json"), JSON.stringify(data, null, 2) + "\n");
