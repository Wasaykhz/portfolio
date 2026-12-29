const content=[
[['3D Rubik’s Cube','I led a team of three building a cube game in C with raylib at FAST. Every turn has to update the neighbouring faces as well as the face you rotate.','cube'],
['Personal portfolio','This site pairs HTML and CSS with a small JavaScript renderer. Drag a scene to change its angle, or use Rotate to step around it.','web']],
[['C, C++ & Python','I use C for graphics and puzzle logic, practise programming in C++, and work with collections and data in Python.','chip'],
['AI fundamentals','At FAST-NUCES Karachi, I’m studying artificial intelligence. I’m interested in how simple operations on data combine to produce a prediction.','net'],
['MySQL & Access','I work with relational databases in MySQL and Microsoft Access, organising records into tables and writing queries to connect them.','database'],
['NumPy & pandas','To solve complex data problems, I use pandas to clean and combine datasets and NumPy to compare values across arrays.','bars'],
['Communication & teamwork','I’ve presented science projects to judges, led a programming team and represented classmates in conversations with school staff.','sound']],
[['IMLC 2026','Advanced past the Qualification Round of the International Machine Learning Competition (IMLC), an academic contest centered on machine learning theory, mathematics, and research analysis. Currently competing in the Pre-Final Round.','imlc'],
['Coders Cup K26','I reached the final and placed 13th in my first competitive programming contest.','cup'],
['Science exhibitions','I presented prototypes twice at Gambat Institute of Medical Sciences. My carbon dioxide production project earned second place at a regional science competition.','co2'],
['Class representative','For four years at Mazhar Muslim School and College, I coordinated class schedules, helped organise student events and represented my classmates.','team']]];
const C='#ff6029',W='#fff1dc',D='#35353d',B='#18191e',G='#909198',tau=Math.PI*2,{cos,sin}=Math;
let queue=[],yaw,tilt;
function point([x,y,z]){
 const a=x*cos(yaw)+z*sin(yaw),d=z*cos(yaw)-x*sin(yaw),b=y*cos(tilt)-d*sin(tilt),f=d*cos(tilt)+y*sin(tilt),k=zoom*.89*850/(850-f);
 return [a*k,b*k,f,k]
}
function path(points){ctx.beginPath();for(let p of points)ctx.lineTo(p[0],p[1])}
function face(vertices,color,shade=0,p=vertices.map(point)){
 queue.push([p.reduce((s,v)=>s+v[2],0)/p.length,()=>{path(p);ctx.closePath();ctx.fillStyle=color;ctx.fill();if(shade){ctx.fillStyle='rgba(0,0,0,'+shade+')';ctx.fill()}ctx.strokeStyle='#100f14';ctx.lineWidth=1.1;ctx.stroke()}])
}

const sides=[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6]];
const tones=[.12,.03,.26,.19,0,.42];
function box(x,y,z,w,h,d,c){
 const v=Array.from({length:8},(_,i)=>[x+(i&1?w:-w)/2,y+(i&2?h:-h)/2,z+(i&4?d:-d)/2]);
 const projected=v.map(point);
 sides.forEach((ids,i)=>{
   const a=projected[ids[0]],b=projected[ids[1]],q=projected[ids[2]];
   const cross=(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]);
   if((i===1||i===3||i===4)?cross>0:cross<0)
     face(ids.map(j=>v[j]),Array.isArray(c)?c[i]:c,tones[i],ids.map(j=>projected[j]))
 })
}
function rod(a,b,c,w){
 const p=point(a),q=point(b);queue.push([(p[2]+q[2])/2,()=>{path([p,q]);ctx.strokeStyle=c;ctx.lineWidth=w*zoom;ctx.lineCap='round';ctx.stroke()}])
}
function orb(v,r,c){
 const p=point(v);queue.push([p[2]+r*.65,()=>{const [x,y]=p,s=r*p[3],g=ctx.createRadialGradient(x-s*.35,y-s*.5,s*.02,x,y,s);g.addColorStop(0,'#fff');g.addColorStop(.28,c);g.addColorStop(.82,c);g.addColorStop(1,'#201711');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,s,0,tau);ctx.fill()}])
}
function database(){
 // Sort each tier as a unit so its top stays above its curved wall.
 for(let level=-1;level<=1;level++){
   const y=level*(89+5*sin(t*1.5)),start=queue.length;
   const rim=h=>Array.from({length:40},(_,i)=>[116*cos(i*tau/40),y+h,116*sin(i*tau/40)]);
   const top=rim(-34),bottom=rim(34);
   for(let i=0;i<top.length;i++){
     const j=(i+1)%top.length;
     face([top[i],top[j],bottom[j],bottom[i]],level===0?C:D,.18+.17*cos((i+.5)*tau/40+yaw));
   }
   for(let i=-1;i<=1;i++){
     orb([120*sin(i*.19),y,120*cos(i*.19)],6,i===1&&level!==0?C:W);
   }
   const eyeY=850*sin(tilt);
   if(eyeY<y-34||eyeY>y+34){
     face(eyeY<y?top:bottom,level===0?'#ff946b':'#686973');
     queue[queue.length-1][0]+=200;
   }
   for(let i=start;i<queue.length;i++)queue[i][0]+=level*Math.sign(sin(tilt))*500;
 }
}
function classification(){
 // Two clusters separated by a dashed boundary, as on the IMLC certificate.
 for(const side of [-1,1]){
   rod([side*143,-143,0],[side*143,143,0],G,5);
   rod([-143,side*143,0],[143,side*143,0],G,5);
   const samples=[[94,92,18],[13,102,-18],[96,24,18],[38,43,-14],[103,-43,0]];
   samples.forEach(([x,y,z],i)=>orb([side*x,side*y,side*z+8*sin(t+i)],17,side<0?W:C));
 }
 for(let i=-120;i<120;i+=32)rod([i,-i,0],[i+15,-i-15,0],W,5);
}
function build(){
 if(scene==='database')database();
 if(scene==='imlc')classification();
 if(scene==='cube'){
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
 const gap=78+4*(1+sin(t*1.5));box(i*gap,j*gap,k*gap,75,75,75,['#cd3530',C,'#16bc88','#4279fc',W,'#ffca39'])
 }}

 if(scene==='web'){
   // Keep each window and its front decoration together as the panels orbit.
   const facing=cos(yaw)*cos(tilt);
   for(let i=0;i<3;i++){
     const z=(i-1)*85,u=18*sin(t+i*2),start=queue.length;
     box(0,u,z,312,198,9,i===2?D:B);
     const surface=queue.length;
     if(facing*850>z+4.5){
       for(let k=0;k<3;k++)orb([-136+k*13,u-81,z+6],4,k?W:C);
       for(let j=0;j<5;j++)box(-69,u-35+j*19,z+8,j===0?113:86,j?5:14,3,j===4?C:W);
       orb([79,u+8,z+10],50,C)
     }
     for(let j=start;j<queue.length;j++)queue[j][0]+=(facing>=0?i:2-i)*1000+(j>=surface?400:0)
   }
 }
 if(scene==='chip'){
 for(let i=0;i<11;i++)for(let s of [-1,1]){box(s*138,18,i*22-110,55,9,10,W);box(i*22-110,18,s*138,10,9,55,W)}
 box(0,10,0,256,40,256,D);box(0,-20,0,188,20,188,B);
 const base=queue;queue=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)box(i*32,-38-10*sin(t*2+i+j),j*32,27,16,27,i===j?W:C);if(sin(tilt)<-.04)for(const part of queue)part[0]+=300;else if(sin(tilt)>.04)for(const part of queue)part[0]-=300;queue.push(...base)
 }
 if(scene==='net'||scene==='team'){
 const layers=scene==='net'?[4,6,4,2]:[2,3,2],nodes=layers.map((n,i)=>Array.from({length:n},(_,j)=>[(i-(layers.length-1)/2)*116,(j-(n-1)/2)*(scene==='net'?52:94),40*sin(t+i+j)]));
 nodes.forEach((arr,i)=>arr.forEach((v,j)=>{orb(v,scene==='net'?14:27,(j+i)%2?C:W);if(i)for(const a of nodes[i-1]){rod(a,v,'#ac9d9077',1.5);if(j===i-1)orb(v.map((x,k)=>a[k]+(x-a[k])*(t%1)),5,C)}}))
 }
 if(scene==='bars'||scene==='sound'){
 const n=scene==='bars'?7:19;
 for(let i=0;i<n;i++){const h=n===7?54+i*26+35*sin(t*2+i):35+180*Math.abs(sin(i*.52+t))*sin(Math.PI*i/n);box((i-(n-1)/2)*(350/n),n===7?115-h/2:0,0,300/n,h,55,i%3?C:W)}
 }
 if(scene==='cup'){
 box(0,137,0,152,38,118,D);box(0,111,0,104,15,90,W);box(0,70,0,28,85,28,C);
 for(let s of [-1,1])for(let i=0;i<16;i++){let pos=j=>[s*(81-j*2.2+84*sin(j*Math.PI/16)),-108+j*6.3,0];rod(pos(i),pos(i+1),C,13)}
 for(let i=0;i<32;i++){let p=(j,r,y)=>[cos(j*tau/32)*r,y,sin(j*tau/32)*r];
 for(const [a,b,r,u] of [[-134,-119,109,109],[-119,-36,102,85],[-36,33,85,18]])face([p(i,r,a),p(i+1,r,a),p(i+1,u,b),p(i,u,b)],a===-134?W:C,.19+.19*cos(i*.196+yaw))}
 }
 if(scene==='co2'){
 for(let s of [-1,1]){orb([s*128,0,0],57,C);for(let y of [-10,10])rod([0,y,0],[s*128,y,0],W,8)}orb([0,0,0],54,G)
 }}
