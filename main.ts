// DealHunt hand-in program (Node 22, standard library only).
//
// What it does: takes the static site in app/ and the renders in
// screenshots/ that sit beside this file, copies both into the hand-in
// directory, and writes dossier.json there using the vendored make.fun
// library. The library re-reads the copied files and produces the exact
// dossier the scorer compares against, so this program never edits the
// site on its way out — it only moves it and summarises it.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader, MAKEFUN_OUTPUT_DIR is unset and the output is /output.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const handInDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(name) {
  const from = join(repoRoot, name);
  const to = join(handInDir, name);
  if (!existsSync(from)) throw new Error(`hand-in: ${name}/ is missing from the repository`);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(handInDir, { recursive: true });
copyTree('app');
copyTree('screenshots');

// Guard against a stale hand-in: a previous dossier.json from an older
// build must never survive into this run's output.
rmSync(join(handInDir, 'dossier.json'), { force: true });

try {
  writeFileSync(join(handInDir, 'dossier.json'), buildDossier(handInDir, dossierCaps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`hand-in refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
