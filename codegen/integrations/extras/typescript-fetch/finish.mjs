#!/usr/bin/env node
/**
 * Finish one generated typescript-fetch client after assemble.mjs (which vendored src/crossly.ts,
 * src/webhooks.ts and src/webhooks-middleware.ts into it):
 *
 *   node codegen/integrations/extras/typescript-fetch/finish.mjs <seller|buyer>   (run by codegen/ci/check-typescript-fetch.sh)
 *
 *   1. package.json: npm metadata the 5.4.0 template omits (license, repository, files, engines, provenance),
 *      and a current TypeScript (the template pins ^3.9, which predates the dom lib's AbortSignal.reason).
 *   2. tsconfig.json: ES2019 output (async iterators for paginate) instead of ES5.
 *   3. src/version.ts from package.json; src/index.ts re-exports the vendored modules.
 *
 * Idempotent: ci.yml runs it again over the committed tree and must find nothing to change.
 */
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = resolve(process.argv[2] ?? '');
const api = basename(dir);
const die = (m) => {
  console.error(`finish.mjs (${api}): ${m}`);
  process.exit(1);
};
if (!['seller', 'buyer'].includes(api) || !existsSync(join(dir, 'package.json'))) die(`${dir} is not a generated client`);
// The vendor list again (assemble.mjs copies it after generation): ci.yml checks the committed tree against the
// CURRENT hand-written files, and a tree generated before they existed has none.
const CODEGEN = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
for (const v of JSON.parse(readFileSync(join(CODEGEN, 'repo.json'), 'utf8')).vendor ?? []) {
  if (v.to.startsWith(`${api}/`)) copyFileSync(join(CODEGEN, 'integrations', v.from), join(dir, v.to.slice(api.length + 1)));
}
for (const f of ['crossly.ts', 'webhooks.ts', 'webhooks-middleware.ts']) {
  if (!existsSync(join(dir, 'src', f))) die(`src/${f} was not vendored (codegen/repo.json vendor list)`);
}
const put = (rel, text) => {
  const f = join(dir, rel);
  if (!existsSync(f) || readFileSync(f, 'utf8') !== text) writeFileSync(f, text);
};

// 1. package.json
const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
const what =
  api === 'seller'
    ? 'your store: listings, crossposting, orders, inventory, analytics'
    : 'shopping: cart, orders, wishlists, offers, cashback';
const out = {
  name: pkg.name,
  version: pkg.version,
  description: `Official Crossly ${api} API client for the Fetch API (Cloudflare Workers, Deno, Bun, Node 18+): ${what}. With webhook verification.`,
  author: 'Crossly',
  license: 'MIT',
  homepage: 'https://crossly.net/docs',
  repository: { type: 'git', url: 'git+https://github.com/crossly-dev/crossly-typescript-fetch.git', directory: api },
  bugs: { url: 'https://github.com/crossly-dev/crossly-typescript-fetch/issues' },
  keywords: ['crossly', 'reselling', 'ecommerce', 'marketplace', 'api', 'sdk', 'fetch', 'cloudflare-workers', 'deno', 'bun'],
  main: pkg.main ?? './dist/index.js',
  typings: pkg.typings ?? './dist/index.d.ts',
  files: ['dist'],
  sideEffects: false,
  engines: { node: '>=18' },
  scripts: { ...pkg.scripts, build: 'tsc', prepare: 'npm run build' },
  devDependencies: { ...pkg.devDependencies, typescript: '5.9.3' },
  publishConfig: { access: 'public', provenance: true },
};
put('package.json', `${JSON.stringify(out, null, 2)}\n`);

// 2. tsconfig.json
const ts = JSON.parse(readFileSync(join(dir, 'tsconfig.json'), 'utf8'));
ts.compilerOptions = { ...ts.compilerOptions, target: 'es2019', lib: ['es2019', 'dom'] };
put('tsconfig.json', `${JSON.stringify(ts, null, 2)}\n`);

// 2b. An operation with two tags is written into BOTH API classes' files, each exporting the same
// `<Op>Request` interface (and param enums), and apis/index.ts `export *`s both: an ambiguous re-export. Keep the
// first file's names and prefix the others' with their class (`InventoryApiGetAnalyticInventoryRequest`).
const apisDir = join(dir, 'src', 'apis');
const owner = new Map();
let renamed = 0;
for (const f of readdirSync(apisDir).filter((n) => n.endsWith('Api.ts')).sort()) {
  const p = join(apisDir, f);
  const before = readFileSync(p, 'utf8');
  let t = before;
  const cls = f.replace(/\.ts$/, '');
  for (const [, name] of [...before.matchAll(/^export (?:interface|const|type|enum) (\w+)/gm)]) {
    if (name === cls) continue;
    if (!owner.has(name)) {
      owner.set(name, f);
      continue;
    }
    if (owner.get(name) === f) continue;
    t = t.replace(new RegExp(`\\b${name}\\b`, 'g'), `${cls}${name}`);
    renamed++;
  }
  if (t !== before) writeFileSync(p, t);
}
if (renamed) console.log(`renamed ${renamed} export(s) duplicated across multi-tag operations`);

// 3. version and exports
put(
  'src/version.ts',
  `// Written by codegen/integrations/extras/typescript-fetch/finish.mjs from package.json.\nexport const SDK_VERSION = '${pkg.version}';\n`,
);
let index = readFileSync(join(dir, 'src', 'index.ts'), 'utf8');
for (const m of ['./version', './crossly', './webhooks', './webhooks-middleware']) {
  if (!index.includes(`export * from '${m}';`) && !index.includes(`export * from '${m}.ts';`))
    index = `${index.trimEnd()}\nexport * from '${m}.ts';\n`;
}
put('src/index.ts', index);

// 3b. JSR's "fast check" wants an explicit type on every exported symbol (no slow types); the 5.4.0 runtime.ts
// leaves these few to inference.
let runtimeTs = readFileSync(join(dir, 'src', 'runtime.ts'), 'utf8');
for (const [from, to] of [
  ['export const BASE_PATH = ', 'export const BASE_PATH: string = '],
  ['constructor(protected configuration = new Configuration())', 'constructor(protected configuration: Configuration = new Configuration())'],
  ['(this: T, ...middlewares: Middleware[]) {', '(this: T, ...middlewares: Middleware[]): T {'],
  ["(this: T, ...preMiddlewares: Array<Middleware['pre']>) {", "(this: T, ...preMiddlewares: Array<Middleware['pre']>): T {"],
  ["(this: T, ...postMiddlewares: Array<Middleware['post']>) {", "(this: T, ...postMiddlewares: Array<Middleware['post']>): T {"],
  ['export function exists(json: any, key: string) {', 'export function exists(json: any, key: string): boolean {'],
  ['export function mapValues(data: any, fn: (item: any) => any) {', 'export function mapValues(data: any, fn: (item: any) => any): any {'],
]) {
  if (runtimeTs.includes(from)) runtimeTs = runtimeTs.replace(from, to);
  else if (!runtimeTs.includes(to)) console.warn(`finish.mjs (${api}): runtime.ts no longer has \`${from}\` (JSR slow types?)`);
}
put('src/runtime.ts', runtimeTs);

// 4. JSR (jsr.io) publishes the TypeScript source itself, and resolves imports the way Deno does: a relative
// specifier must name the file. Rewrite every `from './x'` to './x.ts' (or './x/index.ts' for a folder);
// tsconfig's rewriteRelativeImportExtensions turns them back into './x.js' in the npm build.
const srcDir = join(dir, 'src');
const SPEC = /^(\s*(?:import|export|\})[^'"\n]*?\bfrom\s+)(['"])(\.{1,2}\/[^'"\n]+)\2/gm;
// JSR caps a package version at 20 MB of files, and the seller client's source is ~28 MB, mostly generator
// boilerplate: the same spec banner (and tslint/eslint pragmas) atop all ~7000 files, JSDoc that only restates
// the TypeScript (`@type {string}`, `@memberof X`, `@export`, `@interface X`, `@enum`) and 4-space indentation.
// Drop those and indent by 2; descriptions stay (~18.5 MB). Only a file that still has the banner (fresh from the
// generator) is slimmed, which keeps the re-indent from running twice.
const BANNER =
  /^\/\* tslint:disable \*\/\r?\n\/\* eslint-disable \*\/\r?\n\/\*\*\r?\n \* Crossly (?:Seller|Buyer) API\r?\n[\s\S]*?\* Do not edit the class manually\.\r?\n \*\/\r?\n\s*/;
const slim = (text) =>
  !BANNER.test(text)
    ? text
    : text
        .replace(BANNER, '')
        .replace(/^[ \t]*\*[ \t]*@(?:type|memberof|export|interface|enum)\b.*\r?\n/gm, '')
        .replace(/^[ \t]*\/\*\*\r?\n(?:[ \t]*\*[ \t]*\r?\n)*[ \t]*\*\/\r?\n/gm, '')
        .replace(/^((?: {4})+)/gm, (s) => ' '.repeat(s.length / 2));
let rewritten = 0;
const walk = (d) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.ts')) {
      const before = readFileSync(p, 'utf8');
      const after = slim(before).replace(SPEC, (all, head, q, spec) => {
        if (/\.(ts|js|mjs|json)$/.test(spec)) return all;
        const target = resolve(dirname(p), spec);
        const fixed = existsSync(`${target}.ts`)
          ? `${spec}.ts`
          : existsSync(join(target, 'index.ts'))
            ? `${spec.replace(/\/$/, '')}/index.ts`
            : die(`${p}: cannot resolve import '${spec}'`);
        return `${head}${q}${fixed}${q}`;
      });
      if (after !== before) {
        writeFileSync(p, after);
        rewritten++;
      }
    }
  }
};
walk(srcDir);
if (rewritten) console.log(`slimmed and added .ts extensions to imports in ${rewritten} file(s)`);
const ts2 = JSON.parse(readFileSync(join(dir, 'tsconfig.json'), 'utf8'));
if (ts2.compilerOptions.rewriteRelativeImportExtensions !== true) {
  ts2.compilerOptions.rewriteRelativeImportExtensions = true;
  put('tsconfig.json', `${JSON.stringify(ts2, null, 2)}\n`);
}

// 5. jsr.json: the same version, published from source (README and LICENSE beside it).
const license = join(dir, '..', 'LICENSE');
if (existsSync(license)) put('LICENSE', readFileSync(license, 'utf8'));
const jsr = {
  name: api === 'seller' ? '@crossly/fetch' : '@crossly/fetch-buyer',
  version: pkg.version,
  license: 'MIT',
  exports: './src/index.ts',
  publish: { include: ['src/**/*.ts', 'README.md', 'LICENSE'] },
};
put('jsr.json', `${JSON.stringify(jsr, null, 2)}\n`);
console.log(`finished ${api} (${pkg.name}@${pkg.version}, jsr ${jsr.name})`);
