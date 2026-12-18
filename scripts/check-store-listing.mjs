// Keeps the Google Play store listing uploadable (docs/releasing.md, "Google Play"). Every language
// Zapper ships has a title, a short description and a full description under
// fastlane/metadata/android/<locale>/, none empty and none over Play's limits. Play Console refuses
// an over-long field only when someone pastes it in, long after the text was reviewed here.
//
//   node scripts/check-store-listing.mjs              check the repository
//   node scripts/check-store-listing.mjs --self-test  prove the check fails on bad input and passes on good
import { readFileSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// The app's languages (docs/translations.md) as Play locales.
export const LOCALES = ["en-US", "fr-FR", "es-ES", "de-DE", "pl-PL"];
// Play Console's limits, in characters.
export const LIMITS = { "title.txt": 30, "short_description.txt": 80, "full_description.txt": 4000 };

/** Problems with the listing under [dir], one string each. */
export function listingProblems(dir) {
  const problems = [];
  for (const locale of LOCALES) {
    for (const [file, limit] of Object.entries(LIMITS)) {
      const path = join(dir, locale, file);
      if (!existsSync(path)) {
        problems.push(`${locale}/${file} is missing`);
        continue;
      }
      const text = readFileSync(path, "utf8").replace(/\n+$/, "");
      const length = [...text].length;
      if (length === 0) problems.push(`${locale}/${file} is empty`);
      if (length > limit) problems.push(`${locale}/${file} has ${length} characters; Play allows ${limit}`);
    }
  }
  return problems;
}

function selfTest() {
  const dir = mkdtempSync(join(tmpdir(), "listing-"));
  const write = (locale, file, text) => {
    mkdirSync(join(dir, locale), { recursive: true });
    writeFileSync(join(dir, locale, file), text);
  };
  const fail = (what) => {
    console.error(`self-test failed: ${what}`);
    rmSync(dir, { recursive: true, force: true });
    process.exit(1);
  };
  try {
    for (const locale of LOCALES) for (const file of Object.keys(LIMITS)) write(locale, file, "Zapper\n");
    if (listingProblems(dir).length !== 0) fail("a complete listing was refused");
    write("fr-FR", "title.txt", "é".repeat(31) + "\n");
    if (!listingProblems(dir).some((p) => p.startsWith("fr-FR/title.txt has 31"))) fail("a 31-character title passed");
    write("fr-FR", "title.txt", "é".repeat(30) + "\n");
    if (listingProblems(dir).length !== 0) fail("a 30-character title with accents was refused");
    rmSync(join(dir, "pl-PL", "short_description.txt"));
    if (!listingProblems(dir).includes("pl-PL/short_description.txt is missing")) fail("a missing file passed");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log("self-test passed: the check refuses an over-long field and a missing file, and accepts a good listing.");
  process.exit(0);
}

if (process.argv.includes("--self-test")) selfTest();

const dir = join(root, "fastlane", "metadata", "android");
const problems = listingProblems(dir);
if (problems.length > 0) {
  console.error(`Store listing in ${relative(root, dir)}:`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`Store listing OK: ${LOCALES.length} languages within Play's limits.`);
