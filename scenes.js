const $=s=>document.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const categories=[...document.querySelectorAll('.categories button')];
let scene='cube',paused=motion.matches,visible=false,t=0,spin=0,pitch=0,zoom=1,drag=null,frame=0,last=0;
let desiredSpin=0,desiredPitch=0,selected=-1;
const projectSources = {
 cube: 'https://github.com/Wasaykhz/RUBIK-CUBE-GAME',
 web: 'https://github.com/Wasaykhz/portfolio'
};
const certificates = {
 imlc: 'IMLC-2026-Certificate.pdf',
 cup: 'Coders-Cup-2026-Certificate.pdf'
};
function select(button,item){
 for(const b of $('#items').children)b.setAttribute('aria-pressed',b===button);
 if(scene!==item[2]){
   zoom=motion.matches||paused?1:.48;
   desiredSpin=desiredPitch=spin=pitch=0;
 }
 scene=item[2];canvas.setAttribute('aria-label',item[0]+' — draggable 3D illustration');
 const caption = $('#caption');
 caption.textContent = item[1];
 const certificate = certificates[scene];
 if (certificate || projectSources[scene]) {
   const source = document.createElement('a');
   source.href = certificate || projectSources[scene];
   source.className = 'pill';
   if (certificate) {
     source.textContent = 'View Certificate ↗';
     source.target = '_blank';
     source.rel = 'noopener';
     source.setAttribute('aria-label', 'View Certificate for ' + item[0] + ' (PDF, opens in a new tab)');
   } else {
     source.textContent = 'View source on GitHub ↗';
     source.setAttribute('aria-label', 'View source on GitHub for ' + item[0]);
   }
   source.style.marginTop = '1rem';
   caption.append(document.createElement('br'), source);
 }
 requestPaint();
}
function category(index){
 if(index===selected){select($("#items").firstElementChild,content[index][0]);return}
 selected=index;
 categories.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 $('#items').replaceChildren();
 content[index].forEach((item,i)=>{
   const b=document.createElement('button'),p=document.createElement('span');
   p.className='ink-label';p.textContent=item[0];b.append(p);b.setAttribute('aria-pressed','false');
   function origin(e){const box=p.getBoundingClientRect();p.style.setProperty('--entry',Math.max(0,Math.min(100,(e.clientX-box.left)*100/box.width))+'%')}
   // Keep the certificate link in place while the pointer crosses the other awards.
   b.onpointerenter=e=>{origin(e);if(index!==2&&e.pointerType==='mouse'&&!e.buttons)select(b,item)};
   b.onpointerdown=origin;
   b.onfocus=()=>{if(b.matches(':focus-visible'))select(b,item)};
   b.onclick=()=>select(b,item);
   $('#items').append(b);if(!i)select(b,item)
 })
}
categories.forEach((b,i)=>b.onclick=()=>category(i));
function navCategory(){
 if(location.hash==='#skills')category(1);
 else if(location.hash==='#achievements')category(2);
 else if(location.hash==='#work')category(0)
}
window.addEventListener('hashchange',navCategory);
for(const link of document.querySelectorAll('a[href="#work"],a[href="#skills"]')){
 link.onclick=()=>category(link.hash==='#skills'?1:0)
}
function requestPaint(){
 if(!visible||document.hidden)return;
 if(paused){
   cancelAnimationFrame(frame);frame=0;spin=desiredSpin;pitch=desiredPitch;zoom=1;render();return
 }
 if(!frame)frame=requestAnimationFrame(loop);
}
function render(){
 yaw=spin+(scene==='cube'||scene==='web'?-.57:-.27)+.32*sin(t*.75)+(1-zoom)*1.5;
 tilt=pitch+(scene==='chip'?-.74:scene==='cube'?-.39:-.19);
 const scale=canvas.width/500;
 ctx.setTransform(scale,0,0,scale,canvas.width*.5,canvas.height*.46);
 ctx.clearRect(-251,-220,502,462);
 for(let i=0;i<8;i++){ctx.beginPath();ctx.ellipse(0,158,70+i*20+8*sin(t-i),9+i*3,0,0,tau);ctx.strokeStyle='rgba(255,98,42,'+(.11+.07*sin(t*2-i))+')';ctx.lineWidth=.75;ctx.stroke()}
 queue=[];build();queue.sort((a,b)=>a[0]-b[0]);ctx.save();ctx.translate(0,6*sin(t*1.4));for(let [,paint] of queue)paint();ctx.restore();
}
function loop(now){
 frame=0;
 if(!visible||document.hidden)return;
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!drag)t+=dt;
 const ease=paused||motion.matches||drag?1:1-Math.exp(-dt*17);
 spin+=(desiredSpin-spin)*ease;pitch+=(desiredPitch-pitch)*ease;
 zoom+=(1-zoom)*(1-Math.exp(-dt*12));if(zoom>.999)zoom=1;
 render();
 if(!drag)requestPaint()
}
function label(){
 $('#pause').textContent=paused?'Play motion':'Pause motion';
 document.documentElement.classList.toggle('still',paused);
 if(paused){zoom=1;$('.art').style.removeProperty('--angle')}
 requestPaint()
}
$('#pause').onclick=()=>{paused=!paused;label()};label();
motion.addEventListener('change',()=>{paused=motion.matches;label()});
$('#turn').onclick=()=>{desiredSpin+=Math.PI/4;requestPaint()};
canvas.onpointerdown=e=>{
 if(e.button!==0||drag)return;
 try{canvas.setPointerCapture(e.pointerId)}catch(error){if(error.name!=='NotFoundError')throw error}
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,s:spin,p:pitch,scale:Math.PI*1.8/canvas.clientWidth};
 desiredSpin=spin;desiredPitch=pitch
};
canvas.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 desiredSpin=drag.s+(e.clientX-drag.x)*drag.scale;
 desiredPitch=drag.p-(e.clientY-drag.y)*drag.scale;
 requestPaint()
};
function release(e){if(drag&&(!e||drag.id===e.pointerId)){drag=null;requestPaint()}}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release;
window.addEventListener('blur',()=>release());
function resize(){
 const width=Math.min(1200,Math.round(canvas.clientWidth*Math.min(devicePixelRatio||1,2)));
 if(width>0&&canvas.width!==width){canvas.width=width;canvas.height=Math.round(width*.86)}
 requestPaint()
}
new ResizeObserver(resize).observe(canvas);
window.addEventListener('resize',resize,{passive:true});
function visibility(){
 if(!visible||document.hidden){cancelAnimationFrame(frame);frame=0;drag=null}
 else{last=performance.now();requestPaint()}
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visibility()}).observe(canvas);
document.addEventListener('visibilitychange',visibility);
category(location.hash==='#achievements'?2:location.hash==='#skills'?1:0);
$('.hero').onpointermove=e=>{if(!motion.matches&&!paused&&e.pointerType==='mouse')$('.art').style.setProperty('--angle',(e.clientX/innerWidth-.5)*24+'deg')};
