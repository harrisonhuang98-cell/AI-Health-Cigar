const svg=(body,w=360,h=480,fit='meet')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid ${fit}" aria-hidden="true">${body}</svg>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const group=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${b}</g>`
function stars(w,h,n){
 let seed=145,rand=()=> (seed=seed*16807%2147483647)/2147483647
 return Array.from({length:n},(_,i)=>{
 let x=rand()*w,y=rand()*h,c=['#fff','#ffe567','#aefaff','#f999ff'][i%4]
 return i%5?dot(x,y,.4+rand()*1.45,c):group(x,y,.25+rand()*.8,0,`<path fill="${c}" d="M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12"/>`)
 }).join('')
}
const grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
function planet(a,b,ring=false){
 return dot(0,0,100,a)+`<path fill="${b}" d="M-98 20Q0 102 91-41A100 100 0 0 1-98 20"/>`+
 (ring?`<path d="M-97-17C-300 44 300 44 97-17" fill="none" stroke="#ffc675" stroke-width="15"/><path d="M-81-48Q5-19 83-48" stroke="${b}" stroke-width="14" fill="none"/>`:dot(-42,-37,19,b)+dot(-8,-58,9,b)+dot(51,2,15,b))
}
const boy=`<g stroke="#18245c" stroke-width="5" stroke-linejoin="round">
<rect x="-55" y="27" width="104" height="85" rx="18" fill="#7d97d3"/>
<path d="M-19 97l-32 37M17 96l30 32M-29 72Q-69 92-86 54M30 69Q73 73 85 24" stroke-width="34" fill="none" stroke-linecap="round"/>
<path d="M-19 97l-32 37M17 96l30 32M-29 72Q-69 92-86 54M30 69Q73 73 85 24" stroke="white" stroke-width="24" fill="none" stroke-linecap="round"/>
<g fill="#ff693f"><rect x="-74" y="125" width="38" height="24" rx="11"/><rect x="34" y="119" width="38" height="24" rx="11"/>${dot(-87,51,15,'#ff7846')+dot(86,23,15,'#ff7846')}</g>
<rect x="-37" y="34" width="74" height="79" rx="24" fill="white"/><rect x="-22" y="71" width="44" height="25" rx="6" fill="#5083f0"/>
${dot(-10,83,5,'#ffdf41')+dot(8,83,5,'#75ffed')+dot(0,-3,72,'#fff')+dot(0,0,60,'#30346d')}
<ellipse cy="8" rx="49" ry="43" fill="#ffb678"/>
<path fill="#582c30" d="M-50 12Q-60-48-6-45Q43-50 51 6Q28 1 23-24Q9-1-27-6L-20-17Q-33-3-50 12Z"/>
<g stroke="none">${[-1,1].map(k=>dot(k*20,10,6,'#311b39')+dot(k*20-1,8,2,'white')+dot(k*32,21,6,'#ff8269')).join('')}
<path d="M-15 23Q0 27 15 23Q0 54-15 23" fill="#51223e"/><path d="M-8 33Q0 27 8 33Q0 42-8 33" fill="#ff6374"/>
<path d="M-47-23Q-38-41-19-46" fill="none" stroke="white" opacity=".68" stroke-width="10" stroke-linecap="round"/></g></g>`
const rocket=`<g stroke="#52204c" stroke-width="5" stroke-linejoin="round">
<path d="M-32 75Q-40 123 0 190Q42 115 32 75" fill="#ff8928"/><path d="M-18 74L0 153 18 74" fill="#fff469" stroke="none"/>
<path d="M-37 0Q-92 20-87 99L-32 62H32L87 99Q92 20 37 0" fill="#ff4052"/>
<path d="M0-134Q-86-56-39 76H39Q86-56 0-134" fill="ivory"/>
<path d="M0-134Q28-109 40-70Q0-55-40-70Q-25-112 0-134M-44 53H44L36 81H-36Z" fill="#ff4353"/>
${dot(0,-10,34,'#ffc63b')+dot(0,-10,25,'#26cbee')}
<path d="M-15-10Q-14-23 0-25" stroke="white" fill="none" stroke-linecap="round" stroke-width="7"/></g>`
function cover(m){
 let id='cover'+m
 let title=(word,y,size,color)=>`<text x="190" y="${y}" text-anchor="middle" fill="${color}" stroke="${color}" stroke-width="3" font-family="Arial Black,Arial,sans-serif" font-weight="1000" font-size="${size}" letter-spacing="-2" style="filter:drop-shadow(0px 5px #331852)">${word}</text>`
 return svg(grad(id,m?'#7f1859':'#18137d',m?'#ff7743':'#16c7fa')+`<rect width="360" height="480" fill="url(#${id})"/>`+stars(360,440,86)+
 title('Johnny',80,76,'#fffbea')+title(m?'BUILDS TO':'TO THE',125,31,'#fffbea')+title(m?'MARS':'MOON',205,90,'#ffe24e')+
 group(190,660,2.75,0,planet(m?'#ff9e53':'#e3f2ff',m?'#ed593c':'#9db9ed'))+
 (m?group(77,273,.28,-20,planet('#ffda58','#ff8845',true))+group(203,320,.81,30,rocket):group(303,263,.23,-22,planet('#ff8eb4','#be4cda',true))+group(177,301,.87,-16,boy))+
 dot(308,432,28,'#372060')+dot(308,428,28,'#ffe353')+'<path d="M296 428h24m-10-10 10 10-10 10" stroke="#29194f" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
}
sky.innerHTML=svg(grad('hill','#6c4dc5','#292067')+stars(1440,900,340)+
 group(64,310,.86,-24,planet('#fc93cc','#b652be',true))+group(1390,590,1.06,22,planet('#56e1ec','#347ac6'))+
 '<path d="M1100 165l180-65-171 74M120 635l126-50-118 58" fill="#aca0ff" opacity=".5"/>'+
 dot(1105,170,6,'#fff')+dot(124,640,5,'white')+
 '<path d="M0 742Q180 732 365 902H1040Q1280 740 1440 782V910H0" fill="url(#hill)" stroke="#9781ec" stroke-width="5"/><g fill="#37257e" stroke="#8461dc" stroke-width="5"><ellipse cx="100" cy="812" rx="65" ry="19" transform="rotate(12 100 812)"/><ellipse cx="236" cy="873" rx="34" ry="12"/><ellipse cx="1310" cy="860" rx="81" ry="22" transform="rotate(-12 1310 860)"/></g>',1440,900,'slice')
