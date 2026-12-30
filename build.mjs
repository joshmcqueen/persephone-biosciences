import assert from 'node:assert/strict'
import {cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs'
import {extname} from 'node:path'
import {Script} from 'node:vm'
import {build} from 'esbuild'

const read = path => readFileSync(path, 'utf8')
const options = {bundle: true, minify: true, target: 'es2020', legalComments: 'eof'}
const folders = ['brand', 'images', 'people', 'sound']
const licenses = ['brand/OFL.txt', 'vendor/three-license.txt']
const types = {
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.wav': 'audio/wav'
}

// Both editions use the shell's stylesheet order and the same set of public assets.
const paths = folders.flatMap(dir => readdirSync('public/' + dir, {withFileTypes: true})
  .filter(entry => entry.isFile() && types[extname(entry.name)])
  .map(entry => dir + '/' + entry.name)).sort()
const shell = read('index.html')
const link = /<link rel="stylesheet" href="\.\/(src\/[\w-]+\.css)">\s*/g
const styles = [...shell.matchAll(link)].map(([, path]) => read(path))
assert(styles.length, 'Missing stylesheets in index.html')
const css = styles.join('\n')
for (const [, path] of css.matchAll(/url\(["']?\.\.\/([^"')]+)["']?\)/g)) {
  assert(paths.includes(path), 'Missing CSS asset ' + path)
}

async function website() {
  // Rebuild the entire output so renamed chunks and retired media cannot ship.
  rmSync('dist', {recursive: true, force: true})
  mkdirSync('dist/src', {recursive: true})
  for (const path of [...paths, ...licenses, 'layout.html']) cpSync('public/' + path, 'dist/' + path)
  await build({...options, entryPoints: ['src/app.js'], format: 'esm', splitting: true,
    outdir: 'dist/src', chunkNames: '[name]'})
  writeFileSync('dist/src/edition.css', css)
  const html = shell.replace(link, '').replace('</head>', '<link rel="stylesheet" href="./src/edition.css">\n</head>')
  for (const [, path] of html.matchAll(/(?:href|src)="\.\/([^"]+)"/g)) {
    assert(existsSync('dist/' + path), 'Missing HTML asset ' + path)
  }
  writeFileSync('dist/index.html', html)
  console.log('Built dist/index.html and dist/layout.html')
}

async function standalone() {
  const files = Object.fromEntries(paths.map(path =>
    [path, [types[extname(path)], readFileSync('public/' + path, 'base64')]]))
  const result = await build({...options, entryPoints: ['src/offline.js'], format: 'iife', write: false,
    define: {EMBEDDED_FILES: JSON.stringify(files), EMBEDDED_CSS: JSON.stringify(css)}})
  const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
  new Script(js)
  const notices = licenses.map(path => read('public/' + path)).join('\n')
  const html = shell.replace(link, '')
    .replace(/<link rel="preload"[^>]*>|<script type="module"[^>]*><\/script>/g, '')
    .replace(/(src|href)="\.\/([^"]+)"/g, (_, key, path) => {
      assert(files[path], 'Missing standalone asset ' + path)
      return 'data-' + key + '="' + path + '"'
    })
    .replace('</body>', () => '<script>' + js + '</script>\n<!--\n' + notices + '\n-->\n</body>')
  mkdirSync('release', {recursive: true})
  writeFileSync('release/Persephone-Interactive.html', html)
  console.log('Built release/Persephone-Interactive.html (' + (Buffer.byteLength(html) / 1048576).toFixed(1) + ' MiB)')
}

if (process.argv.includes('--offline')) await standalone()
else await website()
