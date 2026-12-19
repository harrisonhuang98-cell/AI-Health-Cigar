const paint=['#fff8dc','#ff5264','#ffdb47','#3debd1','#5da0ff','#b873ff','#22204c']
const colors=['Cream','Cherry','Sunshine','Mint','Sky','Grape','Midnight']
const parts=['Body','Nose','Fins']
const outlines=[
 'M-47-62Q-67 8-42 86H42Q67 8 47-62Z',
 'M-47-62Q-37-107 0-142Q37-107 47-62Z',
 'M-52 0Q-99 16-98 106L-40 68Z M52 0Q99 16 98 106L40 68Z'
]
function loadDesign(){
 const blank={name:'',fills:[0,1,1],lines:[],built:false}
 try{
 const d=JSON.parse(readSetting('design'))
 if(typeof d.name==='string'&&d.fills.length===3&&d.fills.every(i=>Number.isInteger(i)&&paint[i])&&
 d.lines.every(l=>parts[l.part]&&Number.isInteger(l.color)&&paint[l.color]&&/^[ML0-9 ,.\-]+$/.test(l.path)))return d
 }catch{}
 return blank
}
function shipName(){return design.name.trim()||'Comet'}
function ink(line){
 return `<path d="${line.path}" stroke="${paint[line.color]}" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
}
function shipArt(flying=false){
 const flame=flying?'<path class="jet" d="M-30 77Q-33 134 0 174Q33 134 30 77" fill="#ff8825"/><path class="jet" d="M-17 85L0 148 17 85" fill="#fff565"/>':''
 return flame+outlines.map((d,i)=>`<g class="component">
 <path d="${d}" fill="${paint[design.fills[i]]}" stroke="#201749" stroke-linejoin="round" stroke-width="5"/>
 ${i===0?dot(0,-17,34,'#282253')+dot(0,-17,29,'#ffcd51')+dot(0,-17,22,'#32beef')+dot(-8,-24,6,'white'):''}
 ${design.lines.filter(l=>l.part===i).map(ink).join('')}</g>`).join('')
}
function award(){
 earned[book][page]=true
 saveSetting('star'+book+originalIds[book][page],'yes')
 markStars()
}
function storeDesign(){
 const data=JSON.stringify(design)
 saveSetting('design',data)
 const status=main.querySelector('.save-note')
 if(status)status.textContent=readSetting('design')===data?'Saved on this device':'Saved for this visit only'
}
function workshop(){
 main.innerHTML=`<article class="story studio">
 <section><small>JOHNNY BUILDS TO MARS · 01</small>
 <h2>A rocket of your own</h2>
 <p>“Mars is blinking at me!” Johnny whispered. “Will you draw us a ride?”</p>
 <label>Rocket name<input maxlength="22" placeholder="Comet" autocomplete="off"></label>
 <div class="tabs">${parts.map(p=>`<button>${p}</button>`).join('')}</div>
 <div class="palette">${paint.map((c,i)=>`<button style="background:${c}" aria-label="${colors[i]}" title="${colors[i]}"></button>`).join('')}</div>
 <div class="tools"><button>Paint part</button><button>Undo</button><button>Clear ink</button></div>
 </section>
 <div class="paper"><strong>✦ BLUEPRINT</strong>
 <svg viewBox="-155 -163 310 301" aria-label="Draw on your rocket" role="img"></svg>
 <span class="hint"></span></div></article>
 <nav class="build-nav"><button class="back">‹ Bookshelf</button><span class="save-note" role="status"></span><button class="action">Garage ›</button></nav>`
 const board=main.querySelector('.paper svg'),input=main.querySelector('input')
 const tabs=main.querySelectorAll('.tabs button'),swatches=main.querySelectorAll('.palette button')
 const [fill,undo,clear]=main.querySelectorAll('.tools button')
 let part=0,color=5,active=null
 const history=[]
 input.value=design.name
 input.oninput=()=>{design.name=input.value;storeDesign()}
 function redraw(){
 board.innerHTML=shipArt()
 board.querySelectorAll('.component')[part].classList.add('selected')
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===part))
 swatches.forEach((b,i)=>b.setAttribute('aria-pressed',i===color))
 main.querySelector('.hint').textContent='Draw on the '+parts[part].toLowerCase()+' or paint the part'
 undo.disabled=!history.length
 clear.disabled=!design.lines.some(l=>l.part===part)
 }
 function checkpoint(){
 history.push(JSON.stringify([design.fills,design.lines,design.built]))
 if(history.length>25)history.shift()
 design.built=false
 }
 function update(){
 redraw()
 storeDesign()
 play([440+part*110])
 }
 tabs.forEach((b,i)=>b.onclick=()=>{part=i;redraw();play([330+i*110])})
 swatches.forEach((b,i)=>b.onclick=()=>{color=i;redraw();play([490+i*50])})
 fill.onclick=()=>{checkpoint();design.fills[part]=color;update()}
 undo.onclick=()=>{[design.fills,design.lines,design.built]=JSON.parse(history.pop());update()}
 clear.onclick=()=>{checkpoint();design.lines=design.lines.filter(l=>l.part!==part);update()}
 function point(e){
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse())
 return Math.max(-143,Math.min(143,Math.round(p.x)))+','+Math.max(-150,Math.min(124,Math.round(p.y)))
 }
 board.onpointerdown=e=>{
 if(active||e.button!==0)return
 board.setPointerCapture(e.pointerId)
 checkpoint()
 const pos=point(e)
 const line={part,color,path:'M'+pos+'L'+pos}
 design.lines.push(line)
 board.insertAdjacentHTML('beforeend',ink(line))
 active={id:e.pointerId,line}
 }
 board.onpointermove=e=>{
 if(active?.id!==e.pointerId)return
 active.line.path+=' '+point(e)
 board.lastElementChild.setAttribute('d',active.line.path)
 }
 board.onlostpointercapture=e=>{
 if(active?.id===e.pointerId){active=null;update()}
 }
 main.querySelector('.back').onclick=shelf
 main.querySelector('.action').onclick=()=>turn(1)
 redraw()
 storeDesign()
 window.scrollTo(0,0)
}
function assemble(stage,action){
 const components=[...stage.querySelectorAll('.component')]
 let count=0
 function reset(){
 count=0
 components.forEach((p,i)=>p.style.transform=['translateY(40px)','translateY(-48px)','translate(150px, 20px) scale(.65)'][i])
 action.textContent='Fit the body · 1/3'
 main.querySelector('p').textContent=stories[1][1][1]
 }
 reset()
 stage.onclick=action.onclick=()=>{
 if(count===3)reset()
 const part=components[count++]
 part.style.transform='none'
 play([330*count,440*count])
 const r=stage.getBoundingClientRect()
 burst(r.left+r.width/2,r.top+r.height/2,12)
 if(count<3){
 action.textContent='Fit the '+parts[count].toLowerCase()+' · '+(count+1)+'/3'
 return
 }
 design.built=true
 storeDesign()
 award()
 action.textContent='Build again ✦'
 main.querySelector('p').textContent=shipName()+' is ready! Next stop, Mars.'
 }
}
