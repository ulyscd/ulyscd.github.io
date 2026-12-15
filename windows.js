'use strict';

const viewer=document.querySelector('dialog');
const title=document.querySelector('#window-title');
const contents=document.querySelector('#contents');
const files={

  fish:{title:'Fish-E-Dex',href:'https://www.fishy.quest/',stack:'React · Vite · Supabase',
    content:()=>[
      demoClip('fish-e-dex/title','Fish-e-dex title screen'),
      tag('h3','', "Hook em' all!"),
      tag('p','', "I built this Pokédex inspired fishing journal for me and my fishermen buddies to prolong the memories we made outdoors, catchin fish."),
      demoClip('fish-e-dex/trophy','Profile and trophy catch'),
      tag('h3','', 'Features & Functionality:'),
      bulletList([
        'Sign-in and account creation for per-user locations and outings.',
        'Log and browse fishing spots w/ name, region, coordinates.',
        'Log days spent fishing w/ date, location, field notes, fish pics and scenery pics.',
        'Ability to pull google maps directions to any location logged w/ coordinates & weather data of any location logged w/ a date.',
        'Profile page with total catches, total outings, days-since-last-catch, and display your trophy catch.',
        "Journal-dex to track every species you've caught.",
        'Social feed to make public posts for anyone or filter to only those in your region/area.',
        "Shared journals with other users you've added as friends."
      ]),
      tag('h3','', 'Mini-Games:'),
      demoClip('fish-e-dex/gameover','Poke Sort mini-game'),
      demoClip('fish-e-dex/poker','Reel Poker mini-game'),
      demoClip('fish-e-dex/memory',"Fish’s Memory mini-game")
    ]
  },

  port:{title:'PortFlo',href:'https://www.portflo.org',stack:'React · TypeScript · Vite · FastAPI · Supabase',
    content:()=>[
      tag('p','', "In 17 hours my team and I built a supply-chain intelligence dashboard that won at QuackHacks 2026 (Oregon's Largest Hackathon)."),
      demoClip('portflo/portflo','PortFlo’s interactive globe showing trade routes and ports'),
      tag('p','', "An interactive globe brings together critical materials, trade routes, ports, suppliers, and chokepoints. Daily briefings and risk scores track price changes and geopolitical events."),
      tag('p','project-note', "(Continuing collaboration with a growing team as PortFlo is currently undergoing pivotal changes to become more than a hackathon project...)")
    ]
  },
  sabai:{title:'SabaiDAW',href:'https://github.com/ulyscd/SabaiDAW',stack:'Flask · MongoDB · Web Audio API',
    content:()=>[
      demoClip('sabaidaw/titledaw','SabaiDAW animated title'),
      tag('p','', "I'm usually one to try and give technology purpose, by that I mean I'd rather have specific tech to do a specific job, rather than having your phone be an everything technology."),
      tag('p','', "However, in this case I made a DAW / Sampler / Drum Machine for my iPad, with the intention of using an Apple Pencil to replicate the interaction that inspired me to make SabaiDAW — a beat-making game I used to play on my DSi with a stylus."),
      demoClip('sabaidaw/draw','Sketching a tune in Draw',true),
      tag('h3','', 'Sequencers (SEQ):'),
      bulletList([
        'Bounce: Drop balls onto a pad, and they play notes as they hit the beat.',
        ['Pond: Tap the grid to wake fish that play notes. Raise ',tag('em','', 'Chaos'),' to randomize beat skips and pitch.'],
        'Pic: Turn a photo into a melody.',
        'Beat: Fill grid cells to build a drum beat.',
        'Draw: Sketch a tune with a pencil.'
      ]),
      demoClip('sabaidaw/pond','Triggering notes with fish in Pond',true),
      demoClip('sabaidaw/instr','Playing SabaiDAW instruments',true),
      tag('h3','', 'Instruments (INST)'),
      bulletList([
        'Koto: Pluck tuned strings with selectable koto-style sounds.',
        'Chimes: Strike hanging tubes with a range of tone colors.',
        'Ocarina: Cover finger holes on an ocarina and slide across to play.',
        'Bowls: Tap or rub singing bowls.',
        'Chords: Play chord buttons, or strum a guitar neck.',
        'X/Y: Drag a crosshair across a synth field to shape its sound.',
        'Keys: Play a two-octave piano with velocity-sensitive hammer strikes.'
      ]),
      demoClip('sabaidaw/smp','Loading and playing the sampler pads',true),
      tag('h3','', 'Sampler (SMP):'),
      bulletList([
        ['Hold ',tag('em','', 'Sample'),' to record up to 7 seconds from the microphone or device output.'],
        'Load recordings or preset sound libraries onto a 4×4 pad grid.',
        'Switch between four pad pages and tap-and-hold pads to play them.'
      ])
    ]
  },
  research:{title:'Leadership Research Article'},
  about:{title:'about me: ulys drumrongthai',content:()=>{
    const notebook=link('[check it out]','https://github.com/ulyscd/uo_courses/blob/main/dsci%20311/Project%202/OregonSTLHD.ipynb');
    notebook.className='notebook';
    notebook.setAttribute('aria-label','Check out the Oregon steelhead analysis on GitHub');
    const analysis=tag('p','',"I've got good handle on exploratory data analysis in python. The last statistical project I did used data sets of daily steelhead counts at Bonneville Dam and Willamette Falls here in Oregon ");
    analysis.append(notebook,'.');
    return [
      tag('p','',"I'm a computer science & data science student at UO with a minor in computer information technology. I blend software development, data science, and user experience to design and build highly optimized and charming programs."),
      analysis,
      tag('p','',"Really lucky to be from Oregon as I'm big on fishing and overall enjoy the outdoors. When it’s too cold and wet to get outside, I’m usually coding, sewing, editing, or cooking. I like to also make time for training and working toward my climbing goals.")
    ];
  }},
  photos:{title:'fish pics'}
  
};
function tag(name,className,text) {
  const el=document.createElement(name);
  if(className) el.className=className;
  if(text) el.textContent=text;
  return el;
}
function link(text,href) {
  const a=tag('a','',text);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function projectGlobe(href) {
  const globe=link('',href);
  globe.className='project-site';
  globe.title='Visit '+globe.hostname.replace(/^www\./,'')+(globe.pathname==='/'?'':globe.pathname);
  globe.setAttribute('aria-label',globe.title+' (opens in a new tab)');
  globe.innerHTML=`<svg viewBox="0 0 24 24" width="20" height="20" fill="none"
      stroke="currentColor" stroke-width="1.65" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/>
    <ellipse cx="12" cy="12" rx="4.4" ry="10"/>
    <path d="M2.5 9h19M2.5 15h19"/>
  </svg>`;
  return globe;
}
function bulletList(items) {
  const list=tag('ul');
  for(const item of items) {
    const li=tag('li');
    li.append(...(Array.isArray(item)?item:[item]));
    list.append(li);
  }
  return list;
}
function demoClip(name,label,portrait=false) {
  const clip=tag('div',portrait?'demo-clip portrait':'demo-clip');
  const video=tag('video');
  const path='assets/'+name;
  video.setAttribute('aria-label',label);
  video.width=portrait?880:1280;video.height=portrait?968:700;
  video.defaultMuted=true;video.muted=true;video.loop=true;video.playsInline=true;
  video.preload='none';video.poster=path+'.jpg';
  video.src=path+'.mp4';
  const cover=new Image();
  cover.alt='';cover.src=video.poster;
  clip.append(video,cover);
  return clip;
}

const pendingFrames=new Map();
function cancelFrameCheck(video) {
  const check=pendingFrames.get(video);
  if(!check)return;
  clearTimeout(check.timer);
  if(check.frame!=null)video.cancelVideoFrameCallback(check.frame);
  pendingFrames.delete(video);
}

function pauseDemo(video) {
  cancelFrameCheck(video);
  video.pause();
  video.classList.remove('playing');
}

function playDemo(video,retry=true) {
  if(video.controls || pendingFrames.has(video))return;
  const check={};
  pendingFrames.set(video,check);
  function ready() {
    if(pendingFrames.get(video)!==check)return;
    cancelFrameCheck(video);
    video.classList.add('playing');
  }
  function recover(error) {
    if(pendingFrames.get(video)!==check)return;
    pauseDemo(video);
    if(retry && error?.name!=='NotAllowedError') {
      // Reset a suspended decoder once, without reloading the pop-up or moving its scroll.
      video.load();
      playDemo(video,false);
    } else video.controls=true;
  }
  if(video.requestVideoFrameCallback)check.frame=video.requestVideoFrameCallback(ready);
  check.timer=setTimeout(()=>{
    if(video.networkState===video.NETWORK_LOADING && video.readyState<2) {
      check.timer=setTimeout(recover,8000);
    } else recover();
  },1800);
  video.play().then(()=>{if(check.frame==null)ready()},recover);
}

function syncDemos(verifyFrame=false) {
  const bounds=contents.getBoundingClientRect();
  for(const video of contents.querySelectorAll('video')) {
    const box=video.getBoundingClientRect();
    if(!viewer.open || document.hidden || box.bottom<=bounds.top || box.top>=bounds.bottom) {
      pauseDemo(video);
    } else if(!reduced.matches && (verifyFrame || video.paused))playDemo(video);
  }
}

const demos=new IntersectionObserver(()=>syncDemos(),{root:contents});
function watchDemos() {
  demos.disconnect();
  for(const video of contents.querySelectorAll('video')) {
    pauseDemo(video);
    video.controls=reduced.matches;
    if(viewer.open)demos.observe(video);
  }
  syncDemos();
}

function suspendDemos() {
  contents.querySelectorAll('video').forEach(pauseDemo);
}

let restoreFrame=0;
function restoreDemos() {
  cancelAnimationFrame(restoreFrame);
  if(!viewer.open || document.hidden)return;
  restoreFrame=requestAnimationFrame(()=>syncDemos(true));
}

document.addEventListener('visibilitychange',()=>document.hidden?suspendDemos():restoreDemos());
window.addEventListener('pagehide',suspendDemos);
window.addEventListener('pageshow',restoreDemos);
window.addEventListener('focus',restoreDemos);
reduced.addEventListener('change',watchDemos);
let pendingBurst=null;
function clearBurst() {
  if(!pendingBurst)return;
  clearTimeout(pendingBurst.timer);
  pendingBurst.layer.remove();
  pendingBurst=null;
}

function mossClick(event,action) {
  clearBurst();
  const control=event.currentTarget;
  const rect=control.getBoundingClientRect();
  const x=event.detail?event.clientX:rect.left+rect.width/2;
  const y=event.detail?event.clientY:rect.top+rect.height/2;
  const layer=tag('div','moss-burst');
  layer.setAttribute('aria-hidden','true');
  layer.style.left=x+'px';layer.style.top=y+'px';
  document.body.append(layer);
  const turn=Math.random()*Math.PI*2;
  for(let i=0;i<4;i++) {
    const flake=tag('canvas');
    flake.width=8;flake.height=6;
    TreeArt.leaf(flake.getContext('2d'),4,3,i%2?1:-1);
    layer.append(flake);
    const angle=turn+i*Math.PI/2+(Math.random()-.5)*.4;
    const reach=reduced.matches?4:22+Math.random()*11;
    const dx=Math.cos(angle)*reach,dy=Math.sin(angle)*reach;
    flake.animate([
      {opacity:1,transform:'translate(-50%,-50%) scale(.75)'},
      {offset:.44,opacity:1,transform:'translate('+dx*.75+'px,'+(dy*.75-4)+'px) rotate('+i*24+'deg)'},
      {opacity:0,transform:'translate('+dx+'px,'+(dy+5)+'px) rotate('+i*36+'deg) scale(.65)'}
    ],{duration:365,easing:'ease-out',fill:'forwards'});
  }
  pendingBurst={layer,timer:setTimeout(()=>{
    clearBurst();
    if(control.isConnected && !control.disabled)action();
  },390)};
}

let stopTyping=()=>{};
function typePassage(elements,parallel=false) {
  stopTyping();
  const start=performance.now()+75;
  const groups=parallel?elements.map(element=>[element]):[elements];
  const tracks=groups.map(group=>typeTrack(group,start,parallel));
  stopTyping=()=>{
    for(const track of tracks)track.stop();
    stopTyping=()=>{};
  };
  return {start,duration:Math.max(...tracks.map(track=>track.duration))};
}

function typeTrack(elements,start,restoreOnFinish) {
  const caret=tag('span','type-caret');
  const bar=tag('i');
  caret.append(bar);
  const lines=[];
  const passages=elements.map(element=>{
    const original=Array.from(element.childNodes);
    const accessible=tag('span','sr',element.textContent);
    const visual=tag('span');
    visual.setAttribute('aria-hidden','true');
    // Preserve inline emphasis, including the font metrics of the untyped suffix.
    for(const part of original.length?original:[document.createTextNode('')]) {
      const run=part.nodeType===Node.TEXT_NODE?tag('span'):part.cloneNode(false);
      if(run.tagName==='A')run.inert=true;
      const shown=document.createTextNode('');
      const tail=tag('span','type-tail',part.textContent);
      run.append(shown,tail);
      visual.append(run);
      lines.push({element,shown,tail,letters:Array.from(part.textContent)});
    }
    if(element.tagName==='LI')element.classList.add('untyped');
    element.replaceChildren(accessible,visual);
    return {element,original};
  });
  let frame=0, lineIndex=0, written=0, totalWritten=0, previousX, previousY;
  const length=lines.reduce((sum,line)=>sum+line.letters.length,0);
  const msPerLetter=Math.min(8,3000/length);
  lines[0].tail.before(caret);
  function reveal(now) {
    let budget=reduced.matches?Infinity:Math.floor((now-start)/msPerLetter)-totalWritten;
    while(lineIndex<lines.length && budget>=0) {
      const line=lines[lineIndex];
      if(written===0)line.element.classList.remove('untyped');
      const take=Math.min(line.letters.length-written,budget);
      written+=take;totalWritten+=take;budget-=take;
      line.shown.data=line.letters.slice(0,written).join('');
      line.tail.textContent=line.letters.slice(written).join('');
      line.tail.before(caret);
      if(written<line.letters.length)break;
      written=0;lineIndex++;
      if(budget===0)break;
    }
    const rect=caret.getBoundingClientRect();
    const dx=previousX-rect.left;
    if(!reduced.matches && Math.abs(dx)>.5 && Math.abs(dx)<55 && Math.abs(previousY-rect.top)<3) {
      bar.animate([{transform:'translateX('+dx+'px)'},{transform:'translateX(0)'}],{duration:38,easing:'ease-out'});
    }
    previousX=rect.left;previousY=rect.top;
    if(lineIndex<lines.length)frame=requestAnimationFrame(reveal);
    else if(restoreOnFinish)stop();
    else caret.classList.add('resting');
  }
  frame=requestAnimationFrame(reveal);
  function stop() {
    cancelAnimationFrame(frame);
    passages.forEach(({element,original})=>{
      element.classList.remove('untyped');
      element.replaceChildren(...original);
    });
  }
  return {duration:length*msPerLetter,stop};
}

function goldMotifs() {
  const motifs=[[],[],[]];
  function sew(row,d,pitch=5.2,turn=0,mirror=1) {
    if(d.includes(' M')) {
      for(const part of d.split(/ (?=M)/))sew(row,part,pitch,turn,mirror);
      return;
    }
    const guide=document.createElementNS('http://www.w3.org/2000/svg','path');
    guide.setAttribute('d',d);
    const length=guide.getTotalLength(),count=Math.max(1,Math.round(length/pitch));
    const angle=turn*Math.PI/2,c=Math.cos(angle),s=Math.sin(angle);
    function point(t) {
      const p=guide.getPointAtLength(t*length/count);
      const x=(p.x-50)*mirror,y=p.y-50;
      return {x:50+x*c-y*s,y:50+y*c+x*s};
    }
    const line=[];
    for(let i=0;i<count;i++)line.push([point(i+.13),point(i+.86+.025*Math.sin(i*4))]);
    motifs[row].push(line);
  }
  for(const d of [
    'M50 2 C57 1 48 7 48 13 Q48 17 51 20',
    'M49 16 Q50 11 54 9 M51 20 C49 16 57 17 54 13 Q59 17 53 22',
    'M46 24 C42 19 49 17 51 23 Q57 21 59 24',
    'M47 21 Q48 24 52 25 Q56 29 51 29 Q49 27 47 31',
    'M53 30 C59 32 60 24 55 22 M52 32 Q65 33 60 19',
    'M47 26 A2.6 2.6 0 1 1 41.8 26 A2.6 2.6 0 1 1 47 26',
    'M44 29 Q43 33 39 38 M42 25 L39 21',
    'M51 95 C32 93 27 77 42 59 C49 51 55 43 54 33',
    'M61 29 C64 49 43 54 38 71 Q31 88 48 92',
    'M43 58 C47 51 43 32 50 35 M45 50 L42 40',
    'M39 63 Q43 54 38 47 Q32 41 38 33 M39 49 Q34 45 35 51',
    'M34 89 C18 79 35 62 31 51 Q29 46 32 44 M31 64 Q25 59 27 54',
    'M29 72 Q22 70 21 60 M28 75 Q24 70 22 73',
    'M36 93 Q22 100 21 86 Q16 79 18 73 M22 87 L25 79 M35 94 Q25 94 28 89',
    'M36 89 C48 81 52 93 62 94 Q74 97 83 90 M42 94 Q50 92 53 97',
    'M51 90 C63 95 66 76 57 78 M60 88 L64 81 M54 91 Q58 87 55 86',
    'M46 86 Q44 74 39 71 Q38 68 41 67 M44 83 Q40 78 38 81',
    'M46 86 Q48 82 46 76 Q44 72 49 70 Q42 69 49 62 Q52 56 47 58',
    'M48 70 Q53 69 54 66 M48 70 Q53 70 55 74 M46 84 L51 79',
    'M55 91 C72 93 79 77 67 68 C58 63 64 52 56 56 Q53 59 56 60',
    'M70 71 Q71 65 65 62 M71 72 Q65 69 63 74 M65 67 L58 63',
    'M58 93 C72 96 87 74 74 62 Q60 51 66 37 Q67 34 64 32',
    'M72 60 Q65 55 70 40 M74 62 Q69 54 72 44 M79 70 Q82 64 79 55',
    'M78 77 Q80 71 84 73 M76 62 L81 67 M65 53 L62 48',
    'M68 95 Q71 99 70 97 M73 94 C73 83 86 86 82 78 M74 89 Q77 95 82 90'
  ])sew(0,d,4.45);

  sew(1,'M50 32 A18 18 0 1 1 50 68 A18 18 0 1 1 50 32',4.3);
  for(let turn=0;turn<4;turn++) {
    sew(1,'M37 37 C25 24 37 15 50 2 C63 15 75 24 63 37',4.5,turn);
    sew(1,'M42 34 Q40 25 50 15 Q60 25 58 34 M46 32 Q45 26 50 20 Q55 26 54 32',4.1,turn);
    sew(1,'M31 32 Q24 31 26 26 Q31 24 32 31',4,turn);
    for(const side of [-1,1]) {
      sew(1,'M38 14 C34 22 42 24 40 19',3.8,turn,side);
      sew(1,'M49 47 Q44 35 48 36 Q51 36 49 47',3.8,turn,side);
      sew(1,'M47 48 Q36 42 40 39 Q43 37 47 48',3.8,turn,side);
    }
  }

  sew(2,'M50 30 A20 20 0 1 1 50 70 A20 20 0 1 1 50 30',4.65);
  sew(2,'M50 42 A8 8 0 1 1 50 58 A8 8 0 1 1 50 42',4.3);
  for(let turn=0;turn<4;turn++) {
    sew(2,'M50 41 Q43 33 50 33 Q57 33 50 41 M44 44 Q34 44 38 38 Q44 34 44 44',4,turn);
    sew(2,'M44 12 L50 3 L56 12 M47 15 L50 12 L53 15',4.3,turn);
    sew(2,'M13 22 Q3 20 4 4 Q21 3 22 13 Q14 13 13 22 M5 5 L16 16',4.65,turn);
    sew(2,'M17 20 L25 28 M20 17 L28 25 M31 39 Q24 34 25 25 Q34 24 39 31',4.3,turn);
    for(const side of [-1,1]) {
      sew(2,'M49 29 C37 33 35 19 42 20 Q49 21 44 26 Q41 27 42 24',4.15,turn,side);
      sew(2,'M50 25 Q50 9 20 4 C27 9 22 13 32 13 Q28 16 33 24',4.35,turn,side);
    }
  }

  const starts=[{x:50,y:2},{x:50,y:32},{x:96,y:96}];
  return motifs.map((lines,row)=>{
    const stitches=[];
    let needle=starts[row];
    while(lines.length) {
      let nearest=Infinity,index,reverse;
      lines.forEach((line,i)=>{
        const ends=[line[0][0],line.at(-1)[1]];
        ends.forEach(({x,y},end)=>{
          const distance=Math.hypot(x-needle.x,y-needle.y);
          if(distance<nearest){nearest=distance;index=i;reverse=end===1}
        });
      });
      const [line]=lines.splice(index,1);
      if(reverse)stitches.push(...line.reverse().map(([a,b])=>[b,a]));
      else stitches.push(...line);
      needle=stitches.at(-1)[1];
    }
    return stitches;
  });
}
function stitchBullets(paragraphs,{start,duration}) {
  const motifs=goldMotifs();
  const scale=2,size=100*scale;
  const bullets=paragraphs.map(paragraph=>{
    const canvas=tag('canvas','stitch-mark');
    canvas.setAttribute('aria-hidden','true');
    canvas.width=canvas.height=size;
    paragraph.before(canvas);
    return canvas.getContext('2d');
  });

  const strip=tag('canvas');
  strip.width=size;
  strip.height=size*motifs.length;
  const ctx=strip.getContext('2d',{willReadFrequently:true});
  const gold=['#59350d','#794814','#965913','#af711b','#c58b25','#d89e32','#ebbc50','#fbd774','#fff0a7'].map(hex=>
    hex.slice(1).match(/../g).map(channel=>parseInt(channel,16)));

  function relief(progress) {
    ctx.clearRect(0,0,strip.width,strip.height);
    ctx.save();
    ctx.scale(scale,scale);
    const thread=ctx.createLinearGradient(0,-1,0,1);
    thread.addColorStop(0,'#555');
    thread.addColorStop(.32,'#eee');
    thread.addColorStop(.65,'#999');
    thread.addColorStop(1,'#111');
    ctx.fillStyle=thread;
    for(const motif of motifs) {
      for(let i=0;i<motif.length;i++) {
        const fraction=clamp((progress*(motif.length+4)-i)/5,0,1);
        if(!fraction)break;
        const [a,b]=motif[i];
        const dx=(b.x-a.x)*fraction,dy=(b.y-a.y)*fraction;
        ctx.save();
        ctx.translate(a.x+dx/2,a.y+dy/2);
        ctx.rotate(Math.atan2(dy,dx));
        ctx.beginPath();
        ctx.ellipse(0,0,Math.hypot(dx,dy)/2,1.16,0,0,2*Math.PI);
        ctx.fill();
        ctx.restore();
      }
      ctx.translate(0,100);
    }
    ctx.restore();
    return ctx.getImageData(0,0,strip.width,strip.height);
  }

  const frame=ctx.createImageData(strip.width,strip.height);
  const light=new Float32Array(128);
  let texture,finished=false;
  function paint() {
    if(!paragraphs[0].isConnected)return;
    const t=reduced.matches?0:windTime;
    const progress=reduced.matches?1:clamp((performance.now()-start)/duration,0,1);
    if(!texture)texture=relief(progress);
    for(let i=0;i<light.length;i++) {
      const phase=i*Math.PI/64;
      light[i]=Math.sin(t*1.35+phase)+.27*Math.sin(t*.73-phase);
    }
    const src=texture.data,out=frame.data;
    for(let k=0;k<src.length;k+=4) {
      out[k+3]=src[k+3];
      if(!src[k+3])continue;
      const x=(k/4)%size,y=Math.floor(k/4/size);
      const glow=light[Math.floor(.39*x+.27*y)%128];
      const dither=TreeArt.bayer[(y%4)*4+x%4]/16;
      const color=gold[clamp(Math.floor(src[k]/39+.42+1.55*glow+dither),0,gold.length-1)];
      out[k]=color[0];out[k+1]=color[1];out[k+2]=color[2];
    }
    bullets.forEach((bullet,i)=>bullet.putImageData(frame,0,-i*size,0,i*size,size,size));
    if(progress===1 && !finished && !reduced.matches) {
      for(const bullet of bullets)bullet.canvas.classList.add('stitched');
      finished=true;
    }
    if(progress<1) {
      texture=null;
      requestAnimationFrame(paint);
    } else if(!reduced.matches) setTimeout(paint,115);
  }
  requestAnimationFrame(paint);
}
function photoArrow(label,down=false) {
  const button=tag('button');
  button.setAttribute('aria-label',label);
  button.append(PixelIcons.arrow(down));
  return button;
}
function photoOuting({date,photos}) {
  const figure=tag('figure'),space=tag('div','photo-space');
  const caption=tag('figcaption'),labels=tag('div','photo-captions');
  labels.setAttribute('aria-live','polite');
  caption.append(labels,tag('time','',date));
  figure.append(space,caption);
  let current=0;
  const slides=photos.map((photo,i)=>{
    const text=tag('span','',photo.caption);
    labels.append(text);
    const image=new Image(photo.width,photo.height);
    image.className='photo-frame';
    image.alt=photo.alt;image.loading='lazy';image.decoding='async';
    image.draggable=false;
    image.style.setProperty('--ratio',photo.crop?.ratio ?? photo.width/photo.height);
    if(photo.crop) {
      image.style.objectFit='cover';
      image.style.objectPosition=photo.crop.position;
    }
    image.src=photo.src;
    function select(active) {
      image.classList.toggle('inactive',!active);
      text.classList.toggle('inactive',!active);
    }
    select(i===0);
    return {image,text,select};
  });
  const writeCaption=()=>typePassage([slides[current].text]);
  if(slides.length===1) {
    space.append(slides[0].image);
    return {figure,writeCaption};
  }

  const strip=tag('div','carousel'),dots=tag('div','photo-dots');
  const track=tag('div','photo-track');
  const left=photoArrow('Previous photo'),right=photoArrow('Next photo');
  function show(i,direction=Math.sign(i-current)) {
    if(i===current)return;
    const outgoing=slides[current].image;
    track.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
    slides[current].select(false);
    dots.children[current].removeAttribute('aria-current');
    current=i;
    slides[i].select(true);
    dots.children[i].setAttribute('aria-current','true');
    if(!reduced.matches) {
      const distance=direction*track.getBoundingClientRect().width;
      const timing={duration:285,easing:'cubic-bezier(.25,.75,.3,1)'};
      const at=x=>({transform:'translateX('+x+'px)',visibility:'visible'});
      outgoing.animate([at(0),at(-distance)],timing);
      slides[i].image.animate([at(distance),at(0)],timing);
    }
    writeCaption();
  }
  function step(delta) {
    show((current+delta+photos.length)%photos.length,delta);
  }
  left.onclick=()=>step(-1);
  right.onclick=()=>step(1);
  slides.forEach(({image},i)=>{
    track.append(image);
    const dot=tag('button');
    dot.setAttribute('aria-label','Photo '+(i+1)+' of '+photos.length);
    if(i===0)dot.setAttribute('aria-current','true');
    dot.onclick=()=>show(i);
    dots.append(dot);
  });
  strip.append(left,track,right,dots);
  space.append(strip);

  let start;
  strip.onpointerdown=event=>{
    if(!event.isPrimary || event.button!==0 || event.target.tagName!=='IMG')return;
    start=event;
    strip.setPointerCapture(event.pointerId);
  };
  strip.onpointercancel=()=>{start=null};
  strip.onpointerup=event=>{
    if(start?.pointerId!==event.pointerId)return;
    const dx=event.clientX-start.clientX,dy=event.clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>36 && Math.abs(dx)>Math.abs(dy)*1.4)step(dx<0?1:-1);
  };
  return {figure,writeCaption,step};
}
function photoRoll() {
  const roll=tag('div','roll');roll.tabIndex=0;
  roll.setAttribute('aria-label','Fishing timeline, newest first');
  const outings=fishPhotos.map(photoOuting);
  outings.forEach(({figure})=>{figure.inert=true;roll.append(figure)});
  const nav=tag('div','roll-nav');
  const prev=photoArrow('Newer catch'),next=photoArrow('Older catch',true);
  let index=-1;
  function update() {
    const nextIndex=clamp(Math.round(roll.scrollTop/Math.max(1,roll.clientHeight)),0,outings.length-1);
    if(nextIndex===index)return;
    if(index>=0) {
      const {figure}=outings[index];
      if(figure.contains(document.activeElement))roll.focus({preventScroll:true});
      figure.inert=true;
    }
    index=nextIndex;
    outings[index].figure.inert=false;

    outings[index].figure.querySelectorAll('.photo-track img').forEach(image=>{
      image.loading='eager';
      image.decode().catch(()=>{});
    });
    outings[index].writeCaption();
    prev.disabled=index===0;next.disabled=index===outings.length-1;
  }
  function go(step) {
    const target=outings[index+step];
    if(target)roll.scrollTo({top:target.figure.offsetTop,behavior:reduced.matches?'instant':'smooth'});
  }
  prev.onclick=()=>go(-1);
  next.onclick=()=>go(1);
  function navigate(event) {
    if(event.metaKey || event.altKey || event.ctrlKey)return;
    if(event.key==='ArrowUp')go(-1);
    else if(event.key==='ArrowDown')go(1);
    else if(event.key==='ArrowLeft')outings[index].step?.(-1);
    else if(event.key==='ArrowRight')outings[index].step?.(1);
    else return;
    event.preventDefault();
  }
  viewer.addEventListener('keydown',navigate);
  viewer.addEventListener('close',()=>viewer.removeEventListener('keydown',navigate),{once:true});
  roll.addEventListener('scroll',update,{passive:true});
  nav.append(prev,next);contents.append(roll,nav);update();
}
function openFile(id) {
  stopTyping();
  const file=files[id]; viewer.dataset.file=id;
  title.textContent=file.title;
  viewer.querySelector('.project-site')?.remove();
  if(file.href)title.after(projectGlobe(file.href));
  contents.replaceChildren();
  if(file.content) {
    const article=tag('article','copy');
    article.append(...file.content());
    if(file.stack)article.append(tag('p','stack',file.stack));
    contents.append(article);
    const paragraphs=Array.from(article.querySelectorAll('h3,p,li'));
    const timing=typePassage(paragraphs,id==='about');
    if(id==='about')stitchBullets(paragraphs,timing);
  } else if(id==='photos') {
    photoRoll();
  } else if(id==='research') {
    const pdf=tag('div','pdf');
    pdf.tabIndex=0;pdf.setAttribute('aria-label','Six-page article preview');
    for(let page=1;page<=6;page++) {
      const image=new Image();
      image.alt='Leadership research article, page '+page;
      image.width=1190;image.height=1540;image.loading='lazy';
      image.src='assets/article/page-'+page+'.webp';pdf.append(image);
    }
    const full=link('Open PDF in a new tab','assets/leadership.pdf');full.className='pdf-link';
    contents.append(pdf,full);
  } else {
    const empty=tag('div','empty-file copy');contents.append(empty);typePassage([empty]);
  }
  viewer.showModal();
  contents.scrollTop=0;
  contents.tabIndex=file.content && contents.scrollHeight>contents.clientHeight?0:-1;
  watchDemos();
  document.querySelector('#close').focus({preventScroll:true});
}
document.querySelector('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',event=>{
  if(event.target!==viewer)return;
  const r=viewer.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)viewer.close();
});
viewer.addEventListener('close',()=>{
  if(viewer.open)return;
  clearBurst();stopTyping();demos.disconnect();suspendDemos();contents.replaceChildren();
});
