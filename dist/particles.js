(()=>{
const sin=Math.sin,cos=Math.cos,tau=2*Math.PI,rand=Math.random
const main=$('#stageCanvas'),scene=$('#caseCanvas')
let W,H,dpr,N,points=[],source=[],rect,mouse=[-1e3,-1e3],last=0,t=0,epoch=0,mode=-2
const img=face.querySelector('img')
function sample(){
 const scan=document.createElement('canvas');scan.width=836;scan.height=470
 const c=scan.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0,836,470)
 const d=c.getImageData(0,0,836,470).data
 source=[]
 for(let j=0;j<(mobile?50000:100000);j++){
  const u=rand()*.7+.302,v=rand()*.84
  if(v<.18&&u>.73||v<.26&&u>.76&&u<.829)continue
  const i=4*(Math.floor(v*470)*836+Math.floor(u*836))
  const brightness=Math.max(0,(d[i]*.23+d[i+1]*.62+d[i+2]*.15-93)/162)
  if(rand()<brightness*.95){
   const tone=u>.79||u>.56&&v>.63?'#ba99ff':u<.38||u>.615?'#6eddff':'#fff5ea'
   source.push([u,v,brightness,tone])
  }
 }
 needsFit=true;requestPaint()
}
function fit(){
 W=stage.offsetWidth;H=stage.offsetHeight;dpr=Math.min(devicePixelRatio,1.6)

 const box=face.getBoundingClientRect();rect={x:box.left,y:box.top-stage.getBoundingClientRect().top,w:box.width,h:box.height}
 N=mobile?6000:13000
 points=Array.from({length:N},(_,j)=>{
 const [u,v,b,tone]=source.length?source[j%source.length]:[.5,.4,0]
 let a=rand()*tau, z=(rand()-.5)*W*.44, radius=rand()**2
 return {x:rect.x+u*rect.w,y:rect.y+v*rect.h,tone,b:b,a,z,r:radius,f:rand(),s:rand(),q:rand(),j}
 })
 needsFit=false
}
let raf=0,needsFit=true,stageVisible=false,caseVisible=false
function visible(){
 return !document.hidden&&(detail>=0?caseVisible:stageVisible)
}
function wake(){
 if(!visible()){
  if(raf)cancelAnimationFrame(raf)
  raf=0
  return
 }
 if(!raf)raf=requestAnimationFrame(frame)
}
requestPaint=wake
if('IntersectionObserver' in window){
 // Watch the canvases themselves so a scrolled case study also goes idle.
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.target===main)stageVisible=entry.intersectionRatio>0
   else caseVisible=entry.intersectionRatio>0
  }
  wake()
 },{threshold:[0,0.001]})
 observer.observe(main)
 observer.observe(scene)
}else{
 const updateVisibility=()=>{
  stageVisible=scrollY<stage.offsetHeight*2
  caseVisible=project.scrollTop<stage.offsetHeight
  wake()
 }
 window.addEventListener('scroll',updateVisibility,{passive:true})
 project.addEventListener('scroll',updateVisibility,{passive:true})
 window.addEventListener('resize',updateVisibility)
 updateVisibility()
}
document.addEventListener('visibilitychange',wake)
if(img.complete&&img.naturalWidth)sample()
else img.addEventListener('load',sample,{once:true})
window.addEventListener('resize',()=>{needsFit=true;wake()})
window.addEventListener('pointermove',e=>{
 if(!visible()||reduced.matches)return
 mouse=[e.clientX,e.clientY]
},{passive:true})
document.addEventListener('pointerleave',()=>mouse=[-1e3,-1e3])
window.addEventListener('pointerup',e=>{if(e.pointerType==='touch')mouse=[-1e3,-1e3]})
reduced.onchange=()=>{lastProgress=-1;scrollState()}
function glow(c,x,y,r,col,opacity){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,col);g.addColorStop(1,col+'00')
 c.globalAlpha=opacity;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function halo(c,x,y,rad,col,alpha){
 glow(c,x,y,rad,col,.17*alpha);glow(c,x,y,rad*.28,col,.46*alpha);glow(c,x,y,rad*.09,'#ffffff',.92*alpha)
}
const colours=[['#216aff','#00dafa','#79caff','#fff'],['#8243ed','#b665ff','#debbff','#faf4ff'],['#327bb8','#85aaff','#b3dcff','#fff']]
const shades=[['#127dae','#55c8fc','#adf7ff'],['#8763ef','#b882ee','#e8cdff'],['#0ce4ff','#286bff','#aa53ff'],['#2dedd1','#42de76','#87edcf'],['#f9a246','#ff754d','#fbd88a'],['#17b390','#74df68','#cffda6'],['#3e8efa','#51c7ff','#5595f2'],['#ff8062','#fa4178','#fc556c'],['#a74ffd','#6366ee','#82dafa']]
const radius=()=>mobile?Math.min(W*.235,H*.125):Math.min(W*.152,H*.255)
function beam(c,xy,col,power,n=8){
 c.strokeStyle=col
 for(let lane=0;lane<n;lane++){
  c.beginPath()
  for(let k=0;k<=90;k++){
   const [x,y]=xy(k/90,lane)
   if(k===0)c.moveTo(x,y);else c.lineTo(x,y)
  }
  c.lineWidth=lane? .7:7;c.globalAlpha=power*(lane?.31:.12);c.stroke()
 }
}
function interlink(c,places,base,k){
 places.forEach(([x,y],id)=>{
  const [ox,oy]=id?places[0]:[W*(mobile?-.11:.08),H*(mobile?.5:1.18)]
  const size=base*(id===0?1:.46)*(featured[id]===selected?1.09:.93)
  beam(c,(v,l)=>{
   const bend=sin(v*Math.PI)
   return [ox+(x-ox)*v+(id===0?size*sin(v*4+l*.12)*.26*bend:0),oy+(y-oy)*v+size*bend*(cos(v*5+l*.09+t*.4)*.52+(l-4)*.007)]
  },colours[id][1],k*.84)
  for(let l=0;l<4;l++){
   const r=(.59+l*.16)*size
   c.strokeStyle=colours[id][l%3];c.globalAlpha=k*.49;c.lineWidth=.8;c.beginPath();c.ellipse(x,y,r,r*(.25+.07*l),sin(t*.22+l*1.7)*.61,0,tau);c.stroke()
  }
 })
}
function fibres(c,pos,start,u,pal){
 for(let j=0;j<3;j++){
  for(let first of [true,false]){
   const A=first?start:pos[j],B=first?pos[j]:pos[3]
   beam(c,(v,l)=>[A[0]+(B[0]-A[0])*v+sin(v*Math.PI)*u*.033*cos(l+t),
   A[1]+(B[1]-A[1])*v+u*sin(v*Math.PI)*((first?-1:1)*(.45+j*.18)+(l-4)*.016+sin(t+v*6)*.09)],pal[j],.87)
  }
 }
}
function home(c,k){
 const places=centres().map(([x,y])=>[x*W,y*H])
 const amp=sin(k*Math.PI),base=radius(),unit=mobile?.85:Math.max(.86,Math.min(W/1420,1.25)),range=mobile?85:145
 const mx=mouse[0],my=mouse[1]
 if(k>.25){
 interlink(c,places,base,smooth((k-.25)/.75))
 places.forEach(([x,y],i)=>halo(c,x,y,base*(i===0?1.5:.78),colours[i][0],k*(featured[i]===selected?1.4:.66)))
 }
 if(k<.7&&mx>0&&!reduced.matches){
 glow(c,mx,my,range*1.15,mx>W*.68?'#711fff':'#006fff',.20*(1-k))
 c.strokeStyle='#d3eaff';c.lineWidth=.8;c.globalAlpha=.52*(1-k);c.beginPath();c.arc(mx,my,25,0,tau);c.stroke()
 c.fillStyle='white';c.beginPath();c.arc(mx+25*cos(t),my+25*sin(t),3,0,tau);c.fill()
 }
 const tilt=mx<0?0:(mx/W-.5)*.26
 for(const p of points){
 let x=p.x,y=p.y,sz=(.55+p.s*1.18)*unit,alpha=.10+p.b*.35,shade=p.tone||'#ffffff'
 if(k>0){
 const id=p.j%10<6?0:p.j%10<8?1:2
 const dest=places[id],a=p.a+t*(.13+p.q*.13),pick=p.j%4
 const scale=base*(id===0?1:.46)*(featured[id]===selected?1.09:.93)
 let dx,dy,z=0
 if(p.f<.78){
 const lane=p.j%13,rot=lane*.72+sin(t*.18+lane)*.13,r=scale*(.5+.64*lane/12+.045*p.r+(p.q>.93?.43*p.s:0))
 const cx=r*cos(a),cy=r*sin(a),angle=.85+lane*.107+tilt
 z=cy*sin(angle)
 dx=cx*cos(rot)-cy*cos(angle)*sin(rot)
 dy=(cx*sin(rot)+cy*cos(angle)*cos(rot))*.75
 const perspective=1/(1-z/(scale*3.7))
 dx=dest[0]+dx*perspective;dy=dest[1]+dy*perspective;sz*=perspective
 }else{
 const u=(p.s+t*.042)%1,lane=p.j%6
 const orig=id===0?[W*(mobile?-.08:.08),H*(mobile?.48:1.18)]:places[0]
 dx=orig[0]+(dest[0]-orig[0])*u
 dy=orig[1]+(dest[1]-orig[1])*u+scale*sin(Math.PI*u)*(cos(u*5+lane*.28+t*.4)*.51+(p.q-.5)*(.05+.88*p.r))
 if(id===0){dx+=scale*sin(u*4+lane*.41)*.3;sz*=1+(mobile?1.1:4)*(1-u)**5}
 }
 x+=(dx-x)*k+amp*(p.z+.1*W*sin(p.a+t*.33));y+=(dy-y)*k+amp*H*(p.f-.5)*.68
 const fade=clamp((k-.35)*2)
 shade=k>p.q*.69+.21?colours[id][pick]:shade
 alpha=alpha*(1-fade)+fade*(.25+.7*p.q)*(.78+.22*sin(p.a*5+t*2))
 }
 const rx=x-mx,ry=y-my,dist=rx*rx+ry*ry
 if(dist<range*range&&!reduced.matches){
 const push=(1-dist/(range*range))**2
 x+=rx*push*1.3;y+=ry*push*1.3;alpha+=push*.6
 }
 if(k<1){x+=(1-k)*sin(p.a+t*.72)*(.85+4*p.r);y+=(1-k)*cos(p.a+t*.6)*(1+3*p.s);alpha*=.73+sin(p.a+t)*.27}
 c.fillStyle=shade;c.globalAlpha=Math.min(1,alpha);c.fillRect(x,y,sz,sz)
 }
}
function exhibit(c,i){
 const pos=cubes().map(([x,y])=>[x*W,y*H]),start=[W*(mobile?.03:.35),H*(mobile?.446:.84)]
 const u=radius(),pal=shades[i],tilt=mouse[0]<0?0:(mouse[0]/W-.5)*.55
 const sz0=mobile?.9:1.3
 fibres(c,pos,start,u,pal)
 pos.forEach(([x,y],j)=>halo(c,x,y,u*(j===0?.76:.56),pal[j%3],1))
 halo(c,start[0],start[1],u*.54,pal[0],1)
 for(const p of points){
 const j=p.j%3,[cx,cy]=pos[j],size=u*[.47,.34,.24][j],a=t*.17+.6+j*.4+tilt
 let x=0,y=0,z=0,s=sz0*(.55+.95*p.s)
 if(p.f<.54){
  const group=Math.floor(p.j/3)%3,angle=p.a+t*.42
  if(i===2||i===0||i===8){
   let val=p.s*2-1,fx=p.q<.5?-1:1,fy=p.r<.25?-1:1
   if(p.f<.18){fy=p.r*2-1;s*=.72}
   x=group===0?val:group===1?fx:fy;y=group===1?val:group===0?fy:fx;z=group===2?val:group===0?fx:fy
   if(i===0)y*=.28
  }else if(i===1||i===4||i===6){
   x=p.s*2-1;y=(Math.floor(p.q*15)-7)/7;z=(Math.floor(p.r*3)-1)*.42
  }else{
   const height=cos(angle),w=sin(angle)*(.35+p.q*.65)
   x=w*cos(p.a*3);y=height;z=w*sin(p.a*3)
   if(i===5){x+=height*.5;z*=.35}
  }
  if(p.f<.085){x=.52*cos(angle);y=.48*sin(angle)*cos(p.j);z=.45*sin(angle)*sin(p.j)}
  const X=x*cos(a)+z*sin(a),Z=z*cos(a)-x*sin(a),Y=y*cos(.28)+Z*sin(.28),D=1/(1+(Z*cos(.28)-y*sin(.28))*.083)
  x=cx+X*size*D;y=cy+Y*size*D
 }else{
  const l=(p.s+ t*.08)%1,first=l<.5,v=first?2*l:(l-.5)*2
  const A=first?start:pos[j],B=first?pos[j]:pos[3]
  const bend=sin(v*Math.PI),tube=(p.j%7-3)*.027+(p.r-.3)*(.19+(p.q>.9?.64:0))
  x=A[0]+(B[0]-A[0])*v+u*bend*.08*cos(p.a+t)
  y=A[1]+(B[1]-A[1])*v+u*bend*((first?-1:1)*(.45+j*.18)+tube+sin(t+v*6)*.09)
 }
 c.globalAlpha=.27+.72*p.q;c.fillStyle=p.q>.88?'#effaff':pal[j];c.fillRect(x,y,s,s)
 }
}
function frame(now){
 raf=0
 if(!visible())return
 if(!reduced.matches){
  raf=requestAnimationFrame(frame)
  if(!needsFit&&mode===detail&&now-last<(mobile?40:30))return
 }
 if(needsFit)fit()
 if(mode!==detail){mode=detail;epoch=now}
 last=now;t=reduced.matches?0:(now-epoch)/1000
 const canvas=detail>=0?scene:main
 const width=Math.round(W*dpr),height=Math.round(H*dpr)
 if(canvas.width!==width||canvas.height!==height){
  canvas.width=width;canvas.height=height
 }
 const c=canvas.getContext('2d')
 c.setTransform(dpr,0,0,dpr,0,0)
 c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter'
 if(detail>=0)exhibit(c,sceneIds[detail]);else if(source.length||progress===1)home(c,progress)
}
})()
