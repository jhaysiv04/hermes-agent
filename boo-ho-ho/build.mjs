// Builds the playable page into dist/: index.html (page + styles), game.js (bundle), fonts.css.
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'dist');
const dev = process.argv.includes('--dev');

await mkdir(out, { recursive: true });

await build({
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  format: 'esm',
  target: ['es2020'],
  minify: !dev,
  sourcemap: dev ? 'inline' : false,
  legalComments: 'eof',
  outfile: path.join(out, 'game.js'),
  logLevel: 'info',
});

const [html, css] = await Promise.all([
  readFile(path.join(root, 'src/index.html'), 'utf8'),
  readFile(path.join(root, 'src/style.css'), 'utf8'),
]);
await writeFile(path.join(out, 'index.html'), html.replace('/*__CSS__*/', () => css));

const font = async (file) => (await readFile(path.join(root, 'assets/fonts', file))).toString('base64');
const fontsCss = `/* Titan One and Grandstander, both SIL Open Font License 1.1. See assets/fonts in the source. */
@font-face{font-family:"Titan One";font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,${await font('titan-one.woff2')}) format("woff2")}
@font-face{font-family:"Grandstander";font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${await font('grandstander.woff2')}) format("woff2")}
`;
await writeFile(path.join(out, 'fonts.css'), fontsCss);
console.log('built dist/');
