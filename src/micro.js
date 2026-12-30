import * as THREE from 'three';

// Illustrative cells. Extract a continuous membrane across the bifurcation
// so the two ends share one skin even as the cell tumbles.
export function membrane(fork) {
  const nx = 39, ny = 57, nz = 21, row = nx, layer = nx * ny;
  const field = new Float32Array(layer * nz), ids = new Uint16Array(field.length);
  const xyz = [], faces = [], step = 0.035;
  const dx = (nx - 1) / 2, dy = (ny - 1) / 2, dz = (nz - 1) / 2;
  function branch(ax, ay, az, bx, by, bz, r0, r1) {
    const x = bx - ax, y = by - ay, z = bz - az, len = x*x + y*y + z*z;
    return (u, v, w) => {
      u -= ax; v -= ay; w -= az;
      const t = Math.max(0, Math.min(1, (u*x + v*y + w*z) / len));
      u -= t*x; v -= t*y; w -= t*z;
      return Math.sqrt(u*u + v*v + w*w) - (r0 + (r1 - r0) * t);
    };
  }
  const parts = fork ? [
    branch(.09, -.66, .09, 0, .05, 0, .164, .145),
    branch(0, -.02, 0, -.31, .54, -.058, .126, .142),
    branch(.01, -.03, 0, .26, .43, .122, .121, .144)
  ] : [
    branch(.05, -.56, 0, -.05, -.01, .03, .136, .143),
    branch(-.05, -.14, .03, .02, .53, -.02, .133, .158)
  ];
  let p = 0;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = (i - dx) * step, y = (j - dy) * step, z = (k - dz) * step;
    let d = parts[0](x, y, z);
    for (let b = 1; b < parts.length; b++) {
      const e = parts[b](x, y, z), h = Math.max(0, .125 - Math.abs(d - e));
      d = Math.min(d, e) - 2 * h * h;
    }
    field[p++] = d + .005 * Math.sin(29*x - y*41 + z*14) * Math.sin(26*z + y*9)
      + .002 * Math.cos(53*x + 57*z + y*75);
  }

  // Surface nets, with one averaged crossing per cell.
  const strides = [1, row, layer];
  const offsets = [0, 1, row, row+1, layer, layer+1, layer+row, layer+row+1];
  function quad(q, s, t) {
    const a = ids[q], b = ids[q-s], c = ids[q-s-t], d = ids[q-t];
    if (field[q] < 0) faces.push(a,b,c, a,c,d);
    else faces.push(a,d,c, a,c,b);
  }
  for (let k = 0; k < nz-1; k++) for (let j = 0; j < ny-1; j++) for (let i = 0; i < nx-1; i++) {
    const q = i + j * row + k * layer;
    let mask = 0;
    for (let n = 0; n < 8; n++) if (field[q + offsets[n]] < 0) mask |= 1 << n;
    if (mask === 0 || mask === 255) continue;
    let x = 0, y = 0, z = 0, count = 0;
    for (let n = 0; n < 8; n++) for (let axis = 0; axis < 3; axis++) {
      if (n & (1 << axis)) continue;
      const a = field[q + offsets[n]], b = field[q + offsets[n] + strides[axis]];
      if ((a < 0) === (b < 0)) continue;
      const t = a / (a - b);
      count++;
      x += axis === 0 ? t : (n & 1);
      y += axis === 1 ? t : (n >> 1 & 1);
      z += axis === 2 ? t : (n >> 2 & 1);
    }
    ids[q] = xyz.length / 3;
    xyz.push((i - dx + x/count)*step, (j - dy + y/count)*step, (k - dz + z/count)*step);
    for (let axis = 0; axis < 3; axis++) {
      if ((field[q] < 0) !== (field[q + strides[axis]] < 0))
        quad(q, strides[(axis+1)%3], strides[(axis+2)%3]);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}

function skin(tint, shade, opacity) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      tint: {value: new THREE.Color(tint)},
      shade: {value: new THREE.Color(shade)},
      opacity: {value: opacity}
    },
    vertexShader: `
      varying vec3 vP, vN;
      void main() {
        vP = position;
        vN = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec3 vP, vN;
      uniform vec3 tint, shade;
      uniform float opacity;
      float hash(vec3 p) {
        p = fract(p * vec3(.1031, .1030, .0973));
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float noise(vec3 p) {
        vec3 i = floor(p), u = fract(p);
        u = u*u*(3. - 2.*u);
        vec3 e = vec3(1.,0.,0.);
        return mix(mix(mix(hash(i), hash(i+e.xyy), u.x),
                       mix(hash(i+e.yxy), hash(i+e.xxy), u.x), u.y),
                   mix(mix(hash(i+e.yyx), hash(i+e.xyx), u.x),
                       mix(hash(i+e.yxx), hash(i+e.xxx), u.x), u.y), u.z);
      }
      void main() {
        vec3 n = normalize(vN);
        float cloud = noise(vP * 9.);
        float grain = noise(vP * 94.);
        float textureMix = noise(vP * 35. + 2. * cloud);
        float flecks = smoothstep(.63, .84, textureMix * .55 + grain * .45);
        vec3 light = normalize(vec3(-.78, .88, .3));
        float scatter = .48 + .43 * dot(n, light);
        float rim = pow(1. - clamp(n.z, 0., 1.), 1.18);
        float glint = pow(max(0., dot(n, normalize(light + vec3(0.,0.,.42)))), 14.);
        float speckle = .7 * grain + .42 * textureMix;
        vec3 c = mix(shade, tint, scatter * scatter * (.7 + .84 * cloud));
        c *= .65 + .8*speckle;
        c += tint * (.12 * cloud + flecks * .43);
        c += vec3(1., .86, .74) * (.09 + .27*speckle) * glint;
        c += mix(vec3(1.,.29,.16), vec3(1.,.59,.56), scatter) * rim * (.61 + speckle);
        c += vec3(.77,.31,1.) * pow(max(0.,dot(n,normalize(vec3(.46,.69,.44)))), 14.) * grain;
        float a = opacity * (.75 + .14*cloud + .26*rim + .11*grain);
        gl_FragColor = vec4(c, min(1., a));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
}

function suspension(scene) {
  const g = new THREE.BufferGeometry();
  const points = [], phases = [];
  for (let i = 1; i <= 185; i++) {
    points.push(4.6*((i*.754877666) % 1 - .5), 4.6*((i*.569840291) % 1 - .5), 2*Math.sin(36*i));
    phases.push(3.56*i);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  g.setAttribute('phase', new THREE.Float32BufferAttribute(phases, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {clock: {value: 0}, density: {value: 1}},
    vertexShader: `
      attribute float phase;
      uniform float clock, density;
      varying float alpha, focus;
      void main() {
        vec3 v = position;
        float t = phase + clock*.118;
        v.xy += .112 * vec2(sin(t), cos(.74*t));
        alpha = .18+.07*sin(phase*2.)+.09*cos(t*.63);
        float s = fract(phase * 9.81);
        focus = smoothstep(.55, .8, s);
        gl_PointSize = (3. + 8.*s + 28.*pow(s, 10.)) * density;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(v,1.);
      }
    `,
    fragmentShader: `
      varying float alpha, focus;
      void main() {
        vec2 r = 2.*gl_PointCoord - 1.;
        float d = dot(r,r);
        float rim = exp(-36.*(d-.45)*(d-.45));
        float light = mix(.7*exp(-28.*d) + .6*exp(-4.*d),
          .30*exp(-3.*d) + rim*(1.24-r.y-r.x) + exp(-7.*d), focus);
        gl_FragColor = vec4(1.,.72,.64, alpha * light);
        #include <colorspace_fragment>
      }
    `
  });
  const motes = new THREE.Points(g, m);
  const size = new THREE.Vector2();
  motes.onBeforeRender = renderer => {
    renderer.getDrawingBufferSize(size);
    m.uniforms.density.value = Math.min(2, Math.min(size.x, size.y)/700);
  };
  scene.add(motes);
  return m.uniforms.clock;
}

export function makeMicro(scene) {
  const fork = membrane(true), rod = membrane(false);
  const coral = skin(0xff766b, 0x981b4a, .99);
  const blue = skin(0xa3baff, 0x49358c, .83);
  const soft = skin(0xffaea3, 0x8b2e6a, .52);
  const clock = suspension(scene);
  const cells = [
    [fork, coral, .03, -.01, .32, .96, -.73],
    [rod, blue, -.69, .56, -.23, .42, .46],
    [rod, blue, .72, -.58, -.37, .31, -1.02],
    [fork, soft, -.94, -.73, -.78, .36, 2.1],
    [rod, soft, .97, .97, -.82, .48, 1.27],
    [rod, soft, -1.51, .04, -.98, .56, -.71],
    [fork, blue, 1.66, .31, -.92, .52, 1.4]
  ].map(([geometry, mat, x, y, z, scale, tilt], i) => {
    const cell = new THREE.Mesh(geometry, mat);
    cell.scale.setScalar(scale);
    scene.add(cell);
    return t => {
      const p = t * (.112 + i*.011) + i * 7.47;
      cell.position.set(x + .046*Math.sin(p), y + .06*Math.cos(p*.76), z);
      cell.rotation.set(.25*Math.cos(p*.83), .45*Math.sin(p*.67), tilt + .12*Math.sin(p*.9), 'ZXY');
    };
  });
  return seconds => {
    clock.value = seconds;
    for (const move of cells) move(seconds);
  };
}
