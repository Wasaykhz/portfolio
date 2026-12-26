// A short history of the actual mouse path forms a ribbon. Its neck recedes
// faster than the beads at its tail, leaving a few drops as it pulls apart.
(() => {
  const fine = matchMedia('(any-pointer: fine)');
  const svgNS = 'http://www.w3.org/2000/svg';
  function layer(name) {
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', name);
    svg.setAttribute('focusable','false');
    const path = document.createElementNS(svgNS,'path');
    svg.append(path);
    svg.setAttribute('hidden','');
    document.body.append(svg);
    return path;
  }
  const layers = [layer('flow-layer'),layer('flow-layer tint')];
  const points = [], drops = [];
  const clamp = n => Math.max(0,Math.min(1,n));
  function ease(n){n=clamp(n);return n*n*(3-2*n)}
  const round = n => Math.round(n*10)/10;
  let last, distance = 0, nextDrop = 72, frameId = 0, speed = 0;
  function reset(){
    cancelAnimationFrame(frameId);
    frameId=0;last=null;points.length=drops.length=0;
    distance=speed=0;nextDrop=72;
    for(const path of layers){
      path.parentNode.setAttribute('hidden','');
      path.removeAttribute('d');
    }
  }
  function add(x,y,time,width){
    if(last && time-last.time>320){points.length=0;last=null;speed=0}
    if(!last){
      last={x,y,time,width};points.push({...last,d:distance,speed:0});return
    }
    const dx=x-last.x,dy=y-last.y,length=Math.hypot(dx,dy);
    if(length<.65)return;
    const dt=Math.max(1,time-last.time);
    const velocity=Math.min(2.6,length/dt);
    speed+=(velocity-speed)*(1-Math.exp(-dt/40));
    // Keep fast movements continuous even on browsers with sparse events.
    const pieces=Math.ceil(length/4);
    for(let i=1;i<=pieces;i++){
      const f=i/pieces;
      distance+=length/pieces;
      const p={x:last.x+dx*f,y:last.y+dy*f,time:last.time+dt*f,
        width:last.width+(width-last.width)*f,d:distance,speed};
      points.push(p);
      if(distance>=nextDrop){
        const phase=Math.sin(distance*.123);
        nextDrop=distance+65+31*(1+phase);
        if(speed>.28&&width>.7){
          const side=Math.sin(distance*.051)>0?1:-1;
          const push=side*(10+6*Math.abs(phase));
          drops.push({x:p.x,y:p.y,time:p.time,r:2.6+1.9*Math.abs(phase),
            vx:(dx*6-dy*push)/length,vy:(dy*6+dx*push)/length})
        }
      }
    }
    last={x,y,time,width};
    while(points.length>2&&(points.length>150||distance-points[0].d>340))points.shift()
  }
  // Clockwise subpaths form one filled silhouette, including at sharp bends.
  function bead(x,y,r){
    if(r<.35)return '';
    r=round(r);
    return 'M'+round(x-r)+' '+round(y)+'a'+r+' '+r+' 0 1 1 '+2*r+' 0a'+r+' '+r+' 0 1 1 '+(-2*r)+' 0Z';
  }
  function draw(now){
    frameId=0;
    if(!last||paused||motion.matches||!fine.matches||document.hidden){reset();return}
    const idle=Math.max(0,now-last.time);
    if(idle>=740){reset();return}
    const span=215+Math.min(115,speed*92);
    const reach=135+Math.min(146,speed*105);
    const maxAge=span*(1-ease((idle-20)/310)*.43);
    const fade=1-ease((idle-180)/535);
    let ink='',prev=null;
    for(let i=0;i<points.length;i++){
      const p=points[i],age=Math.max(0,now-p.time);
      const u=Math.max(age/maxAge,(distance-p.d)/reach);
      if(u>=1)continue;
      const before=points[Math.max(0,i-1)],after=points[Math.min(points.length-1,i+1)];
      const blur=.24*ease(u*5);
      const dx=after.x-before.x,dy=after.y-before.y;
      const len=Math.hypot(dx,dy)||1;
      const wave=Math.sin(p.d*.046-age*.011);
      const drift=u*(3.6*wave+1.7*Math.sin(p.d*.093+age*.01));
      const x=p.x+blur*(before.x+after.x-2*p.x)-dy/len*drift;
      const y=p.y+blur*(before.y+after.y-2*p.y)+dx/len*drift;
      const tip=1-ease((distance-p.d)/37);
      const taper=1-ease((u-.44)/.56);
      const neck=1-.68*ease((u-.69)/.21);
      const radius=(10.8+Math.min(3,p.speed*1.9)+tip*2.4+wave*1.2)*p.width*taper*neck;
      if(radius<.42)continue;
      if(prev){
        const vx=x-prev.x,vy=y-prev.y,d=Math.hypot(vx,vy)||1;
        const nx=vy/d,ny=-vx/d;
        const pt=(a,b,r)=>round(a+nx*r)+' '+round(b+ny*r);
        ink+='M'+pt(prev.x,prev.y,prev.radius)+'L'+pt(x,y,radius)+' '+pt(x,y,-radius)+' '+pt(prev.x,prev.y,-prev.radius)+'Z'
      }
      ink+=bead(x,y,radius);
      prev={x,y,radius}
    }
    // Surface tension rounds the leading pool before it evaporates.
    ink+=bead(last.x,last.y,(12.5+Math.min(speed*2,3))*last.width*fade);
    while(drops.length&&now-drops[0].time>555)drops.shift();
    for(const drop of drops){
      const life=clamp((now-drop.time)/555),drift=1-(1-life)**3;
      ink+=bead(drop.x+drop.vx*drift,drop.y+drop.vy*drift,drop.r*(1-ease((life-.34)/.66)))
    }
    if(!ink){reset();return}
    for(const path of layers){
      path.setAttribute('d',ink);
      path.parentNode.removeAttribute('hidden');
    }
    frameId=requestAnimationFrame(draw)
  }
  function move(event){
    if(event.pointerType!=='mouse'||!fine.matches||motion.matches||paused||event.buttons){
      if(last)reset();
      return
    }
    const target=event.target;
    const width=target.closest('canvas,#items button')?0:target.closest('a,button') ? .53 : 1;
    const coalesced=event.getCoalescedEvents?.();
    const samples=coalesced?.length?coalesced:[event];
    const now=performance.now(),end=samples[samples.length-1].timeStamp;
    for(const sample of samples){
      add(sample.clientX,sample.clientY,now-Math.min(80,end-sample.timeStamp),width)
    }
    if(!frameId)frameId=requestAnimationFrame(draw)
  }
  document.addEventListener('pointermove',move,{passive:true});
  for(const type of ['pointerleave','pointerdown','keydown','visibilitychange'])document.addEventListener(type,reset);
  for(const type of ['blur','resize','scroll'])window.addEventListener(type,reset,{passive:true})
})();
