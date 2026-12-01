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
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = resolve(process.argv[2] ?? '');
const api = basename(dir);
const die = (m) => {
  console.error(`finish.mjs (${api}): ${m}`);
  process.exit(1);
};
if (!['seller', 'buyer'].includes(api) || !existsSync(join(dir, 'package.json')))
  die(`${dir} is not a generated client`);
// The vendor list again (assemble.mjs copies it after generation): ci.yml checks the committed tree against the
// CURRENT hand-written files, and a tree generated before they existed has none.
const CODEGEN = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
for (const v of JSON.parse(readFileSync(join(CODEGEN, 'repo.json'), 'utf8')).vendor ?? []) {
  if (v.to.startsWith(`${api}/`))
    copyFileSync(join(CODEGEN, 'integrations', v.from), join(dir, v.to.slice(api.length + 1)));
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
  keywords: [
    'crossly',
    'reselling',
    'ecommerce',
    'marketplace',
    'api',
    'sdk',
    'fetch',
    'cloudflare-workers',
    'deno',
    'bun',
  ],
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
for (const f of readdirSync(apisDir)
  .filter((n) => n.endsWith('Api.ts'))
  .sort()) {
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
  [
    'constructor(protected configuration = new Configuration())',
    'constructor(protected configuration: Configuration = new Configuration())',
  ],
  ['(this: T, ...middlewares: Middleware[]) {', '(this: T, ...middlewares: Middleware[]): T {'],
  [
    "(this: T, ...preMiddlewares: Array<Middleware['pre']>) {",
    "(this: T, ...preMiddlewares: Array<Middleware['pre']>): T {",
  ],
  [
    "(this: T, ...postMiddlewares: Array<Middleware['post']>) {",
    "(this: T, ...postMiddlewares: Array<Middleware['post']>): T {",
  ],
  ['export function exists(json: any, key: string) {', 'export function exists(json: any, key: string): boolean {'],
  [
    'export function mapValues(data: any, fn: (item: any) => any) {',
    'export function mapValues(data: any, fn: (item: any) => any): any {',
  ],
]) {
  if (runtimeTs.includes(from)) runtimeTs = runtimeTs.replace(from, to);
  else if (!runtimeTs.includes(to))
    console.warn(`finish.mjs (${api}): runtime.ts no longer has \`${from}\` (JSR slow types?)`);
}
// 3c. One bearer-token helper on BaseAPI: every operation otherwise repeats the same 8-line token block (~0.75 MB of
// the seller source; step 4 swaps each block for a call). Same behaviour: no token configured, or an empty one,
// sends no Authorization header.
if (!runtimeTs.includes('protected async crosslyBearer(')) {
  const ctor = /^([ \t]*)constructor\(protected configuration: Configuration = new Configuration\(\)\)/m;
  if (!ctor.test(runtimeTs)) die('runtime.ts: no BaseAPI constructor to put crosslyBearer before');
  runtimeTs = runtimeTs.replace(ctor, (line, ind) =>
    [
      `/** Sets \`Authorization: Bearer <token>\` from the configured access token, when there is one. */`,
      'protected async crosslyBearer(headers: HTTPHeaders, scheme: string): Promise<void> {',
      '    const token = this.configuration && this.configuration.accessToken;',
      '    if (token) {',
      '        const tokenString = await token(scheme, []);',
      '        if (tokenString) {',
      '            headers["Authorization"] = `Bearer ${tokenString}`;',
      '        }',
      '    }',
      '}',
      '',
      line.slice(ind.length),
    ]
      .map((l) => (l ? ind + l : l))
      .join('\n'),
  );
}
put('src/runtime.ts', runtimeTs);

// 4. JSR (jsr.io) publishes the TypeScript source itself, and resolves imports the way Deno does: a relative
// specifier must name the file. Rewrite every `from './x'` to './x.ts' (or './x/index.ts' for a folder);
// tsconfig's rewriteRelativeImportExtensions turns them back into './x.js' in the npm build.
const srcDir = join(dir, 'src');
const SPEC = /^(\s*(?:import|export|\})[^'"\n]*?\bfrom\s+)(['"])(\.{1,2}\/[^'"\n]+)\2/gm;
// JSR caps a package version at 20 MiB (20971520 bytes) of files, and the seller client's source is ~30 MB, mostly
// generator boilerplate. Slimmed only as far as 2-space indentation it was 21.16 MB on 2026-12-01 and JSR refused
// @crossly/fetch 0.4.0. What goes, none of it behaviour or documentation:
//   - the same spec banner (and tslint/eslint pragmas) atop all ~8000 files;
//   - JSDoc that only restates the TypeScript (`@type {string}`, `@memberof X`, `@export`, `@interface X`, `@enum`);
//     a one-line description stays, written on one line;
//   - imported names a file never uses (each model imports X, XFromJSON, XFromJSONTyped and XToJSON of every model
//     it references, one per line, and uses one or two of them): ~2.3 MB;
//   - the per-operation bearer-token block, now BaseAPI.crosslyBearer (3c): ~0.75 MB;
//   - blank lines, and 4-space indentation (one tab per level now).
// That leaves ~17 MB, and step 6 fails the check if the JSR file set reaches the cap anyway, before anything is
// published. Only a file that still has the banner (fresh from the generator) is slimmed: a second run changes nothing.
const BANNER =
  /^\/\* tslint:disable \*\/\r?\n\/\* eslint-disable \*\/\r?\n\/\*\*\r?\n \* Crossly (?:Seller|Buyer) API\r?\n[\s\S]*?\* Do not edit the class manually\.\r?\n \*\/\r?\n\s*/;
const AUTH_BLOCK =
  /^([ \t]*)if \(this\.configuration && this\.configuration\.accessToken\) \{\r?\n[ \t]*const token = this\.configuration\.accessToken;\r?\n[ \t]*const tokenString = await token\(("[^"\n]*"), \[\]\);\r?\n(?:[ \t]*\r?\n)?[ \t]*if \(tokenString\) \{\r?\n[ \t]*headerParameters\["Authorization"\] = `Bearer \$\{tokenString\}`;\r?\n[ \t]*\}\r?\n[ \t]*\}\r?\n/gm;
const NAMED_IMPORT = /^import \{([^}]*)\} from (['"][^'"\n]+['"]);[ \t]*\r?\n/gm;
const dropUnusedImports = (text) => {
  const body = text.replace(NAMED_IMPORT, '');
  return text.replace(NAMED_IMPORT, (all, names, from) => {
    const keep = names
      .split(',')
      .map((n) => n.trim())
      .filter((n) => n && new RegExp(`\\b${n.replace(/^type\s+/, '').replace(/^.*\sas\s+/, '')}\\b`).test(body));
    return keep.length ? `import { ${keep.join(', ')} } from ${from};\n` : '';
  });
};
const slim = (text) =>
  !BANNER.test(text)
    ? text
    : dropUnusedImports(
        text
          .replace(BANNER, '')
          .replace(/^[ \t]*\*[ \t]*@(?:type|memberof|export|interface|enum)\b.*\r?\n/gm, '')
          .replace(/^[ \t]*\/\*\*\r?\n(?:[ \t]*\*[ \t]*\r?\n)*[ \t]*\*\/\r?\n/gm, '')
          .replace(AUTH_BLOCK, '$1await this.crosslyBearer(headerParameters, $2);\n')
          // Every model's null guards, each written out as two or three if-blocks, as one line with the same result.
          .replace(
            /^([ \t]*)if \(\(json === undefined\) \|\| \(json === null\)\) \{\r?\n[ \t]*return json;\r?\n[ \t]*\}\r?\n/gm,
            '$1if (json == null) return json;\n',
          )
          .replace(
            /^([ \t]*)if \(value === undefined\) \{\r?\n[ \t]*return undefined;\r?\n[ \t]*\}\r?\n[ \t]*if \(value === null\) \{\r?\n[ \t]*return null;\r?\n[ \t]*\}\r?\n/gm,
            '$1if (value == null) return value;\n',
          )
          // exists(json, k) is `json[k] != null`, so this maps null and undefined to undefined, as `?? undefined` does.
          .replace(/!exists\(json, ('[^'\n]+')\) \? undefined : json\[\1\]/g, 'json[$1] ?? undefined'),
      )
        .replace(/^([ \t]*)\/\*\*\r?\n[ \t]*\* ([^\r\n]*)\r?\n[ \t]*\*\/\r?\n/gm, '$1/** $2 */\n')
        .replace(/^[ \t]*\r?\n/gm, '')
        .replace(/^((?: {4})+)/gm, (s) => '\t'.repeat(s.length / 4));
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

// 6. JSR refuses a version whose files reach 20 MiB, and its publish step runs AFTER npm's. Fail here, in the check,
// so a release never ships to one registry and not the other; warn from 90 %.
const JSR_MAX = 20971520;
let jsrBytes = 0;
const sizeOf = (d) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) sizeOf(p);
    else if (e.name.endsWith('.ts')) jsrBytes += statSync(p).size;
  }
};
sizeOf(srcDir);
for (const f of ['README.md', 'LICENSE']) if (existsSync(join(dir, f))) jsrBytes += statSync(join(dir, f)).size;
const mib = (n) => `${(n / 1048576).toFixed(2)} MiB`;
if (jsrBytes >= JSR_MAX) die(`the JSR file set is ${mib(jsrBytes)}, JSR's cap is ${mib(JSR_MAX)}: slim more in step 4`);
if (jsrBytes > JSR_MAX * 0.9)
  console.log(`::warning::${api}: the JSR file set is ${mib(jsrBytes)} of JSR's ${mib(JSR_MAX)} cap`);
console.log(`finished ${api} (${pkg.name}@${pkg.version}, jsr ${jsr.name})`);
