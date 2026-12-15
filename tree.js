'use strict';

const field = document.querySelector('#field');
const scene = document.querySelector('#scene');
const identity = document.querySelector('#identity');
const identityLinks = document.querySelector('#identity-links');
const world = document.querySelector('#world');
const tree = document.querySelector('#tree');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
const camera = {x:0, y:0};
let scale = 1;
let baseY = 0;
let flight = null;
let frame = 0;
let drag = null;
let returnView = {x:0,y:0};

function place(element,x,y) {
  element.style.left=x+'px';
  element.style.top=y+'px';
}
const limbs = {};

function sceneScale() {
  return Math.max(.34,Math.min(innerWidth/1188,innerHeight/660,1.65));
}

const grainPitch=Math.max(2.15,1.25/sceneScale());

function mountLitPlant(plant,canvas,rayLength) {

  const {material,pitch}=plant;
  const drawPlant=plant.mount(canvas);
  const slope=.27/.39;
  const rays=new Map();
  for(const layer of material) {
    for(const cell of layer.values()) {
      const u=cell.x+Math.round(cell.y*slope);
      let ray=rays.get(u);
      if(!ray) {
        ray={edge:cell,crown:cell,thickness:0};
        rays.set(u,ray);
      }
      if(cell.y>ray.edge.y)ray.edge=cell;
      if(cell.y<ray.crown.y)ray.crown=cell;
      ray.thickness++;
    }
  }
  const reach=Math.ceil(rayLength/pitch);
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  for(const [u,ray] of rays) {
    const {edge,crown,thickness}=ray;
    const density=Math.min(1,thickness/12);
    const gaps=.16*Math.sin(u*.37+2*Math.sin(u*.082))+.12*Math.sin(u*.69)+.09*Math.cos(u*.17);
    const dappling=clamp(.66+gaps+.035*(crown.shade-4),.24,1);
    ray.length=reach*(.25+.75*density)*dappling;
    ray.strength=(.24+.76*density)*dappling;
    ray.phase=crown.band*2*Math.PI/128;
    left=Math.min(left,edge.x-Math.ceil(ray.length*slope)-2);
    top=Math.min(top,edge.y-2);
    right=Math.max(right,edge.x+3);
    bottom=Math.max(bottom,edge.y+Math.ceil(ray.length)+3);
  }
  const shade=document.createElement('canvas');
  shade.className='branch branch-light';
  shade.setAttribute('aria-hidden','true');
  shade.width=right-left;
  shade.height=bottom-top;
  place(shade,left*pitch,top*pitch);
  shade.style.width=shade.width*pitch+'px';
  shade.style.height=shade.height*pitch+'px';
  canvas.parentElement.prepend(shade);
  const ctx=shade.getContext('2d');
  const image=ctx.createImageData(shade.width,shade.height);
  const pixels=image.data;
  return (progress,time,still)=>{
    drawPlant(progress,time,still);
    pixels.fill(0);
    for(const [u,{edge,crown,phase,length,strength}] of rays) {
      const growth=clamp((progress-edge.birth)*12,0,1);
      if(!growth)continue;
      const light=Math.sin(time*1.35+phase)+.27*Math.sin(time*.73-phase);
      const sun=clamp((light+.2)*.85,0,1)*(crown.kind?1:.4);
      for(let d=0;d<length;d++) {
        const y=edge.y+d,x=u-Math.round(y*slope);
        const i=((y-top)*shade.width+x-left)*4;
        const fade=1-d/length;
        pixels[i]=69+146*sun;
        pixels[i+1]=78+117*sun;
        pixels[i+2]=55+23*sun;
        pixels[i+3]=growth*strength*fade*fade*(32+14*sun+18*Math.exp(-d*.45));
      }
    }
    ctx.putImageData(image,0,0);
  };
}
function limb(id, seed, options) {
  const canvas=document.createElement('canvas');
  canvas.className='branch';canvas.setAttribute('aria-hidden','true');tree.append(canvas);
  const plant=new TreeArt.Plant(seed,grainPitch).branch(options);
  const draw=mountLitPlant(plant,canvas,140);
  return limbs[id]={draw,progress:0,target:0,nodes:[],canvas};
}
limb('root',114,{
  spine:[[-40,123],[13,85],[65,56],[128,44],[209,46],[253,66],[311,98],[390,118],
    [461,134],[518,121],[596,89],[681,83],[753,94],[824,95],[884,125],[942,175],[993,208]],
  radius:19,twigs:8,
  forks:[{at:.34,knots:[[326,94],[345,84],[365,75]],radius:3},
    {at:.60,knots:[[613,104],[629,119],[646,157]],radius:2.5},
    {at:.78,knots:[[838,84],[870,62],[927,46]],radius:2.6}]
});
limb('projects',361,{
  spine:[[362,74],[385,32],[427,-7],[463,-63],[502,-99],[566,-133],[624,-163],[691,-181],
    [752,-181],[812,-197],[868,-239],[934,-281],[1006,-350]],
  radius:13.3,twigs:6,
  forks:[{at:.26,knots:[[492,-75],[510,-64]]},{at:.57,knots:[[687,-210],[710,-247]]}]
});
limb('me',928,{
  spine:[[642,156],[656,135],[693,122],[734,136],[772,171],[801,209],[837,255],
    [879,308],[926,363],[987,412],[1054,446],[1116,455],[1180,447],[1256,419],[1316,383]],
  radius:12.7,twigs:7,
  forks:[{at:.34,knots:[[846,254],[869,245]]},{at:.80,knots:[[1139,447],[1152,429]]}]
});
const bonsaiCanvas=document.querySelector('#bonsai canvas');
const bonsaiDraw=mountLitPlant(TreeArt.bonsai(),bonsaiCanvas,54);
PixelIcons.signature(document.querySelector('#signature'));
document.querySelectorAll('#identity nav canvas').forEach(PixelIcons.social);
function node(parent,id,label,x,y,layout,type,at) {
  const el=document.createElement('button'); el.className='node '+layout; el.disabled=true; el.hidden=true;
  const face=document.createElement('span');
  face.className='floating-file';
  const caption=document.createElement('span');
  caption.className='caption';caption.textContent=label;
  face.append(PixelIcons.glyph(type),caption);el.append(face);
  el.style.setProperty('--delay',-(x%73)/15+'s');
  if(type==='folder') el.setAttribute('aria-expanded','false');
  place(el,x,y); tree.append(el);
  limbs[parent].nodes.push({el,at});
  el.addEventListener('click',event=>{
    if(type==='folder') toggle(id,el);
    else mossClick(event,()=>openFile(id));
  });
  el.addEventListener('focus',()=>{
    if(!el.matches(':focus-visible') || flight) return;
    const box=el.getBoundingClientRect();
    if(box.x<0 || box.right>innerWidth || box.y<0 || box.bottom>innerHeight-56) flyTo(x,y);
  });
}
node('root','projects','projects/',365,75,'','folder',.38);
node('root','me','me/',646,157,'below','folder',.64);
node('projects','fish','fishy.quest',510,-64,'below','file',.26);
node('projects','port','portflo.org',710,-247,'above','file',.57);
node('projects','sabai','sabai.daw',955,-279,'below','file',.86);
node('me','about','aboutme.txt',869,245,'','text',.38);
node('me','photos','fishpics.raw',1152,429,'above','file',.79);

function revealNodes(branch) {
  for(const {el,at} of branch.nodes) {
    const start=at*.86-.04;
    const t=clamp((branch.progress-start)/.23,0,1);
    const eased=t*t*(3-2*t);
    el.style.setProperty('--reveal',eased);
    el.hidden=t===0;
    el.disabled=!branch.target || eased<.5;
  }
}

function toggle(id,button) {
  const branch=limbs[id], opening=!branch.target;
  if(opening && !limbs.projects.target && !limbs.me.target) returnView={...camera};
  branch.target=Number(opening);
  button.setAttribute('aria-expanded',String(opening));
  button.querySelector('.glyph').replaceWith(PixelIcons.glyph(opening?'open':'folder'));
  if(opening) {
    branch.previous={...camera};
    flyTo(id==='projects'?699:970,id==='projects'?-150:299);
  } else {
    const other=limbs[id==='projects'?'me':'projects'];
    const to=other.target?branch.previous:returnView;
    moveCamera(to.x,to.y);
    branch.nodes.forEach(({el})=>el.disabled=true);
  }
  wake();
}
function paintCamera() {
  scene.style.transform='translate3d('+camera.x+'px,'+camera.y+'px,0)';
  identity.style.translate='0 '+Math.max(0,-camera.y)+'px';
}
function bounded(x,y) {
  return {x:clamp(x,Math.min(0,innerWidth*.24-1340*scale),0),
    y:clamp(y,-baseY-520*scale+innerHeight*.45,innerHeight*.56-baseY+410*scale)};
}
function moveCamera(x,y) {
  flight={from:{...camera},to:bounded(x,y),start:performance.now()};
  wake();
}
function flyTo(x,y) { moveCamera(innerWidth*.5-x*scale,innerHeight*.48-baseY-y*scale) }
function resize() {
  scale=sceneScale();
  baseY=innerHeight*.50-105*scale;
  world.style.transform='translateY('+baseY+'px) scale('+scale+')';
  tree.style.setProperty('--glyph',clamp(42*scale,23,48)/scale+'px');
  tree.style.setProperty('--hit',Math.max(44,scale*48)/scale+'px');
  tree.style.setProperty('--label',clamp(19*scale,13,23)/scale+'px');
  flight=null;
  Object.assign(camera,bounded(camera.x,camera.y)); paintCamera();
}
let lastTick=0;
let lastPaint=-Infinity;
let idleTimer=0;
const growBonsaiMs=1450;
const fadeIdentityMs=480;
const introDuration=growBonsaiMs+fadeIdentityMs;
let introTime=0;
let windTime=0;
function tick(time) {
  frame=0;
  if(document.hidden)return;
  const dt=Math.min(140,time-lastTick);
  lastTick=time;
  if(!reduced.matches)windTime+=dt/1000;
  if(introTime<introDuration) {
    introTime=reduced.matches?introDuration:Math.min(introDuration,introTime+dt);
    const fade=clamp((introTime-growBonsaiMs)/fadeIdentityMs,0,1);
    identityLinks.style.opacity=fade*fade*(3-2*fade);
    if(introTime===introDuration) {
      identityLinks.inert=false;
      limbs.root.target=1;
    }
  }
  const bonsaiGrowth=Math.min(1,introTime/growBonsaiMs);
  let growing=introTime<introDuration;
  const changing=[];
  for(const branch of Object.values(limbs)) {
    if(branch.progress===branch.target) continue;
    const duration=branch.target?1350:800;
    branch.progress=reduced.matches?branch.target:clamp(branch.progress+(branch.target?dt:-dt)/duration,0,1);
    changing.push(branch);
    growing ||= branch.progress!==branch.target;
    revealNodes(branch);
  }
  const repaint=time-lastPaint>=(growing?28:115) || (changing.length&&!growing) || reduced.matches;
  if(repaint) {
    lastPaint=time;
    const still=reduced.matches;
    for(const branch of Object.values(limbs)) {
      if(branch.target || branch.progress || changing.includes(branch) || branch.painted) {
        branch.draw(branch.progress,still?0:windTime,still);
        branch.painted=branch.progress>0;
      }
    }
    bonsaiDraw(bonsaiGrowth,still?0:windTime,still);
    PixelIcons.breathe(still?0:windTime);
  }
  if(flight) {
    const t=reduced.matches?1:clamp((time-flight.start)/1040,0,1);
    const k=t*t*(3-2*t);
    for(const axis of ['x','y'])camera[axis]=flight.from[axis]+(flight.to[axis]-flight.from[axis])*k;
    paintCamera();if(t===1)flight=null;
  }
  if(growing||flight)frame=requestAnimationFrame(tick);
  else if(!reduced.matches)idleTimer=setTimeout(()=>{idleTimer=0;frame=requestAnimationFrame(tick)},116);
}
function wake() {
  clearTimeout(idleTimer);idleTimer=0;
  if(!frame&&!document.hidden){lastTick=performance.now();frame=requestAnimationFrame(tick)}
}
document.addEventListener('visibilitychange',()=>{
  clearTimeout(idleTimer);cancelAnimationFrame(frame);frame=0;
  if(!document.hidden)wake();
});
reduced.addEventListener('change',wake);

field.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary) return;
  flight=null;
  drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,x:camera.x,y:camera.y,moved:false};
});
let suppressClick=false;
field.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId) return;
  const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
  if(!drag.moved && Math.hypot(dx,dy)<5) return;
  if(!drag.moved) { field.setPointerCapture(e.pointerId); flight=null; drag.moved=true }
  Object.assign(camera,bounded(drag.x+dx,drag.y+dy));paintCamera();
});
function endDrag(e) {
  if(!drag||drag.id!==e.pointerId) return;
  suppressClick=drag.moved;drag=null;
  setTimeout(()=>suppressClick=false,0);
}
window.addEventListener('pointerup',endDrag);
window.addEventListener('pointercancel',endDrag);
field.addEventListener('click',e=>{if(suppressClick){e.stopImmediatePropagation();e.preventDefault()}},true);
window.addEventListener('keydown',e=>{
  if(document.querySelector('dialog').open || e.metaKey || e.ctrlKey || e.altKey) return;
  const offsets={ArrowLeft:[90,0],ArrowRight:[-90,0],ArrowUp:[0,90],ArrowDown:[0,-90]};
  if(e.key==='Home') {e.preventDefault();moveCamera(0,0)}
  if(offsets[e.key]) {
    e.preventDefault();flight=null;
    const [dx,dy]=offsets[e.key];
    Object.assign(camera,bounded(camera.x+dx,camera.y+dy));paintCamera();
  }
});
resize();
window.addEventListener('resize',resize);
identityLinks.addEventListener('focusin',e=>{
  if(!e.target.matches(':focus-visible'))return;
  const r=e.target.getBoundingClientRect();
  if(r.left<0 || r.right>innerWidth || r.top<0 || r.bottom>innerHeight)moveCamera(0,0);
});
wake();
