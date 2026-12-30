// The static edition uses paths relative to the document, including under a subdirectory.
// The standalone bundle embeds each file once and decodes it only on first use.
const urls = new Map()
export function asset(name) {
  if (typeof EMBEDDED_FILES === 'undefined') return './' + name
  if (!urls.has(name)) {
    const [type, encoded] = EMBEDDED_FILES[name]
    const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
    urls.set(name, URL.createObjectURL(new Blob([bytes], {type})))
  }
  return urls.get(name)
}
