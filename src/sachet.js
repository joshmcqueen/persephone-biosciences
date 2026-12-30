import * as THREE from 'three'

const halfWidth = .265, bottom = -1.55, top = .18
const {abs, sin, cos, exp, PI} = Math
const smooth = (a, b, n) => THREE.MathUtils.smoothstep(n, a, b)

// The print follows the front wall, including the rip-off strip. Use the
// same flower and typeface as the carton and the original stick photo.
function bloomPrint(flower) {
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = Math.round(canvas.width * (top - bottom) / (2 * halfWidth))
  const ctx = canvas.getContext('2d',{willReadFrequently:true})
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  const scale = canvas.width / (2 * halfWidth)
  const y = depth => (top + depth) * scale
  const cream = '#fff8ee'
  function line(text, depth, width, weight) {
    ctx.font = weight + ' 100px "Plus Jakarta Sans", sans-serif'
    const size = width * scale * 100 / ctx.measureText(text).width
    ctx.font = weight + ' ' + size + 'px "Plus Jakarta Sans", sans-serif'
    ctx.fillText(text, 320, y(depth))
  }
  function paint() {
    ctx.fillStyle = '#ff605d'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.textAlign = 'center'
    ctx.fillStyle = cream
    line('Persephone', .183, .335, 800)
    line('Daily', .244, .135, 550)
    line('Synergistic', .302, .306, 550)
    line('Synbiotic', .36, .262, 550)
    if (flower.complete && flower.naturalWidth) {
      const w = .31 * scale
      ctx.drawImage(flower, 320 - w / 2, y(.416), w, w * flower.naturalHeight / flower.naturalWidth)
    }
    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(320 - .172 * scale, y(.845), .344 * scale, .121 * scale, 12)
    else ctx.rect(320 - .172 * scale, y(.845), .344 * scale, .121 * scale)
    ctx.fill()
    ctx.fillStyle = '#df4146'
    line('Infants', .93, .224, 750)
    ctx.fillStyle = cream
    line('0–12 Months', 1.055, .352, 650)
    line('Dietary', 1.189, .141, 750)
    line('Supplement', 1.232, .236, 750)
    line('NET WT 1.025 g', 1.29, .225, 500)
    // Fine printed grain, baked once so it stays fixed to the film.
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const p = pixels.data
    let seed = 257
    for (let i = 0; i < p.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const grain = (seed >>> 27) - 15
      p[i] += grain
      p[i+1] += grain
      p[i+2] += grain
    }
    ctx.putImageData(pixels, 0, 0)
    texture.needsUpdate = true
  }
  paint()
  if (!flower.naturalWidth || !document.fonts.check('700 48px "Plus Jakarta Sans"')) {
    Promise.allSettled([flower.decode(), document.fonts.load('700 48px "Plus Jakarta Sans"')]).then(paint)
  }
  return texture
}

// Sample both sides of the tear from the same edge, so the film fits
// together before it opens. The seals transition into a pillowed tube.
function wall(u, y, side) {
  const edge = abs(u)
  const end = Math.min(y - bottom, top - y)
  const inflated = smooth(.075, .38, end)
  const seam = 1 - smooth(.068, .091, end)
  const arc = Math.max(0, cos(PI * .5 * u))
  const rip = (1 - edge**6) * (.0045 * sin(14*u) + .0025 * sin(44*u) + .002 * sin(113*u) + .0015 * sin(197*u))
  const notch = .012 * edge**8 * Math.max(0, 1 - abs(y) / .014)
  const x = u * (halfWidth - .017 * inflated - notch) + .026 * inflated * sin(PI*u)
  const crimp = seam * (.0019 * cos(end * 310) + .00035 * sin(end * 620))
  const twist = .008 * sin(4*y) * u + .002 * sin(10*u + 4*y)
  const pocket = (.004 + .087 * inflated) * arc**.78
  const pressure = exp(-((end - .187)**2) / .035)
  const diagonal = 9 * u + 27 * end + side
  const crease = pressure * (.012 * sin(diagonal) + .005 * cos(2.1 * diagonal - 6 * end))
  const fold = .0035 * sin(16*u + 6*y) + .002 * cos(34*u - 8*y)
  const depth = Math.max(.25 * pocket, pocket + arc * (.28 + .72 * edge) * (1 - seam) * (crease + fold))
  return [x, y + rip * (1 - smooth(0, .033, abs(y))), twist + crimp + side * depth]
}

function film(strip, front, back, foil, edge) {
  const part = new THREE.Group()
  const columns = 96
  // Concentrate rows where the heat seal is embossed.
  const rows = strip ? 84 : 178
  for (const side of [1, -1]) {
    const vertices = [], uv = [], faces = [], rim = [], rimFaces = []
    for (let row = 0; row <= rows; row++) {
      const y = strip ? top * (1 - row / rows) :
        row < 134 ? -1.44 * row / 134 : -1.44 + (bottom + 1.44) * (row - 134) / (rows - 134)
      for (let col = 0; col <= columns; col++) {
        const u = 2 * col / columns - 1
        const [x, h, z] = wall(u, y, side)
        const n = vertices.length / 3, a = n - columns - 1
        vertices.push(x, h, z)
        uv.push((u+1) / 2, (y - bottom) / (top - bottom))
        if (row && col) {
          if (side === 1) faces.push(a-1, n-1, n, a-1, n, a)
          else faces.push(a-1, n, n-1, a-1, a, n)
        }
        if (row === (strip ? rows : 0)) {
          const r = 2 * col
          rim.push(x, h, z, x, h + (strip ? .002 : -.002), z - side * .003)
          if (col) rimFaces.push(r-2, r-1, r, r-1, r+1, r)
        }
      }
    }
    const g = new THREE.BufferGeometry()
    g.setIndex(faces)
    g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    g.computeVertexNormals()
    part.add(new THREE.Mesh(g, side === 1 ? front : back))
    // The inner foil is visible through the open end and along its torn lip.
    part.add(new THREE.Mesh(g, foil))
    const lip = new THREE.BufferGeometry()
    lip.setAttribute('position', new THREE.Float32BufferAttribute(rim, 3))
    lip.setIndex(rimFaces)
    lip.computeVertexNormals()
    part.add(new THREE.Mesh(lip, edge))
  }
  return part
}

export function makeSachet(flowerImage) {
  const finish = {roughness: .43, metalness: .075}
  const front = new THREE.MeshStandardMaterial({...finish, map: bloomPrint(flowerImage)})
  const back = new THREE.MeshStandardMaterial({...finish, color: '#ff605d'})
  const foil = new THREE.MeshStandardMaterial({
    color: '#dddbe4', roughness: .31, metalness: .32, side: THREE.BackSide
  })
  const edge = foil.clone()
  edge.side = THREE.DoubleSide
  return {body: film(false, front, back, foil, edge), strip: film(true, front, back, foil, edge)}
}
