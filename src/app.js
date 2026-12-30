import {asset} from './asset.js'
import {setupNavigation} from './navigation.js'
import {toggleSound, cue, stopCue} from './sound.js'
import {chartScene,bindChart} from './charts.js'
import {voicesScene,bindVoices} from './voices.js'
import {galleryScene,bindGallery} from './gallery.js'
import {appendixScene,bindAppendix} from './appendix.js'
import {story,bindStory} from './story.js'
import {details} from './details.js'

// Only the hosted viewer places a badge over the lower-right corner.
document.documentElement.classList.toggle('sites-viewer', location.hostname.endsWith('.chatgpt.site'))

const chapters=['The founders','The discovery','The formulation','Bloom & Thrive','The evidence','Routes to market','The outlook','The people','Contact & appendix']
const scenes=[
 ['opening',1,'In bloom','dark'],['founders',1,'Origins'],
 ['biome',2,'My Baby Biome','dark'],['platform',3,'Strain selection'],
 ['products',4,'The two formulas'],['packet',4,'Inside the packet','dark'],
 ['artemis',5,'ARTEMIS','dark'],['infant',5,'One infant'],['survey',5,'Parent survey'],['voices',5,'Personal stories'],
 ['demand',6,'Subscriptions'],['channels',6,'Sales & partners','dark'],
 ['forecast',7,'Revenue'],['markets',7,'Market size','dark'],
 ['people',8,'Team & advisors'],['contact',9,'Contact'],['appendix',9,'Further reading']
].map(([id,chapter,title,tone])=>({id,chapter,title,tone}))
const $=s=>document.querySelector(s), stage=$('#stage'), canvas=$('#canvas'), panel=$('#panel'), rail=$('#rail'), motion=$('#motion'), expand=$('#expand')
const nextArrow=$('.next path').getAttribute('d')
const pad=n=>String(n).padStart(2,'0')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches, world, shade, timer, noticeTimer, inView=''
const loadWorld=import('./world.js').catch(()=>null)
const say=msg=>{clearTimeout(noticeTimer);$('#notice').textContent=msg;noticeTimer=setTimeout(()=>$('#notice').textContent='',3500)}
function setLabel(el,name){el.title=name;el.setAttribute('aria-label',name)}
function syncPause(){
 document.documentElement.classList.toggle('paused',paused)
 world?.setPaused(paused||panel.open)
 setLabel(motion,paused?'Resume motion':'Pause motion')
 motion.querySelector('path').setAttribute('d',paused?'M5.5 4L18.5 12 5.5 20Z':'M8 5v14 M16 5v14')
 if(!paused)stage.querySelector('.e-packet')?.classList.remove('show-pack')
 if(paused){stopCue();endReveal()}
}
function endReveal(){
 if(!shade)return
 clearTimeout(timer);shade.remove();shade=null;world?.dispose();world=null
}
motion.onclick=()=>{paused=!paused;syncPause()}
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{paused=e.matches;syncPause()})
syncPause()
$('#sound').onclick=()=>toggleSound()
document.addEventListener('soundstate',({detail:on})=>{
 $('#sound').setAttribute('aria-pressed',String(on)); $('#sound span').textContent=on?'Sound on':'Sound off'
 $('#sound').title=on?'Turn sound effects off':'Turn sound effects on'
})
document.addEventListener('soundunavailable',()=>say('Sound could not play in this browser. The presentation can continue silently.'))
const fullscreen=()=>document.fullscreenElement||document.webkitFullscreenElement
function syncFull(){
 setLabel(expand,fullscreen()?'Exit full screen':'Enter full screen')
 expand.querySelector('path').setAttribute('d',fullscreen()?'M3 9H9V3 M15 3V9H21 M21 15H15V21 M9 21V15H3':'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15')
}
expand.onclick=async()=>{
 try{
 const root=document.documentElement
 if(fullscreen()) await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
 else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
 }catch{say('Full screen is unavailable here. You can still use the browser’s full-screen mode.')}
}
document.addEventListener('fullscreenchange',syncFull)
document.addEventListener('webkitfullscreenchange',syncFull)
function close(){stopCue();panel.close();world?.setPaused(paused)}
panel.addEventListener('click',e=>{
 const r=panel.getBoundingClientRect()
 if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))close()
})
$('#closePanel').onclick=close
panel.addEventListener('cancel',e=>{e.preventDefault();close()})
function show(title,html,kind=''){
 endReveal();stopCue();world?.setPaused(true)
 panel.className=kind
 $('#panelTitle').textContent=title
 if(!title){panel.setAttribute('aria-label','Details');panel.removeAttribute('aria-labelledby')}
 else{panel.removeAttribute('aria-label');panel.setAttribute('aria-labelledby','panelTitle')}
 $('#panelBody').innerHTML=html
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 if(kind==='margin-detail')cue('dollar')
}
function index(){
 show('Chapters',chapters.map((label,i)=>{
 const list=scenes.filter(s=>s.chapter===i+1)
 return `<div class="tocRow"><button data-go="${list[0].id}"><span>${pad(i+1)}</span>${label}</button><div>${list.map(s=>`<button data-go="${s.id}" ${s.id===inView?'aria-current="step"':''}>${s.title}</button>`).join('')}</div></div>`
 }).join('')+'<p class="guide">Use the left and right arrow keys or swipe to move between scenes. Home and End jump to the first and last scenes. Escape closes a detail. Sound starts off. Turn it on for brief effects during select animations.</p>','index')
}
$('#current').onclick=$('#chapters').onclick=index
document.addEventListener('click',e=>{
 const key=e.target.closest('[data-detail]')?.dataset.detail
 if(key&&details[key]){
   const [title,body,kind,bind]=details[key]()
   show(title,'<div class="notes">'+body+'</div>',kind)
   bind?.($('#panelBody'))
 }
})
rail.innerHTML=scenes.map((s,i)=>`<button data-go="${s.id}" aria-label="${i+1}. ${s.title}" title="${s.title}"></button>`).join('')
const more=$('#readMore')
function indicateMore(){more.hidden=stage.scrollHeight-stage.scrollTop-stage.clientHeight<15}
more.onclick=()=>{stage.scrollBy({top:stage.clientHeight*.78,behavior:paused?'instant':'smooth'})}
stage.addEventListener('scroll',indicateMore,{passive:true})
const observer=new ResizeObserver(indicateMore)
window.addEventListener('resize',indicateMore)
matchMedia('(orientation: landscape)').addEventListener('change',()=>{
  // A sideways phone has a different reading order. Retain all selections and open details.
  requestAnimationFrame(()=>{stage.scrollTop=0;indicateMore()})
})
function render(scene,index){
 stopCue();endReveal();world?.dispose();world=null
 const {chapter,id,title,tone}=scene
 const advancing=inView===scenes[index-1]?.id
 const opening=inView==='opening'&&id==='founders'
 inView=id
 document.body.className=tone||'light'
 document.body.dataset.scene=id
 document.title=title+' · Persephone Biosciences'
 $('#number').innerHTML=pad(index+1)+' <span>/ '+scenes.length+'</span>'
 $('#chapterTitle').textContent=chapters[chapter-1]
 $('.prev').disabled=index===0
 const last=index===scenes.length-1
 const next=$('.next')
 if(last){delete next.dataset.step;next.dataset.go='opening'}else{delete next.dataset.go;next.dataset.step='1'}
 setLabel(next,last?'Return to opening':'Next scene')
 next.querySelector('path').setAttribute('d',last?'M3 6v6h6 M3 12a9 9 0 1 1 3.6 7.2':nextArrow)
 ;[...rail.children].forEach((el,i)=>{el.classList.toggle('past',i<index);if(i===index)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')})
 const focusInside=stage.contains(document.activeElement)
 canvas.replaceChildren();stage.replaceChildren()
 stage.classList.remove('enter');canvas.classList.remove('enter')
 const special={forecast:chartScene,markets:chartScene,voices:voicesScene,people:galleryScene,appendix:appendixScene}
 stage.innerHTML=special[id]?special[id](id):story(id)
 const el=stage.firstElementChild
 observer.disconnect();observer.observe(el);observer.observe(stage);requestAnimationFrame(indicateMore)
 if(id==='forecast'||id==='markets')bindChart(el,id)
 else if(id==='people')bindGallery(stage,show)
 else if(id==='appendix')bindAppendix(stage,show)
 else if(id==='voices')bindVoices(stage,show)
 else bindStory(el,id,canvas,action=>{
   stopCue()
   if(id==='packet')world?.trigger(action)
   else if(action!=='close')cue(action)
 })
 stage.scrollTop=0
 if(focusInside)stage.focus({preventScroll:true})
 $('#announcement').textContent=`Scene ${index+1} of ${scenes.length}. ${chapters[chapter-1]}. ${title}.`
 stage.classList.add('enter');canvas.classList.add('enter')
 // Only the first dish or flower in the group makes a sound. Follow the
 // animation itself so that skipped animations and chapter jumps stay quiet.
 if(advancing&&!paused&&(id==='artemis'||id==='markets')){
   const dish=id==='artemis'
   const target=el.querySelector(dish?'.art-glint':'.ic-blooms .ic-point svg')
   target.addEventListener('animationstart',()=>{
     if(el.isConnected&&!panel.open&&!paused)cue(dish?'dish':'petals')
   },{once:true})
 }
 if(opening&&!paused){
   shade=document.createElement('div');shade.className='reveal'
   shade.setAttribute('aria-hidden','true');shade.innerHTML=`<img src="${asset('brand/logo.png')}" alt=""><div class="bloom-world"></div>`
   document.body.append(shade);const node=shade.lastElementChild
   loadWorld.then(mod=>{
    if(!node.isConnected)return
    world=mod?.mountWorld(node,'flower',false)
    if(!node.classList.contains('ready')){endReveal();return}
    world.trigger('open')
    cue('bloom')
   })
   timer=setTimeout(endReveal,2150)
 }else{
   const node=$('[data-world]')
   if(node)loadWorld.then(mod=>{
    if(!node.isConnected)return
    if(id==='packet')node.addEventListener('tear',()=>{if(!paused&&!panel.open)cue('packet')})
    world=mod?.mountWorld(node,node.dataset.world,paused)
    if(panel.open)world?.setPaused(true)
    if(id==='packet')el.classList.add('mounted')
   })
 }
}
setupNavigation(scenes,render,()=>panel.open,close)
