import {asset} from './asset.js'

// Resolve styles and shell images before starting the presentation. Blob URLs also
// let the full-size network figure open in its own tab without a server.
const style = document.createElement('style')
style.textContent = EMBEDDED_CSS.replace(/url\(["']?\.\.\/([^"')]+)["']?\)/g,
  (_, name) => 'url("' + asset(name) + '")')
document.head.append(style)
for (const element of document.querySelectorAll('[data-src], [data-href]')) {
  if (element.dataset.src) element.src = asset(element.dataset.src)
  if (element.dataset.href) element.href = asset(element.dataset.href)
}
import('./app.js')
