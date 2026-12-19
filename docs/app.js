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
// Keep the original page numbers as storage IDs, even when the story grows.
const originalIds=[[0,4,5,1,6,2,7,3],[0,1,4,5,2,6,7,3]]
const starShape='<path d="M0-44 14-15 46-10 23 12 28 44 0 29-28 44-23 12-46-10-14-15Z" fill="#ffe657" stroke="#fff7bd" stroke-width="5"/>'
const bunny=`<g fill="ivory" stroke="#382578" stroke-width="6">
<ellipse cx="-35" cy="-71" rx="23" ry="69" transform="rotate(-13 -35 -71)"/>
<ellipse cx="35" cy="-71" rx="23" ry="69" transform="rotate(13 35 -71)"/>
<ellipse cy="57" rx="68" ry="69"/><ellipse rx="87" ry="72"/>
<path d="M-22 24Q-10 42 0 23Q10 42 22 24" fill="none"/></g>`+
 dot(-31,-6,10,'#28235c')+dot(31,-6,10,'#28235c')+dot(0,15,9,'#fc7fad')+
 dot(-56,16,12,'#ffabcd')+dot(56,16,12,'#ffabcd')
const bot=`<g stroke="#241852" stroke-width="8" fill="#54ebe6">
<path d="M0-70V-118M-55 50L-119 0M55 50L119 0"/>
<rect x="-60" y="12" width="120" height="95" rx="23"/>
<rect x="-100" y="-89" width="200" height="120" rx="40"/>
<rect x="-78" y="-64" width="156" height="70" rx="30" fill="#261954"/></g>`+
 dot(0,-120,17,'#ff6ca7')+dot(-36,-31,14,'#fdf053')+dot(36,-31,14,'#fdf053')+group(0,68,.55,0,starShape)
const bread='<rect x="-44" y="-32" rx="14" width="88" height="64" fill="#fff2bc" stroke="#e78938" stroke-width="9"/>'
const lettuce='<path d="M-46 0Q-33-65 0-30Q50-53 42 5Q35 49-6 30Q-49 43-46 0" fill="#80ef57"/>'
const cheese='<path d="M-42 30V-23L42-42V30Z" fill="#ffdf38"/>'+dot(-21,5,10,'#ec9336')+dot(18,-9,8,'#ec9336')
const carrot='<path d="M0 48L-25-18Q0-30 25-18Z" fill="#ff8a26"/><path d="M0-20l-18-24M0-20l17-24M0-20v-29" stroke="#81f456" stroke-width="9"/>'
const bolt='<path d="M0-44H33L8-8H35L-17 48-8 9H-36Z" fill="#ffed43"/>'
const note='<path d="M12 22V-39L39-24" stroke="currentColor" fill="none" stroke-width="12"/>'+dot(-4,22,21,'currentColor')
const rock=group(0,0,.41,0,planet('#d8ab95','#975674'))
const bubble=dot(0,0,40,'#63dfff99')+dot(-13,-18,10,'white')
const repeat=item=>[item,item,item]
function quest(title,line,label,art,items,reply,motion){
 return [title,line,label,art,['',motion,''],[523,659,784,1047],{items,reply}]
}
stories[0].splice(1,0,
 quest('The sky went out!','Three sleepy stars forgot to shine. Johnny needed their light to find the Moon.','Light a star',rocket,repeat(starShape),'A runway of starlight!','translateY(-22%) rotate(12deg)'),
 quest('Bubble trouble','His fizzy drink escaped in three giant bubbles. One tried to wear his helmet!','Pop a bubble',boy,repeat(bubble),'POP! His helmet squeaked clean.','rotate(35deg) scale(.7)'))
stories[0].splice(4,0,
 quest('A twitch in the dust','Two ears poked out of a crater. A hungry moon bunny sniffed Johnny’s lunch.','Feed the bunny',bunny,repeat(carrot),'Crunch! The bunny pointed up.','translateY(-35%) rotate(-15deg)'))
stories[0].splice(6,0,
 quest('Lunch on the loose','The bunny sneezed. Johnny’s sandwich flew apart in slow motion!','Catch a piece',boy,[bread,lettuce,cheese],'Lunch rescued! Just in time.','translateX(20%) rotate(-22deg)'))
stories[1].splice(2,0,
 quest('Space potato storm','Three rocks blocked the landing strip. Johnny switched on the bathtub’s super jets.','Blast a rock',rocket,repeat(rock),'Clear for landing, Captain Socks!','rotate(-28deg) translateY(-12%)'),
 quest('A rusty little beep','Under the bathtub sat a robot named Pip. His batteries were flat as pancakes.','Charge Pip',bot,repeat(bolt),'BEEP! Pip wants a ride.','scale(1.2) rotate(10deg)'))
stories[1].splice(5,0,
 quest('The great wheel hunt','One last bump shook three wheels loose. Pip caught the fourth on his antenna.','Recover a wheel',bot,repeat(group(0,0,.75,0,wheel)),'Good as new! Pip started humming.','rotate(360deg)'),
 quest('Pip’s first song','Pip knew three notes. Johnny knew three dance moves. What could go wrong?','Play a note',bot,repeat(note),'The whole crater bounced to the beat!','translateY(-24%) rotate(25deg)'))

function react(piece,actor,reduced){
 piece.getAnimations().forEach(a=>a.cancel())
 if(reduced)return
 const id=originalIds[book][page]
 const slot=Number(piece.dataset.item)
 const toward='translate('+(1-slot)*140+'px,140px) '
 const responses=[
 [
 ['scale(1.24) rotate(35deg)','scale(.3) rotate(180deg)'],
 ['scale(1.32)','scale(1.65)'],
 ['translateY(-12px)',toward+'scale(.12) rotate(35deg)'],
 ['rotate(-40deg)',toward+'scale(.2) rotate(300deg)']
 ],
 [
 ['scale(.8)','translateY(-130px) rotate(270deg)'],
 ['scale(1.15)',toward+'scale(.1)'],
 ['translateY(25px) rotate(90deg)',toward+'scale(.36) rotate(380deg)'],
 ['translateY(-12px) rotate(-18deg)','translateY(-95px) rotate(30deg) scale(1.4)']
 ]]
 const [mid,end]=responses[book][id-4]
 piece.animate([{opacity:1,transform:'none'},{opacity:1,transform:mid,offset:.35},
 {opacity:0,transform:end}],{duration:id===5&&book===0?250:550,easing:'ease-out'})
 if(book===1&&id===7){
 actor.closest('svg').animate({filter:['none','hue-rotate('+(slot+1)*85+'deg)','none']},460)
 }
}
function targets(items){
 return items.map((item,i)=>group(310+i*140,73,1,0,
 `<g data-item="${i}" class="target">${dot(0,0,56,'#161553')}${item}</g>`)).join('')
}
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
const design=loadDesign()
// Keep existing Mars activity IDs while inserting the blueprint, landing and return trip.
stories[1][0]=['The backyard garage','Johnny held the bolts. “You fit the parts. I’ll try not to sneeze!”','Fit the body',rocket]
stories[1][1][1]='Three, two, one! Johnny squeezed the throttle and the stars streaked by.'
stories[1][2][1]='Space potatoes blocked the way. Johnny aimed the rocket’s air jets.'
stories[1][3][1]='Under a red rock sat a robot named Pip. His batteries were flat as pancakes.'
stories[1].unshift(['Your blueprint'])
originalIds[1].unshift(8)
stories[1].splice(4,0,['Red dust, soft landing','A red valley opened below. “Easy now,” Johnny whispered.','Touch down',rocket,['translateY(-100%) scale(.5)','translateY(-35%)','translateY(4%)',''],[660,440,330,220]])
originalIds[1].splice(4,0,9)
stories[1].push(['Home by moonlight','Pip waved both arms. Johnny flashed the headlights twice and steered for home.','Fly home',rocket,['','translateY(-110%)','translateY(-115%) scale(.3)','translateY(-40%) scale(.65)',''],[260,440,660,880,523]])
originalIds[1].push(10)
const earned=stories.map((pages,i)=>pages.map((_,j)=>readSetting('star'+i+originalIds[i][j])==='yes'))
function markStars(){
 const position=main.querySelector('.position')
 if(position)position.classList.toggle('collected',earned[book][page])
 main.querySelectorAll('.chapters button').forEach((b,i)=>{
 if(earned[book][i]){
 b.classList.add('earned')
 b.setAttribute('aria-label',b.title+', star earned')
 }
 })
}
function bookmark(i){
 if(i===1&&!design.built)return 0
 const n=Number(readSetting('page'+i))
 return Math.max(0,originalIds[i].indexOf(n))
}
function shelf(){
 book=-1
 main.innerHTML='<h1>Choose a book</h1><div class="row">'+names.map((name,i)=>`<button class="book" style="--rim:${i?'#a62c53':'#23238c'}" aria-label="${name}${bookmark(i)?', resume page '+(bookmark(i)+1):''}">${cover(i)}${bookmark(i)?`<span class="resume">Resume · Page ${bookmark(i)+1}</span>`:''}</button>`).join('')+'</div>'
 main.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{book=i;page=-1;turn(bookmark(i))})
 window.scrollTo(0,0)
}
home.onclick=shelf
function finish(){
 page=stories[book].length
 saveSetting('page'+book,originalIds[book][0])
 const missing=earned[book].indexOf(false)
 const count=earned[book].filter(Boolean).length
 main.innerHTML=`<article class="story ending">
 <div class="medal">${svg(group(125,125,1,0,planet(book?'#ff9e53':'#bccafa',book?'#ed593c':'#836599')),250,250)}</div>
 <h2>${book?'Welcome home, Captain!':'Moon mission complete!'}</h2>
 <p>${book?'Johnny tucked the blueprint under his pillow. Tomorrow, he’d draw a seat for Pip.':'Back home, Johnny spotted a crumb in the sky. The Moon winked.'}</p>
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
 if(book===1){
 if(page===0&&n>0&&main.querySelector('.studio')){award();storeDesign()}
 if(n>1&&!design.built){
 if(page===1&&main.querySelector('.scene')){
 main.querySelector('p').textContent='Fit all three parts before takeoff!'
 play([260,196])
 return
 }
 n=1
 }
 }
 if(book<0)return
 if(n===stories[book].length)return finish()
 play([440,587])
 if(!stories[book][n])return shelf()
 page=n
 saveSetting("page"+book,originalIds[book][page])
 if(book===1&&page===0)return workshop()
 const [title,line,label,art,steps,notes,task]=stories[book][page]
 const end=page===stories[book].length-1
 const custom=book===1&&art===rocket
 const garage=custom&&page===1
 const illustration=custom?shipArt(!garage&&page!==4):art
 const ground=book===1&&end?planet('#55b9ff','#40db94'):planet(book?'#ff9255':'#bccafa','#836599')
 const garageWall=`<defs><pattern id="pegboard" width="24" height="24" patternUnits="userSpaceOnUse">${dot(12,12,2,'#244364')}</pattern></defs>
 <rect width="900" height="360" fill="#39658a"/><rect width="900" height="360" fill="url(#pegboard)"/>
 <path d="M0 312H900V360H0" fill="#cf7556"/><path d="M0 312H900" stroke="#ffbd70" stroke-width="14"/>
 <path d="M190 0v70M710 0v70" stroke="#20244f" stroke-width="6"/>
 ${[190,710].map(x=>group(x,70,1,0,dot(0,10,19,'#fff7bc')+'<path d="M-46 12Q0-65 46 12Z" fill="#ffb734"/>')).join('')}`
 const scene=(garage?garageWall:stars(900,360,110)+group(450,1535,12,0,ground))+
 '<g id="actor">'+group(garage?410:450,garage?190:custom&&page===4?218:task?231:art===rocket?156:art===rover?245:195,garage ? .74:task ? .63:art===rocket?.94:1,0,illustration)+'</g>'+(task?targets(task.items):'')
 main.innerHTML=`<article class="story"><button class="scene" aria-label="${label}">${svg(scene,900,360,'slice')}</button><h2>${title}</h2><p>${line}</p><button class="action" aria-live="polite">${task?label+" · 0/3":label+" ✦"}</button></article>
 <nav><button class="circle" aria-label="Previous page">${icon('M20 12H4l7-7m-7 7 7 7')}</button><div class="chapters">${stories[book].map(([name],i)=>`<button title="${name}" aria-label="Page ${i+1}, ${name}" aria-current="${i===page?'page':'false'}">${i+1}</button>`).join('')}</div><button class="circle" aria-label="${end?'Finish story':'Next page'}">${end?icon('M5 21V3l14 5-14 5'):icon('M4 12h16l-7-7m7 7-7 7')}</button></nav>`
 if(book===1){
 const nav=main.querySelector('nav')
 nav.classList.add('mars-nav')
 nav.insertAdjacentHTML('beforeend',`<span class="position">Page ${page+1} of ${stories[1].length}</span>`)
 if(custom){
 const name=document.createElement('span')
 name.className='ship-name'
 name.textContent='✦ '+shipName()
 main.querySelector('.scene').append(name)
 }
 }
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
 const pieces=[...stage.querySelectorAll('.target')]
 let hits=0
 stage.onclick=action.onclick=e=>{
 if(task){
 if(hits===pieces.length){
 pieces.forEach(piece=>{
 piece.getAnimations().forEach(a=>a.cancel())
 piece.classList.remove('caught')
 })
 hits=0
 }
 const piece=e.target.closest('[data-item]')||pieces.find(p=>!p.classList.contains('caught'))
 if(piece.classList.contains('caught'))return
 const rect=piece.getBoundingClientRect()
 burst(rect.x+rect.width/2,rect.y+rect.height/2,14)
 piece.classList.add('caught')
 react(piece,actor,reduced)
 hits++
 play([notes[Number(piece.dataset.item)]])
 if(hits<pieces.length){
 main.querySelector('p').textContent=line
 action.textContent=label+' · '+hits+'/3'
 actor.getAnimations().forEach(a=>a.cancel())
 if(!reduced)actor.animate([{transform:'none'},{transform:steps[1]},{transform:'none'}],380)
 return
 }
 action.textContent='Play again ✦'
 main.querySelector('p').textContent=task.reply
 }
 award()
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
 if(!task&&(page===2||book===0)){
 // Move to the return path out of sight.
 frames[2].opacity=frames[3].opacity=0
 frames[2].offset=.49
 frames[3].offset=.51
 }
 actor.querySelectorAll(custom?'.jet':'path:nth-child(-n+2)').forEach(flame=>{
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
 if(garage)assemble(stage,action)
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
document.onpointerdown=e=>{if(!e.target.closest('.paper,input'))burst(e.clientX,e.clientY,8)}
document.onkeydown=e=>{
 if(e.target.matches('input')||e.repeat)return
 if(e.key==='ArrowRight')turn(page+1)
 if(e.key==='ArrowLeft')turn(page-1)
 if(e.key==='Escape'&&book>=0)shelf()
}
shelf()
