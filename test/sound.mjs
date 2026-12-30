import assert from 'node:assert/strict'
import {readFile, readdir} from 'node:fs/promises'

const doc=globalThis.document=new EventTarget()
doc.baseURI=new URL('../public/',import.meta.url).href
doc.hidden=false
const requests=[], contexts=[], played=[], states=[]
const files=['bloom','dish','focus','packet','paper'].map(s=>s+'.wav')
assert.deepEqual(await readdir(new URL('sound/',doc.baseURI)).then(names=>names.sort()),files)
let failed=[],errors=0
globalThis.fetch=async url=>{
  const file=url.pathname.split('/').pop()
  requests.push(file)
  return {ok:!failed.includes(file),arrayBuffer:()=>readFile(url)}
}
globalThis.window={AudioContext: class {
  state='suspended'
  currentTime=0
  constructor(){contexts.push(this)}
  async resume(){this.state='running'}
  async suspend(){this.state='suspended'}
  createGain(){return {gain:{value:0,setValueAtTime(){},linearRampToValueAtTime(){}},connect(){},disconnect(){}}}
  async decodeAudioData(a){
    assert.equal(a.toString('ascii',0,4),'RIFF')
    return {duration:a.readUInt32LE(40)/a.readUInt32LE(28)}
  }
  createBufferSource(){return {
    connect(gain){this.gain=gain;return gain},playbackRate:{value:0},
    start(when){this.when=when;played.push(this)},stop(){this.stopped=true;this.onended?.()}
  }}
}}
doc.addEventListener('soundstate',e=>states.push(e.detail))
doc.addEventListener('soundunavailable',()=>errors++)
const {toggleSound,cue,stopCue}=await import('../src/sound.js')
cue('bloom')
assert.equal(requests.length,0)
assert.equal(contexts.length,0)
assert.equal(await toggleSound(),true)
assert.deepEqual([...requests].sort(),files)
assert.equal(contexts.length,1)
assert.equal(played.length,0)
const ctx=contexts[0]
for(const kind of ['select','next','back','open'])cue(kind)
assert.equal(played.length,0)
for(const kind of ['bloom','magnify','packet','dish','sample','receipt','calendar','dollar','petals']){
  ctx.currentTime+=2
  const count=played.length
  cue(kind)
  assert.equal(played.length,count+1,kind)
  const source=played.at(-1)
  assert(!source.loop)
  assert(source.buffer.duration/source.playbackRate.value<1)
  assert(source.gain.gain.value<=1)
  assert.equal(source.when,ctx.currentTime+({bloom:.14,calendar:.06,dollar:.1}[kind]||0))
  cue('receipt')
  source.onended()
  ctx.currentTime+=.35
  cue('magnify')
  assert.equal(played.length,count+1)
}
ctx.currentTime+=2
cue('dollar')
stopCue()
assert(played.at(-1).stopped)
ctx.currentTime+=2
cue('packet')
doc.hidden=true
doc.dispatchEvent(new Event('visibilitychange'))
assert(played.at(-1).stopped)
assert.equal(ctx.state,'suspended')
cue('packet')
doc.hidden=false
doc.dispatchEvent(new Event('visibilitychange'))
await new Promise(resolve=>setImmediate(resolve))
assert.equal(ctx.state,'running')
assert.equal(played.length,11)
cue('bloom')
assert.equal(await toggleSound(),false)
assert(played.at(-1).stopped)
assert.equal(ctx.state,'suspended')
await Promise.all([toggleSound(),toggleSound(),toggleSound(),toggleSound()])
assert.equal(ctx.state,'suspended')
assert.equal(requests.length,5)
assert.equal(played.length,12)
assert.equal(errors,0)
failed=['packet.wav']
const partial=await import('../src/sound.js?partial')
assert.equal(await partial.toggleSound(),true)
partial.cue('packet')
assert.equal(played.length,12)
partial.cue('receipt')
assert.equal(played.length,13)
await partial.toggleSound()
failed=[]
await partial.toggleSound()
assert.deepEqual(requests.slice(10),['packet.wav'])
partial.cue('packet')
assert.equal(played.length,14)
await partial.toggleSound()
failed=files
for(const why of ['fetch','audio']){
  const module=await import('../src/sound.js?'+why)
  if(why==='audio')window.AudioContext=undefined
  assert.equal(await module.toggleSound(),false)
}
assert.equal(errors,2)
assert.equal(states.at(-1),false)
console.log('Pass. Opt-in, nine one-shots, no generic cues, debounce, cancellation, visibility, mute, rapid toggles, partial and total failure.')
