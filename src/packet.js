import * as THREE from 'three'
import {membrane} from './micro.js'
import {makeSachet} from './sachet.js'

const {sin,cos,PI} = Math
const smooth = (a,b,t) => THREE.MathUtils.smoothstep(t,a,b)
const mix = THREE.MathUtils.lerp
const vec = (x,y,z) => new THREE.Vector3(x,y,z)
const field = (data,n=3) => new THREE.Float32BufferAttribute(data,n)
const seed = x => () => ((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296)
const radius = .804
const tearTime = .94
export const stillTime = 6.15

// Shaders in this scene use display-space colors, like the packet artwork.
// Rear and front surfaces are drawn separately, enclosing real 3D geometry.
const surface = `
  varying vec3 p,n;
  void main(){
    p=position;
    n=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`
const noise = `
  float hash(vec3 p) {
    p=fract(p*.1031);
    p+=dot(p,p.zyx+31.32);
    return fract((p.x+p.y)*p.z);
  }
  float noise(vec3 p) {
    vec3 i=floor(p), f=fract(p), e=vec3(1.,0.,0.);
    f=f*f*(3.-2.*f);
    return mix(mix(mix(hash(i),hash(i+e.xyy),f.x),
                   mix(hash(i+e.yxy),hash(i+e.xxy),f.x),f.y),
               mix(mix(hash(i+e.yyx),hash(i+e.xyx),f.x),
                   mix(hash(i+e.yxx),hash(i+e.xxx),f.x),f.y),f.z);
  }
  float sq(float a){return a*a;}
`
function lens(group, clock){
  const geometry=new THREE.SphereGeometry(radius,112,72)
  const back=new THREE.Mesh(geometry,new THREE.ShaderMaterial({
    uniforms:{time:clock},side:THREE.BackSide,vertexShader:surface,
    fragmentShader:`
      varying vec3 p,n;
      uniform float time;
      ${noise}
      void main(){
        vec3 N=normalize(n);
        float side=dot(N.xy,vec2(.86,-.5));
        float f=noise(3.*N+vec3(0.,0.,.062*time));
        float trail=noise(vec3(N.xy*vec2(6.,4.),f+.05*time)+2.*f);
        float d=length(N.xy);
        vec3 c=mix(vec3(.105,.035,.225),vec3(.29,.075,.23),.5+.5*side);
        c+=vec3(.08,.14,.37)*(.27+.95*f)*smoothstep(-.12,.95,-side);
        c+=vec3(.18,.04,.22)*(.28+.72*trail)*f;
        c+=vec3(.44,.09,.14)*pow(max(side,0.),2.)*(.4+.63*trail);
        c+=vec3(.08,.09,.16)*smoothstep(.6,1.,d);
        c+=.025*(hash(floor(p*900.))-.5);
        gl_FragColor=vec4(c,1.);
      }`
  }))
  const front=new THREE.Mesh(geometry,new THREE.ShaderMaterial({
    uniforms:{time:clock},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:surface,fragmentShader:`
      uniform float time;
      varying vec3 p,n;
      ${noise}
      // Thin caustics along the meniscus and broad studio reflections.
      float band(float d,float mid,float width){return exp(-sq((d-mid)/width));}
      void main(){
        vec3 N=normalize(n);
        float a=atan(N.y,N.x)+.047*sin(.54*time);
        float r=length(N.xy), fres=1.-max(N.z,0.);
        float cold=.5+.5*cos(a-2.2);
        vec3 blue=vec3(.43,.75,1.), peach=vec3(1.,.46,.33);
        vec3 hue=mix(peach,blue,cold);
        float arc=.56+.23*cos(a*4.+1.)+.19*sin(a*7.+.18*time);
        float line=.933+.018*sin(3.*a+.26*time)+.013*cos(5.*a);
        vec3 c=hue*(.59*pow(fres,3.)+.21*pow(fres,1.2));
        c+=hue*(.37*band(r,.988,.004)+.135*band(r,.957,.02))*arc;
        c+=mix(hue,vec3(1.),.45)*band(r,line,.005+.009*arc)*arc*arc*.7;
        c+=hue*band(r,line-.038,.065)*(.21+.22*arc)*arc;
        c+=vec3(.38,.38,.6)*band(r,.8,.18)*max(0.,cos(a-1.75))*.19;
        c+=vec3(.7,.86,1.)*band(a,2.26,.39)*band(r,.871,.048)*.33;
        c+=vec3(.89,.93,1.)*band(a,2.29,.18)*band(r,.876,.014)*.88;
        c+=vec3(.92,.94,1.)*band(a,2.59,.056)*band(r,.89,.017)*.68;
        c+=vec3(1.,.63,.38)*band(a,-.84,.24)*band(r,.906,.035)*.69;
        c+=vec3(1.,.93,.71)*band(a,-.87,.13)*band(r,.91,.008)*.82;
        gl_FragColor=vec4(c,1.);
      }`
  }))
  front.renderOrder=6
  group.add(back,front)
}

// Two forked silhouettes and two rods stand for the four strains. The
// illumination travels away from the point where a chain comes apart.
function cells(group){
  const fork=membrane(true), rod=membrane(false)
  return [
    [fork,-.295, .27, .15, .503,-.64,0.07],
    [rod,  .349, .296,-.13,.405, .71,0.72],
    [fork, .131,-.222, .08,.406,2.36,0.46],
    [rod, -.318,-.373,-.03,.342,1.03,0.16]
  ].map(([geometry,x,y,z,size,tilt,hue],i)=>{
    const uniforms={tint:{value:hue},hit:{value:vec(0,0,0)},wave:{value:3}}
    const mesh=new THREE.Mesh(geometry,new THREE.ShaderMaterial({
      uniforms,vertexShader:surface,fragmentShader:`
        uniform float tint,wave;
        uniform vec3 hit;
        varying vec3 p,n;
        ${noise}
        void main(){
          vec3 N=normalize(n);
          float mottle=noise(p*10.);
          float grain=noise(p*151.);
          float bumps=noise(p*47.+mottle*1.75);
          float dots=smoothstep(.65,.92,bumps*.67+grain*.33);
          float detail=bumps*.62+grain*.38;
          vec3 key=normalize(vec3(-.57,.75,.43));
          float v=clamp(dot(N,key)*.53+.5+.23*(detail-.5),0.,1.);
          float rim=pow(1.-clamp(N.z,0.,1.),1.14);
          float light=pow(max(0.,dot(N,normalize(key+vec3(0.,0.,.33)))),9.);
          float side=pow(max(0.,dot(N,normalize(vec3(.75,-.65,-.06)))),2.);
          vec3 base=mix(vec3(.046,.033,.33),vec3(.25,.035,.36),tint);
          vec3 mid=mix(vec3(.155,.43,1.),vec3(.71,.32,.98),tint);
          vec3 high=mix(vec3(.41,.99,1.),vec3(.83,.79,1.),tint);
          vec3 c=mix(base,mid,v*.83+.24*mottle);
          c=mix(c,high,v*v*.75);
          c+=vec3(.35,.14,.29)*side;
          c*=.56+.56*detail+.135*mottle;
          c+=vec3(.42,.54,.64)*light*(.21+.63*grain);
          c+=mix(vec3(.97,.42,.65),high,v)*rim*(.37+.54*detail);
          c+=mix(high,vec3(1.),.65)*(.40*dots+.12*smoothstep(.7,.92,grain));
          float d=length(p-hit);
          float spread=exp(-sq((d-.98*wave)/.208))*exp(-1.15*wave);
          float response=smoothstep(0.,.11,wave)*(.94*spread+.52*exp(-d*2.5-wave*2.));
          c=mix(c,vec3(1.,.67,.19)*(.66+.54*detail+.22*v),min(.85,response));
          c+=vec3(.29,.13,.05)*response;
          gl_FragColor=vec4(c,1.);
        }`
    }))
    // Fine grains on the skin catch the light at the silhouette as it rolls.
    const rind=new THREE.BufferGeometry()
    rind.setAttribute('position',geometry.attributes.position)
    rind.setAttribute('normal',geometry.attributes.normal)
    const dust=new THREE.Points(rind,new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,
      uniforms:{scale:{value:1}},
      vertexShader:`
        uniform float scale;
        varying float lit;
        void main(){
          vec3 N=normalize(normalMatrix*normal);
          float s=fract(5831.93*position.x+317.2*position.z);
          lit=smoothstep(-.16,.45,N.z)*s*max(.0,.36-.31*N.x+.38*N.y);
          gl_PointSize=max(1.,(.9+2.2*s)*scale);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*(.002+.004*s),1.);
        }`,
      fragmentShader:`
        varying float lit;
        void main(){
          vec2 d=2.*gl_PointCoord-1.;
          gl_FragColor=vec4(.83,.98,1.,lit*.68*(1.-smoothstep(.23,1.,dot(d,d))));
        }`
    }))
    mesh.add(dust)
    group.add(mesh)
    return {mesh,uniforms,move(t,zoom){
      const a=t*(.37+i*.035)+i*5.1
      mesh.position.set(x+.018*sin(a),y+.016*cos(a*.85),z+.03*cos(a))
      mesh.rotation.set(.13*sin(a+.42),.36*cos(a*.74),tilt+.081*sin(a*.8),'ZXY')
      mesh.scale.setScalar(size)
      mesh.updateMatrix()
      dust.material.uniforms.scale.value=zoom
    }}
  })
}

// Connected beads are a visual shorthand for complex sugars, not
// structural formulas. They share a pool and approach different cells.
function sugars(group, bacteria){
  const beads=new THREE.InstancedMesh(new THREE.SphereGeometry(1,20,14),new THREE.ShaderMaterial({
    vertexShader:`
      varying vec3 N;
      void main(){
        N=normalMatrix*mat3(instanceMatrix)*normal;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 N;
      void main(){
        vec3 n=normalize(N);
        float l=dot(n,normalize(vec3(-.4,.72,.56)));
        float f=1.-max(n.z,0.);
        vec3 c=mix(vec3(.87,.18,.014),vec3(1.,.76,.22),.49+.51*l);
        c+=vec3(.46,.5,.3)*pow(f,1.6);
        c+=vec3(.02,.34,.23)*pow(max(dot(n,normalize(vec3(.37,-.68,.6))),0.),5.);
        c+=vec3(.43,.6,.86)*pow(max(dot(n,normalize(vec3(-.32,.52,.69))),0.),19.);
        c+=vec3(.45,.3,.16)*pow(max(n.z,0.),6.);
        gl_FragColor=vec4(c,1.);
      }`
  }),64)
  beads.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  beads.frustumCulled=false
  group.add(beads)
  const coords=new THREE.BufferGeometry()
  const halo=new THREE.Points(coords,new THREE.ShaderMaterial({
    uniforms:{scale:{value:1}},depthWrite:false,transparent:true,blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute float size;
      uniform float scale;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=scale*size;
      }`,
    fragmentShader:`
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(1.,.42,.12,.38*exp(-5.1*dot(d,d)));
      }`
  }))
  coords.setAttribute('position',field(new Float32Array(32*3)))
  coords.setAttribute('size',field(new Float32Array(32),1))
  halo.frustumCulled=false
  group.add(halo)
  const position=vec(),prev=vec(),axis=vec(0,1,0),delta=vec()
  const node=new THREE.Object3D()
  let count,lights
  function chain(origin,angle,roll,scale,parts,split=0){
    const gap=.076*scale*(1+.8*split)
    for(let j=0;j<parts;j++){
      const u=(j-(parts-1)/2)*gap
      const v=((j%2)-.5)*gap*(.69+.43*split)
      position.set(u*cos(angle)-v*sin(angle)*cos(roll),u*sin(angle)+v*cos(angle)*cos(roll),v*sin(roll))
      position.add(origin)
      const size=(j%2 ? .034 : .038)*scale*(1-.88*smooth(.12+.08*j,.55+.145*j,split))
      node.position.copy(position)
      node.scale.setScalar(size)
      node.updateMatrix()
      beads.setMatrixAt(count++,node.matrix)
      coords.attributes.position.setXYZ(lights,position.x,position.y,position.z)
      coords.attributes.size.setX(lights++,size)
      if(j && split<.24){
        delta.subVectors(position,prev)
        node.position.lerp(prev,.5)
        node.scale.set(size*.33,delta.length()*.58,size*.33)
        node.quaternion.setFromUnitVectors(axis,delta.normalize())
        node.updateMatrix()
        beads.setMatrixAt(count++,node.matrix)
      }
      prev.copy(position)
    }
  }
  // The first cluster remains under the prebiotic pointer. Other chains
  // approach in staggered waves. The contact point is in cell-local space.
  const free=[
    [.397,-.301,.21,.96,.49,4],
    [-.583,.206,-.08,.72,1.19,3],
    [.02,.582,-.11,.71,-.36,4],
    [-.085,-.576,.01,.51,.16,3]
  ]
  const paths=[
    [[.091,.128,.35],[.135,-.22,.10],.31],
    [[.564,-.067,.12],[-.114,-.25,.06],-.46],
    [[-.162,.047,.17],[.105,.13,.06],.17],
    [[-.162,-.058,.12],[.126,.19,.09],.73]
  ].map(([start,end,angle],i)=>({start:vec(...start),hit:vec(...end),angle,offset:[0,3,1.5,4.5][i]}))
  const center=vec(),target=vec()
  return (t,scale)=>{
    count=lights=0
    free.forEach(([x,y,z,size,angle,num],i)=>{
      const s=t*.49+2*i
      center.set(x+.012*sin(s),y+.013*cos(.9*s),z+.018*sin(.67*s))
      chain(center,angle+.19*cos(s),.44*sin(s),size,num)
    })
    paths.forEach(({start,hit,angle,offset},i)=>{
      const cycle=(t+offset)%6
      const {mesh,uniforms}=bacteria[i]
      target.copy(hit).applyMatrix4(mesh.matrix)
      const u=smooth(1.15,4.05,cycle)
      const arc=sin(PI*u)
      center.lerpVectors(start,target,u)
      center.x+=.068*arc*sin(i*1.7+.9)
      center.y+=.067*arc*cos(i*1.7+.9)
      center.z+=.075*arc
      const size=(.76+.08*(i%2))*smooth(.12,.78,cycle)*(1-smooth(3.5,4.05,cycle))
      if(size>.005)chain(center,angle+sin(i+cycle*.8)*.8,.53*cos(cycle),size,3+i%2,smooth(2.76,4.09,cycle))
      uniforms.hit.value.copy(hit)
      uniforms.wave.value=cycle<3.41?3:cycle-3.41
    })
    beads.count=count
    beads.instanceMatrix.needsUpdate=true
    halo.material.uniforms.scale.value=scale*3.8
    coords.setDrawRange(0,lights)
    coords.attributes.position.needsUpdate=true
    coords.attributes.size.needsUpdate=true
  }
}

// Vary the focal depth of suspended grains. Larger particles use an
// illuminated air/liquid boundary, the distant ones become soft bokeh.
function suspension(group,outer){
  const random=seed(outer?37:15276)
  const g=new THREE.BufferGeometry(), points=[],props=[]
  for(let i=0;i<(outer?190:990);i++){
    const a=random()*PI*2, z=(random()-.5)*1.28
    const r=outer ? .94*Math.sqrt(random()):Math.sqrt(.58-z*z)*Math.sqrt(random())
    const size=random()
    points.push(r*cos(a),r*sin(a),outer?z-1:z)
    props.push(random()*6.28, size, random())
  }
  g.setAttribute('position',field(points))
  g.setAttribute('props',field(props))
  const uniforms={clock:{value:0},scale:{value:0},outer:{value:+outer}}
  const mesh=new THREE.Points(g,new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute vec3 props;
      uniform float clock,scale,outer;
      varying float alpha,focus;
      varying vec3 tint;
      void main(){
        vec3 p=position;
        float a=props.x;
        float t=clock*(.15+.14*props.z)+a;
        p.xy+=vec2(.037*sin(t),.033*cos(t*.81));
        focus=smoothstep(.959,.997,props.y);
        float base=1.2+3.8*props.z+pow(props.y,14.)*19.+focus*props.z*19.;
        gl_PointSize=max(1.,base*scale*(1.+outer*.51));
        alpha=(.25+.28*props.z+.14*cos(t*2.))*(1.-.37*outer);
        alpha*=1.-smoothstep(.81,.98,length(p.xy));
        tint=mix(vec3(.54,.72,1.),vec3(1.,.58,.36),smoothstep(-.3,.3,p.x)+.14*sin(a));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 tint;
      varying float alpha,focus;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float d=length(p);
        float ring=exp(-210.*(d-.71)*(d-.71));
        float shine=exp(-40.*pow(length(p+vec2(.34,.46)),2.));
        float c=mix(.97*exp(-5.8*d*d),.17*exp(-2.2*d*d)+ring*(.58-.21*p.y)+shine*1.9,focus);
        gl_FragColor=vec4(tint,alpha*c);
      }`
  }))
  group.add(mesh)
  return (t,scale)=>{
    uniforms.clock.value=t
    uniforms.scale.value=scale
  }
}

// Gravity accelerates the powder out of the foil mouth. As the view
// magnifies, the grains spread through the drop and drift out of focus.
function pour(scene){
  const random=seed(37013)
  const g=new THREE.BufferGeometry(),points=[],params=[]
  for(let i=0;i<9200;i++){
    const a=random()*PI*2,r=.64*Math.sqrt(random())
    points.push(r*cos(a),r*sin(a),random()*.69)
    params.push(random(),random()-.5,random())
  }
  g.setAttribute('position',field(points))
  g.setAttribute('params',field(params))
  const uniforms={t:{value:0},scale:{value:1},zoom:{value:0},center:{value:vec()}}
  const mesh=new THREE.Points(g,new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec3 params;
      uniform float t,scale,zoom;
      uniform vec3 center;
      varying float opacity,hue;
      void main(){
        float age=t-1.94-params.x*1.36;
        float a=max(0.,age);
        float fall=min(.50,a);
        float scatter=smoothstep(.415,.71,a);
        float width=.076+.27*fall*fall;
        float u=params.y*width;
        float ripple=.009*sin(params.x*19.);
        vec3 p=vec3(-.18-.62*u-.24*fall-.07*fall*fall+ripple,
                    .34+.8*u-.18*fall-2.48*fall*fall,
                    .22+.028*position.z+.19*fall*position.z);
        vec3 end=position;
        end.xy+=.065*vec2(sin(a*3.+position.x),cos(a*3.+position.x));
        end=end*mix(.33,1.,zoom)+center;
        p=mix(p,end,scatter);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,scale*(1.1+2.8*params.z)*(1.+4.*zoom*params.y*params.y));
        hue=params.z;
        opacity=smoothstep(0.,.024,age)*(.33+.65*params.z);
        opacity*=1.-smoothstep(.48,.89+params.z*.38,a);
      }`,
    fragmentShader:`
      varying float opacity,hue;
      void main(){
        vec2 q=2.*gl_PointCoord-1.;
        gl_FragColor=vec4(1.,.78+.22*hue,.61+.36*hue,opacity*(1.-smoothstep(.1,1.,dot(q,q))));
      }`
  }))
  mesh.frustumCulled=false
  mesh.renderOrder=4
  scene.add(mesh)
  return (t,zoom,center,scale)=>{
    mesh.visible=t>1.94&&t<4.58
    uniforms.t.value=t
    uniforms.zoom.value=zoom
    uniforms.center.value.copy(center)
    uniforms.scale.value=scale
  }
}

export function makePacket(scene,el){
  const frame=el.parentElement
  const {body,strip}=makeSachet(frame.querySelector('.packet-brand'))
  const key=new THREE.DirectionalLight(0xfffaff,2.15),rim=new THREE.DirectionalLight(0xffd8b6,2.1)
  key.position.set(-3,5,4)
  rim.position.set(4,2,-2)
  scene.add(body,strip,key,rim,new THREE.HemisphereLight(0xffffff,0xffd6eb,1.35))

  const clock={value:0},drop=new THREE.Group(),inside=new THREE.Group()
  scene.add(drop)
  drop.add(inside)
  lens(drop,clock)
  const bacteria=cells(inside)
  const flow=sugars(inside,bacteria)
  const mist=suspension(inside,false),air=suspension(scene,true),powder=pour(scene)
  let u=0,v=0,last=0
  frame.onpointermove=e=>{
    if(e.pointerType!=='mouse')return
    const rect=frame.getBoundingClientRect()
    u=(e.clientX-rect.left)/rect.width-.5
    v=(e.clientY-rect.top)/rect.height-.5
  }
  frame.onpointerleave=()=>{u=v=0}
  return (time,elapsed,pixels)=>{
    const t=Math.max(0,elapsed),dt=Math.max(0,t-last)
    if(last<tearTime&&t>=tearTime&&t<1.425)el.dispatchEvent(new Event('tear'))
    last=t
    const tip=smooth(1.09,2.04,t),exit=smooth(3.33,4.42,t)
    const rip=Math.max(0,t-tearTime)
    const lift=.045*sin(t*2.54)*(1-tip)
    body.visible=t<4.38
    strip.visible=t<1.91
    body.scale.setScalar(.968-.328*smooth(1.07,1.79,t))
    body.rotation.set(-.08+.66*tip,-.16+.06*sin(t*3.8),.26+1.94*tip+lift+.23*exit,'ZXY')
    body.position.set(-.18+.63*exit-.12*sin(PI*tip),.64+lift-.30*tip+exit*.97,.22)
    strip.scale.setScalar(.968*(1-smooth(.32,.68,rip)))
    strip.position.set(-.18-rip*.99,.64+lift+1.25*rip-2.86*rip*rip,.22+.45*rip)
    strip.rotation.set(-.08+3.7*rip,body.rotation.y,.26+lift+5.3*rip,'ZXY')

    const zoom=smooth(3.26,4.9,t)
    const swell=smooth(1.7,2.65,t)
    const expansion=.297*swell+.703*zoom
    drop.visible=expansion>.001
    drop.position.set(-.307*(1-zoom),-.407*(1-zoom),0)
    drop.scale.setScalar(expansion)
    air(t,pixels/790)
    powder(t,zoom,drop.position,pixels/760)
    clock.value=t
    if(drop.visible){
      const follow=1-Math.exp(-dt*4)
      inside.rotation.y=mix(inside.rotation.y,.16*u,follow)
      inside.rotation.x=mix(inside.rotation.x,.16*v,follow)
      const s=t-1.66
      for(const cell of bacteria)cell.move(s,expansion*pixels/760)
      flow(s,expansion*pixels)
      mist(t,expansion*pixels/750)
    }
    if(t<5.6||t-dt<5.6)frame.style.setProperty('--legend',smooth(4.65,5.38,t))
  }
}
