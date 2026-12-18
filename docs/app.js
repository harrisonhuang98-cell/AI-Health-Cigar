const main=document.querySelector('main')
const names=['Johnny to the Moon','Johnny Builds to Mars']
const flag='<path d="M0 110V-100" stroke="white" stroke-width="9"/><path d="M0-100Q40-120 105-90V-20Q55-50 0-30" fill="#ff5274"/>'+dot(49,-71,18,'#ffe465')
const wheel='<g class="wheel">'+dot(0,0,55,'#15204c')+dot(0,0,36,'#79d4ee')+dot(0,-18,9,'#233961')+'</g>'
const rover=group(-68,42,.8,0,wheel)+group(68,42,.8,0,wheel)+'<path d="M-102 26V-34H-40V-72H42V-34H102V26Z" fill="#ffbf33" stroke="#4b2142" stroke-width="6"/>'+dot(-18,-53,10,'#272852')+dot(18,-53,10,'#272852')
const stories=[
 [
 ['Three, two, one…','Johnny packed a sandwich and sat on the launch button. Oops!','Blast off',rocket,['','translateY(6%)','translateY(-100%)','translateY(100%)',''],[130,260,520,1040]],
 ['A very small step','Johnny took one tiny hop. His boots had bigger plans.','Make Johnny hop',boy,['','translateY(7%) scaleY(.8)','translateY(-35%) rotate(25deg)','rotate(-8deg)',''],[330,660,880,220]],
 ['Moon cheese?','A blue marble floated above Johnny. Wait a minute. That was home!','Spin the Earth',planet('#41caff','#3ed697'),['','rotate(360deg) scale(1.32)','rotate(720deg)'],[440,660,880]],
 ['The last crumb','Johnny planted his flag and shared his sandwich with the Moon.','Plant the flag',flag,['translateY(-80%)','translateY(6%)','rotate(-12deg)','rotate(8deg)',''],[392,494,587,784]]
 ],
 [
 ['The backyard workshop','Johnny built a rocket from a bathtub and two very fast socks.','Snap it together',rocket,['scale(.15) rotate(-90deg)','scale(1.15) rotate(8deg)',''],[180,270,540]],
 ['Next stop, Mars!','The socks sneezed. The rocket zoomed past the stars.','Zoom to Mars',rocket,['','rotate(40deg)','translate(110%,-130%) rotate(40deg)','translate(-120%,110%) rotate(40deg)',''],[150,300,600,1200]],
 ['Bumps ahead','Johnny built a little rover. It found every bump on Mars.','Drive the rover',rover,['translateX(-90%)','translate(-45%,-20%) rotate(15deg)','','translate(45%,-25%) rotate(-22deg)','translateX(90%)',''],[220,330,220,440,220]],
 ['A Martian dance','Johnny built a dance floor. Even his socks knew the steps!','Do the Mars dance',boy,['','rotate(-32deg)','translateY(-16%) rotate(32deg)','rotate(-32deg)','rotate(32deg)',''],[330,392,494,392,660]]
 ]]
let book=-1,page=0,enabled=true,ctx
const icon=d=>svg(`<path d="${d}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,24,24).replace('<svg','<svg width="24"')
function controls(){
 sound.innerHTML=icon('M3 9h4l5-4v14l-5-4H3Z '+(enabled?'M16 9q3 3 0 6M19 6q6 6 0 12':'M16 10l5 5m0-5-5 5'))
 sound.setAttribute('aria-pressed',enabled)
 full.innerHTML=icon(document.fullscreenElement?'M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5':'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5')
}
function play(notes){
 if(!enabled||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 notes.forEach((hz,i)=>{
 const tone=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*.105
 tone.frequency.value=hz
 gain.gain.setValueAtTime(.09,t)
 gain.gain.exponentialRampToValueAtTime(.001,t+.32)
 tone.connect(gain).connect(ctx.destination)
 tone.start(t)
 tone.stop(t+.34)
 })
}
function readSetting(key){
 try{return localStorage.getItem('orbit.'+key)}catch{return null}
}
function saveSetting(key,value){
 try{localStorage.setItem('orbit.'+key,value)}catch{}
}
enabled=readSetting('sound')!=='false'
sound.onclick=()=>{enabled=!enabled;saveSetting('sound',enabled);controls();play([660])}
full.hidden=!document.fullscreenEnabled
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=controls
controls()
const earned=stories.map((pages,i)=>pages.map((_,j)=>readSetting('star'+i+j)==='yes'))
function markStars(){
 main.querySelectorAll('.chapters button').forEach((b,i)=>{
 if(earned[book][i]){
 b.classList.add('earned')
 b.setAttribute('aria-label',b.title+', star earned')
 }
 })
}
function bookmark(i){
 const n=Number(readSetting('page'+i))
 return Number.isInteger(n)&&stories[i][n]?n:0
}
function shelf(){
 book=-1
 main.innerHTML='<h1>Choose a book</h1><div class="row">'+names.map((name,i)=>`<button class="book" style="--rim:${i?'#a62c53':'#23238c'}" aria-label="${name}${bookmark(i)?', resume page '+(bookmark(i)+1):''}">${cover(i)}${bookmark(i)?`<span class="resume">Resume · Page ${bookmark(i)+1}</span>`:''}</button>`).join('')+'</div>'
 main.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{book=i;turn(bookmark(i))})
 window.scrollTo(0,0)
}
home.onclick=shelf
function finish(){
 page=stories[book].length
 saveSetting('page'+book,0)
 const missing=earned[book].indexOf(false)
 const count=earned[book].filter(Boolean).length
 main.innerHTML=`<article class="story ending">
 <div class="medal">${svg(group(125,125,1,0,planet(book?'#ff9e53':'#bccafa',book?'#ed593c':'#836599')),250,250)}</div>
 <h2>${book?'Mars dance party!':'Moon mission complete!'}</h2>
 <p>${book?'Johnny bowed. His socks took an encore.':'Back home, Johnny spotted a crumb in the sky. The Moon winked.'}</p>
 <p class="score">★ ${count} of ${page} stars earned</p>
 <div class="choices">${missing<0?'':'<button class="action find">Find a missing star</button>'}
 <button class="action replay">Read again</button>
 <button class="action shelf">Bookshelf</button></div></article>`
 if(missing>=0)main.querySelector('.find').onclick=()=>turn(missing)
 main.querySelector('.replay').onclick=()=>turn(0)
 main.querySelector('.shelf').onclick=shelf
 main.querySelector('button').focus({preventScroll:true})
 window.scrollTo(0,0)
 play([392,494,587,784,988])
 burst(innerWidth/2,innerHeight*.36,48)
}
function turn(n){
 if(book<0)return
 if(n===stories[book].length)return finish()
 play([440,587])
 if(!stories[book][n])return shelf()
 page=n
 saveSetting("page"+book,page)
 const [title,line,label,art,steps,notes]=stories[book][page]
 const end=page===stories[book].length-1
 const scene=stars(900,360,110)+group(450,1535,12,0,planet(book?'#ff9255':'#bccafa','#836599'))+
 '<g id="actor">'+group(450,art===rocket?156:art===rover?245:195,art===rocket?.94:1,0,art)+'</g>'
 main.innerHTML=`<article class="story"><button class="scene" aria-label="${label}">${svg(scene,900,360,'slice')}</button><h2>${title}</h2><p>${line}</p><button class="action">${label} ✦</button></article>
 <nav><button class="circle" aria-label="Previous page">${icon('M20 12H4l7-7m-7 7 7 7')}</button><div class="chapters">${stories[book].map(([name],i)=>`<button title="${name}" aria-label="Page ${i+1}, ${name}" aria-current="${i===page?'page':'false'}">${i+1}</button>`).join('')}</div><button class="circle" aria-label="${end?'Finish story':'Next page'}">${end?icon('M5 21V3l14 5-14 5'):icon('M4 12h16l-7-7m7 7-7 7')}</button></nav>`
 const [stage,action,prev,next]=main.querySelectorAll('.scene,.action,nav>.circle'),actor=document.querySelector('#actor')
 main.querySelectorAll('.chapters button').forEach((b,i)=>b.onclick=()=>turn(i))
 markStars()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!reduced)actor.animate([
 {transform:'translateY(45%) scaleY(.05)',opacity:0},
 {transform:'translateY(-3%) scaleY(1.06)',opacity:1,offset:.78},
 {transform:'none'}
 ],{duration:650,easing:'ease-out'})
 actor.style.transformOrigin='center'
 actor.style.transformBox='fill-box'
 stage.onclick=action.onclick=()=>{
 earned[book][page]=true
 saveSetting('star'+book+page,'yes')
 markStars()
 play(notes)
 actor.getAnimations().forEach(a=>a.cancel())
 if(!reduced&&art===rover){
 const distance=Math.min(190,Math.max(0,stage.clientWidth*180/stage.clientHeight-116))
 const route=[0,-1,-.5,0,.5,1,0]
 const lift=[0,0,-32,0,-44,0,0]
 const tilt=[0,0,12,0,-15,0,0]
 actor.querySelectorAll('.wheel').forEach(w=>{
 w.getAnimations().forEach(a=>a.cancel())
 w.animate(route.map(x=>({transform:'rotate('+x*distance/44+'rad)'})),{duration:2100})
 })
 actor.animate(route.map((x,i)=>({transform:`translate(${x*distance}px,${lift[i]}px) rotate(${tilt[i]}deg)`})),{duration:2100})
 }else{
 const frames=steps.map(transform=>({transform:transform||'none'}))
 if(!reduced&&art===rocket){
 if(page===1||book===0){
 // Move to the return path out of sight.
 frames[2].opacity=frames[3].opacity=0
 frames[2].offset=.49
 frames[3].offset=.51
 }
 actor.querySelectorAll('path:nth-child(-n+2)').forEach(flame=>{
 flame.style.transformBox='fill-box'
 flame.style.transformOrigin='center top'
 flame.getAnimations().forEach(a=>a.cancel())
 flame.animate({transform:['scaleY(.6)','scaleY(1.25)','scaleY(.6)']},{duration:140,iterations:10})
 })
 }
 actor.animate(reduced?{opacity:[1,.6,1]}:frames,{duration:reduced?180:1400,easing:'ease-in-out'})
 }
 const r=stage.getBoundingClientRect()
 burst(r.x+r.width/2,r.y+r.height/2,32)
 }
 let start
 stage.onpointerdown=e=>{if(e.isPrimary)start=e}
 stage.onpointercancel=()=>{start=null}
 stage.onpointerup=e=>{
 if(!start||start.pointerId!==e.pointerId)return
 const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY
 start=null
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)turn(page+(dx<0?1:-1))
 }
 prev.onclick=()=>turn(page-1)
 next.onclick=()=>turn(page+1)
 action.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function burst(x,y,n){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<n;i++){
 let a=i*6.28/n,r=(30+Math.random()*56)*(n>10?2.7:1)
 const s=document.createElement('span')
 s.className='spark'
 s.textContent='✦'
 s.setAttribute('aria-hidden','true')
 s.style.cssText=`left:${x-10}px;top:${y-12}px;color:${['#fff264','#50ffff','#ff70dd'][i%3]};--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r}px`
 document.body.append(s)
 setTimeout(()=>s.remove(),700)
 }
}
document.onpointerdown=e=>burst(e.clientX,e.clientY,8)
document.onkeydown=e=>{
 if(e.key==='ArrowRight')turn(page+1)
 if(e.key==='ArrowLeft')turn(page-1)
 if(e.key==='Escape'&&book>=0)shelf()
}
shelf()
