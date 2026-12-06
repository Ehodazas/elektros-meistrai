// npm run fonts – builds small variable-font subsets in src/fonts/ from the @fontsource packages.
// "ext" keeps Lithuanian plus neighbouring languages' letters (names in forms) instead of all of Latin Extended.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import subsetFont from "subset-font";

const latin = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("") + " ©·²³°±×óÓõÕäÄöÖüÜéÉ–—‘’“”…€";
const ext = "ąčęėįšųūžĄČĘĖĮŠŲŪŽ" + "ćłńśźżĆŁŃŚŹŻ" + "āēģīķļņĀĒĢĪĶĻŅ" + "„‚→←−";
mkdirSync("src/fonts", { recursive: true });
for (const name of ["sofia-sans", "sofia-sans-condensed"])
  for (const [part, text] of [["latin", latin], ["latin-ext", ext]]) {
    // „ and arrows live in the latin file on Google's split, so subset them from both sources.
    const src = readFileSync(`node_modules/@fontsource-variable/${name}/files/${name}-${part}-wght-normal.woff2`);
    const out = await subsetFont(src, part === "latin" ? text + "„‚→←−" : text, { targetFormat: "woff2" });
    writeFileSync(`src/fonts/${name}-${part}.woff2`, out);
    console.log(name, part, Math.round(src.length / 1024) + " → " + Math.round(out.length / 1024) + " KB");
  }
