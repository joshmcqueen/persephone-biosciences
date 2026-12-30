import * as THREE from 'three';
import {makeMicro} from './micro.js';
import {makePacket,stillTime} from './packet.js';

const tau = Math.PI * 2;
const {sin, cos, pow, sqrt} = Math;
const clamp = value => Math.min(1, Math.max(0, value));
const smooth = value => { const t = clamp(value); return t*t*(3-2*t); };
const seeded = x => () => ((x = (Math.imul(x,1664525) + 1013904223) >>> 0) / 4294967296);
const vec = (x,y,z) => new THREE.Vector3(x,y,z);

function attribute(data, size = 3) {
  return new THREE.Float32BufferAttribute(data, size);
}

// Each ray has a distinct twist, fluting, serrated edge, and pair of resting
// poses. Batch them into one mesh to keep animation off the main thread.
function rays() {
  const rng = seeded(56827);
  const g = new THREE.BufferGeometry();
  const expanded = [], folded = [], index = [], uv = [], seed = [];
  const cols = 32, rows = 21;
  const whorls = [
    // Count, length, half-width, starting radius, height.
    [15,.82,.202,.125,-.09],
    [14,.761,.203,.117,-.04],
    [13,.70,.184,.108,.021],
    [10,.595,.187,.102,.10],
    [ 9,.436,.16,.096,.16],
  ];
  for (const [ring, [count,length,width,start,base]] of whorls.entries()) {
    const level = ring / (whorls.length - 1);
    for(let i=0;i<count;i++) {
      const rand = rng(), a = tau * ((i+rng()*.16)/count + ring * .353);
      const lengthScale = length * (.90 + .18*rand);
      const widthScale = width * (.96 + .18*rng());
      const arc = (.5-rng())*.2;
      const roll = (.18+.28*rng());
      const bend = .11*(rng()-.5);
      const delay = .16*level + .14*rng();
      const phase = rng()*tau;
      for(let j=0;j<=rows;j++) {
        const t = j / rows;
        const spread = .02 + .98 * pow(sin((.01 + t*.853)*Math.PI), .68) * (.72+.57*t);
        for(let k=0;k<=cols;k++) {
          const u = k*2/cols - 1;
          const edge = pow(Math.abs(u), 3.5);
          const crest = .6*sin(u*10+phase) + .35*cos(u*20+phase*.6);
          const tip = (.019*crest - .166*edge - .009*sin(15*u+phase)**6) * pow(t,4);
          const l = (t+tip) * lengthScale;
          const axis = a + arc*t + (.045+.06*level)*t*t;
          const undulation = .96+.032*sin(t*16+phase)+.02*sin(t*27+rand);
          const w = widthScale*spread*u*undulation;
          const fold = (u*u*.193 + u*roll + .058*sin(u*10+phase+t*.8) + .021*cos(u*21+t*2)) * widthScale*spread;
          const curl = (.065+.10*level)*t*t + .064*sin(t*6+phase)*t*t + bend*t*t*t
             + .007*crest*t**3 + .013*edge*sin(t*12+phase);
          const lift = fold+curl;
          const radius = start + l;
          const z = base + lift + .06*sin(t*3.5);
          expanded.push(radius*cos(axis)-w*sin(axis),radius*sin(axis)+w*cos(axis),z);
          // Resting silhouette cups upward around the pollen disk.
          const angle = .66 + level*.68;
          const closedRadius = start + l*cos(angle) + .113*sin(t*Math.PI) - .48*lift;
          const closedWidth = w*(1.04-.38*level);
          folded.push(closedRadius*cos(axis)-closedWidth*sin(axis),
                      closedRadius*sin(axis)+closedWidth*cos(axis),
                      base+l*sin(angle)+lift*.62+.012*sin(t*3.5));
          uv.push(u,t);
          seed.push(rand,level,delay);
          if (j>0 && k>0) {
            const n = seed.length/3-1, d=cols+1;
            index.push(n-d-1,n-1,n-d, n-1,n,n-d);
          }
        }
      }
    }
  }
  g.setIndex(index);
  g.setAttribute('position',attribute(expanded));
  g.computeVertexNormals();
  g.setAttribute('openPosition',g.attributes.position);
  g.setAttribute('openNormal',g.attributes.normal);
  g.deleteAttribute('normal');
  g.setAttribute('position',attribute(folded));
  g.computeVertexNormals();
  g.setAttribute('uv',attribute(uv,2));
  g.setAttribute('petal',attribute(seed));
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {bloom:{value:0}},
    vertexShader: `
      attribute vec3 openPosition, openNormal, petal;
      varying vec3 n, p, info;
      varying vec2 st;
      uniform float bloom;
      void main(){
        float t=smoothstep(petal.z,.69+petal.z,bloom);
        p=mix(position,openPosition,t);
        n=normalMatrix*mix(normal,openNormal,t);
        st=uv;
        info=petal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader: `
      varying vec3 n, p, info;
      varying vec2 st;
      float fleck(vec2 v){
        return fract(52.982*fract(dot(v,vec2(.06711,.00584))));
      }
      void main(){
        float s=info.x, layer=info.y;
        float u=st.x, t=st.y;
        float vein=st.x+.025*sin(t*5.+st.x*3.+s*8.)+.017*cos(9.*t+st.x);
        vein+=.007*sin(t*26.+u*6.+s)+.004*sin(17.*u+12.*t);
        float ribs=1.-pow(abs(sin(vein*14.+s)),.32);
        float strands=sin(vein*48.+s)+.66*sin(vein*107.-3.*t)+.4*sin(vein*196.+s);
        vec3 N=normalize(n);
        if(!gl_FrontFacing) N=-N;
        vec3 L=normalize(vec3(-.52,.73,.56));
        vec3 H=normalize(L+vec3(0.,0.,1.));
        float side=dot(N,L);
        float light=.33+.89*max(side,0.)+.43*max(-side,0.);
        float sheen=pow(max(dot(N,H),0.),14.);
        float edge=pow(1.-clamp(N.z,0.,1.),3.);
        float tip=pow(t,5.);
        float outer=smoothstep(.93,1.,abs(u));
        float ao=smoothstep(.23,.98,t)*.84+.16;
        ao*=.46+.54*smoothstep(.05,.45,length(p.xy));
        ao*=.52+.48*smoothstep(-.65,.52,dot(p,vec3(-.73,.72,.4)));
        float filaments=(.85+.22*s)+.061*strands-.39*ribs;
        vec3 dark=vec3(.008,.016,.14);
        vec3 blue=mix(vec3(.009,.112,1.01),vec3(.034,.082,1.09),s);
        vec3 lightBlue=mix(vec3(.14,.40,1.1),vec3(.26,.32,1.1),s);
        vec3 pigment=mix(dark,blue,smoothstep(.05,.78,t));
        pigment=mix(pigment,lightBlue,tip*.88+.09*outer);
        pigment*=vec3(1.,1.-layer*.17,1.-layer*.10);
        vec3 radiance=pigment*filaments*light*ao;
        radiance+=vec3(.31,.36,.66)*sheen*ao*filaments;
        radiance+=vec3(.21,.18,.35)*(edge*.52+.56*smoothstep(.97,1.,t))*t*filaments;
        radiance+=vec3(1.,.28,.16)*pow(max(dot(N, normalize(vec3(1.,.3,-.5))),0.),4.)*.36*t;
        float grain=fleck(gl_FragCoord.xy);
        radiance*=.94+.12*grain;
        gl_FragColor=vec4(radiance,1.);
        #include <colorspace_fragment>
      }
    `
  });
  const mesh = new THREE.Mesh(g,mat);
  mesh.frustumCulled = false;
  return mesh;
}

// The disk florets spiral out of the center, with separate dark anthers
// and pollen grains. A single mesh holds all the tapered, curved filaments.
function florets() {
  const rng=seeded(2251);
  const g=new THREE.BufferGeometry();
  const coords=[], colors=[], indices=[];
  const group = new THREE.Group();
  const count=121, sides=8, dustCount=count+13*26;
  const pollen=new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(1,0),
    new THREE.MeshStandardMaterial({roughness:.66}), dustCount
  );
  const point = new THREE.Object3D();
  const dust=seeded(718271);
  let grain=count;
  for(let i=0;i<count;i++){
    const outer = i>=108;
    const ratio=outer?1:sqrt((i+.3)/108), a=outer ? (i-108)/13*tau+.06*rng():i*2.399963+ .03*rng();
    const radius=.152*ratio, height=outer ? .23+.12*rng():.112+(.039 + .041*ratio)*rng();
    const r= outer ? .012+.005*rng():.008+.0035*rng();
    const center=.19+.056*sqrt(1-ratio*ratio);
    const tint = rng();
    const angle = a+ .40*rng();
    const offset=vec(.003*rng(),.003*rng(),0);
    const segments=outer?[
      [0,1.25,'#1e1456'], [.3,.92,'#100936'], [.64,.93,'#1f1655'],
      [.85,.85,'#261933'], [.88,1.44,'#8c68b6'], [.96,1.39,'#a584d3'], [1,.66,'#ecd3ff']
    ]:[
      [0, 1.1, '#080c41'], [.45,.78,'#17164a'], [.63,.44,'#6264bd'],
      [.67,1.43,'#2e2276'], [.9,1.10,'#3b3198'], [.95,.84,tint>.5?'#9995fd':'#706afb'], [1,.31,'#cbcfff']
    ];
    for(let j=0;j<segments.length;j++){
      const [t,w,hue] = segments[j];
      const bend=outer ? (.15 + .084*tint)*t*ratio+.058*sin(t*3):.053*t*t*ratio;
      const x=radius*cos(a)+bend*cos(angle)+offset.x*t;
      const y=radius*sin(a)+bend*sin(angle)+offset.y*t;
      const z=center+t*height;
      const color = new THREE.Color(hue).multiplyScalar(.50+.9*tint);
      for(let k=0;k<sides;k++){
        const theta=tau*k/sides;
        const n=coords.length/3, next=k===sides-1?n+1-sides:n+1;
        coords.push(x+r*w*cos(theta),y+r*w*sin(theta),z);
        colors.push(color.r,color.g,color.b);
        if(j) indices.push(n-sides,next-sides,n, n,next-sides,next);
      }
      if(j===segments.length-1){
        point.position.set(x,y,z);
        point.scale.setScalar(outer ? .007+.006*rng():.002+.003*rng());
        point.scale.z*=1.37;
        point.updateMatrix();
        pollen.setMatrixAt(i,point.matrix);
        pollen.setColorAt(i,new THREE.Color(rng()<.17?'#ffdfbc':'#acccff'));
        if(outer) {
          for(let n=0;n<26;n++) {
            const azimuth=tau*dust();
            const d=r*(.82+dust()*.67);
            point.position.set(x+d*cos(azimuth),y+d*sin(azimuth),z-.032*dust()+.004);
            point.scale.setScalar(.002+.0035*dust());
            point.updateMatrix();
            pollen.setMatrixAt(grain,point.matrix);
            pollen.setColorAt(grain++,new THREE.Color(dust()<.1?'#ffe9c7':'#e5beff'));
          }
        }
      }
    }
  }
  g.setIndex(indices);
  g.setAttribute('position',attribute(coords));
  g.setAttribute('color',attribute(colors));
  g.computeVertexNormals();
  const disk=new THREE.Mesh(new THREE.SphereGeometry(.152,32,15),
    new THREE.MeshStandardMaterial({color:'#10113f',roughness:.88}));
  disk.position.z=.185;
  disk.scale.z=.58;
  group.add(disk,pollen,new THREE.Mesh(g,new THREE.MeshStandardMaterial({
    vertexColors:true,roughness:.43,side:THREE.DoubleSide
  })));
  return group;
}

function makeFlower(scene) {
  const plant=new THREE.Group();
  const petals=rays(), center=florets();
  plant.add(petals,center);
  const key=new THREE.DirectionalLight(0xfff5fc,2.65);
  key.position.set(-4,5,4);
  const rim=new THREE.DirectionalLight(0xffc6ad,2.5);
  rim.position.set(3,1,-1);
  scene.add(plant,key,rim,new THREE.HemisphereLight(0xbcd4ff,0x403e99,1.15));
  return (time,elapsed) => {
    const p=elapsed<0?0:clamp(elapsed/1.62);
    const amount=smooth(p);
    petals.material.uniforms.bloom.value=p;
    const spread=.33+.67*smooth((p-.27)/.63);
    center.scale.set(spread,spread,.83+.17*amount);
    plant.rotation.set(-.83+.58*amount+.019*sin(time*.61),
                       -.22+.13*amount+.025*cos(time*.48),
                       -.34+.49*amount+.018*sin(time*.55));
    plant.scale.setScalar(1.15-.18*amount);
    plant.position.x=.135*(1-amount);
    plant.position.y=-.333*(1-amount)-.008+.008*sin(time*.65);
  };
}

const empty = { setPaused(){}, trigger(){}, dispose(){} };

/** Mount into a sized, decorative layer. Time is suspended off-tab. */
export function mountWorld(el,kind,paused=false) {
  if (!el || !['flower','micro','powder'].includes(kind)) return empty;
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
  const scene=new THREE.Scene();
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,20);
  camera.position.z=6;
  let renderer, resizeObserver, frame, paint, inView=true, observer;
  let w=0,h=0,disposed=false,clock=0,stamp=0;
  let opened=kind==='powder' ? (paused ? -stillTime : 0) : null;
  function dispose(){
    if(disposed)return;
    disposed=true;
    cancelAnimationFrame(frame);
    resizeObserver?.disconnect();
    observer?.disconnect();
    document.removeEventListener('visibilitychange',visibility);
    window.removeEventListener('resize',resize);
    canvas.removeEventListener('webglcontextlost',dispose);
    const resources=new Set();
    scene.traverse(obj=>{
      if(obj.isInstancedMesh) resources.add(obj);
      if(obj.geometry) resources.add(obj.geometry);
      if(obj.material?.map) resources.add(obj.material.map);
      if(obj.material) resources.add(obj.material);
    });
    for(const resource of resources)resource.dispose();
    scene.clear();
    canvas.remove();
    el.classList.remove('ready');
    renderer?.dispose();
    renderer?.forceContextLoss();
  }
  function draw(now){
    if(disposed || !w || !h || !inView || document.hidden) return;
    if(!paused && stamp) clock+=Math.max(0,(now-stamp)/1000);
    stamp=now;
    const elapsed=opened===null?-1:clock-opened;
    paint(clock,elapsed,canvas.width);
    renderer.render(scene,camera);
    el.classList.add('ready');
    if(!paused)frame=requestAnimationFrame(tick);
  }
  function tick(now){
    if(disposed)return;
    const inMotion=opened!==null && clock-opened<(kind==='powder'?5.4:2.65);
    if(stamp && !paused && now-stamp<(inMotion?13:32)){
      frame=requestAnimationFrame(tick);
      return;
    }
    try { draw(now); } catch { dispose(); }
  }
  function redraw(){
    cancelAnimationFrame(frame);
    stamp=0;
    tick(performance.now());
  }
  function resize(){
    if(disposed || (w===el.clientWidth && h===el.clientHeight))return;
    w=el.clientWidth; h=el.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(window.devicePixelRatio||1,1.8,1250/Math.max(w,h));
    camera.left=-Math.max(1,w/h);
    camera.right=-camera.left;
    camera.top=Math.max(1,h/w);
    camera.bottom=-camera.top;
    camera.updateProjectionMatrix();
    renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
    redraw();
  }
  function visibility(){
    if(document.hidden)cancelAnimationFrame(frame);
    else redraw();
  }
  try {
    const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
    if(!context)return empty;
    renderer=new THREE.WebGLRenderer({canvas,context,alpha:true,antialias:true});
    renderer.setClearColor(0x0,0);
    canvas.addEventListener('webglcontextlost',dispose);
    paint=kind==='flower'?makeFlower(scene):kind==='micro'?makeMicro(scene):makePacket(scene,el);
    el.appendChild(canvas);
    document.addEventListener('visibilitychange',visibility);
    if(typeof IntersectionObserver!=='undefined'){
      observer = new IntersectionObserver(([entry])=>{
        if(!entry||inView===entry.isIntersecting)return;
        inView=entry.isIntersecting;
        redraw();
      });
      observer.observe(el);
    }
    if(typeof ResizeObserver!=='undefined'){
      resizeObserver=new ResizeObserver(resize);
      resizeObserver.observe(el);
    }else window.addEventListener('resize',resize);
    resize();
  } catch {
    dispose();
    return empty;
  }
  return {
    dispose,
    trigger(value){
      if(disposed)return;
      opened=clock-(value==='blend' ? stillTime : 0);
      redraw();
    },
    setPaused(value){
      if(disposed||paused===!!value)return;
      paused=!!value;
      redraw();
    }
  };
}
