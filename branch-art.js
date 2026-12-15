'use strict';
const TreeArt = (() => {
  const bark = ['#251f1c','#3b3028','#514034','#695345','#887456','#a59774','#c5bc9c'];
  const moss = ['#27361e','#374924','#506729','#6d8d2d','#8ba936','#a9c935','#c5df3d','#d9ed65','#ebf59c'];
  const bayer = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const limit = (x,a,b) => Math.max(a,Math.min(b,x));
  function random(seed) {
    return () => {
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function pack(hex) {
    const c=parseInt(hex.slice(1),16);
    return (0xff000000 | (c&255)<<16 | c&0xff00 | c>>16)>>>0;
  }
  const colors=[bark,moss].map(p=>p.map(pack));
  function cubic(a,b,c,d,t) {
    return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d)));
  }

  function samplePath(knots,pitch,seed) {
    const samples=[];let length=0;
    for(let k=0;k<knots.length-1;k++) {
      const a=knots[Math.max(0,k-1)], b=knots[k], c=knots[k+1], d=knots[Math.min(knots.length-1,k+2)];
      const count=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/pitch*1.35));
      for(let j=0;j<=count;j++) {
        if(k && !j) continue;
        const t=j/count;
        const x=cubic(a[0],b[0],c[0],d[0],t), y=cubic(a[1],b[1],c[1],d[1],t);
        const last=samples[samples.length-1];
        if(last) length+=Math.hypot(x-last.x,y-last.y);
        samples.push({x,y,s:length});
      }
    }
    return samples.map((p,i)=>{
      const prev=samples[Math.max(0,i-1)],next=samples[Math.min(samples.length-1,i+1)];
      const dx=next.x-prev.x,dy=next.y-prev.y,n=Math.hypot(dx,dy)||1;
      const t=p.s/length;
      const ripple=Math.sin(t*Math.PI)*pitch*(.75*Math.sin(p.s/11+seed)+.8*Math.sin(p.s/24+seed*.4));
      return {x:p.x+dy/n*ripple,y:p.y-dx/n*ripple,nx:dy/n,ny:-dx/n,t,s:p.s};
    });
  }

  function leaf(ctx,x,y,flip=1) {
    ctx.fillStyle=moss[2];ctx.fillRect(x-2,y,4,1);
    ctx.fillRect(x+flip,y-1,2,1);
    ctx.fillStyle=moss[5];ctx.fillRect(x-1,y-1,2,1);
    ctx.fillRect(x-2*flip,y+1,1,1);
    ctx.fillStyle=moss[7];ctx.fillRect(x,y-1,1,1);
  }

  class Plant {
    constructor(seed,pitch) {
      this.seed=seed;this.pitch=pitch;this.rand=random(seed);
      this.material=[new Map(),new Map()];this.sources=[];
    }
    cell(x,y,kind,shade,birth,flex) {
      const key=(x+32768)*65536+y+32768;
      this.material[kind].set(key,{x,y,kind,shade:limit(Math.round(shade),0,colors[kind].length-1),
        birth:limit(birth,0,.997),flex});
    }
    tuft(cx,cy,rx,ry,start,flex,density=1) {
      const g=this.pitch, r=this.rand, phase=r()*6.28;
      const x0=Math.round(cx/g),y0=Math.round(cy/g);
      const w=Math.max(1,rx/g),h=Math.max(1,ry/g);
      for(let j=-Math.ceil(h);j<=Math.ceil(h);j++) {
        for(let i=-Math.ceil(w);i<=Math.ceil(w);i++) {
          const u=i/w,v=j/h;
          const shape=u*u+v*v+.16*Math.sin(i*.62+phase)+.13*Math.sin(i*.31-j*.74);
          if(shape>1.16 || r()>(1-Math.max(0,shape-.57)*.84)*density) continue;
          const x=x0+i,y=y0+j;
          const d=bayer[(x&3)+(y&3)*4]/16;
          const shade=4.5-1.65*v+Math.sin(i*.51+j*.14+phase)*.85+(d-.5)*4.9+(r()-.5)*1.6;
          this.cell(x,y,1,shade,start+.035*(1-v)+.027*r(),flex);
        }
      }
      this.sources.push({x:x0,y:y0,birth:start+.08});
    }
    stroke(knots,radius,{start=0,span=.78,mossiness=1,flex=1,taper=1.25}={}) {
      const {pitch:g,rand:r}=this;
      const path=samplePath(knots,g,this.seed+this.sources.length);
      let nextTuft=0;
      for(const p of path) {
        const width=radius*(1-p.t)**taper*(.90+.14*Math.sin(p.s/22)+.10*Math.sin(p.s/8))+.34*g;
        const half=width/g, cx=p.x/g,cy=p.y/g;
        const arrival=start+span*p.t;
        const bend=flex*(.12+.88*p.t);
        for(let y=Math.floor(cy-half);y<=cy+half;y++) {
          for(let x=Math.floor(cx-half);x<=cx+half;x++) {
            const dx=x-cx,dy=y-cy;
            if(dx*dx+dy*dy>half*half) continue;
            const normal=(dx*p.nx+dy*p.ny)/half;
            const d=bayer[(x&3)+(y&3)*4]/16;
            const grain=Math.sin(normal*11+p.s*.033)+.5*Math.sin(normal*24-p.s*.012);
            const shade=2.9+normal*1.65+grain*.76+(d-.5)*2.5;
            this.cell(x,y,0,shade,arrival+.024*Math.abs(normal),bend);
          }
        }
        if(half<.85 && r()<.46) this.cell(Math.round(cx),Math.round(cy),0,3+r()*3,arrival,bend);
        if(mossiness && p.s>=nextTuft) {
          const size=(.38+r()*.83)*width*mossiness;
          if(size>g*.45) this.tuft(p.x+width*p.nx*.32,p.y-width*.72,
            Math.max(g*1.6,size*(1.25+r())),Math.max(g,size*(.54+r()*.38)),arrival+.105,bend);
          nextTuft=p.s+Math.max(g*3,(.54+r()*1.9)*width);
        }
      }
      return path;
    }
    branch({spine,radius,forks=[],twigs=6}) {
      const path=this.stroke(spine,radius);
      const at=t=>path.reduce((best,p)=>Math.abs(p.t-t)<Math.abs(best.t-t)?p:best,path[0]);
      const twig=(p,knots,size)=>this.stroke([[p.x,p.y],...knots],size,
        {start:.78*p.t,span:Math.min(.20,.88-.78*p.t),mossiness:.62,flex:1.35});
      for(const f of forks) {const p=at(f.at);twig(p,f.knots,f.radius||radius*.23)}
      for(let k=0;k<twigs;k++) {
        const p=at((k+.35+this.rand()*.5)/(twigs+1));
        const side=k%2===0?1:-1;
        const length=35+this.rand()*65;
        const vx=-p.ny+side*p.nx*.65,vy=p.nx+side*p.ny*.65;
        const mx=p.x+vx*length*.58,my=p.y+vy*length*.58;
        twig(p,[[mx,my],[p.x+vx*length+12,p.y+vy*length+side*9]],
          Math.max(this.pitch*.54,radius*(1-p.t)*(.10+.10*this.rand())));
      }
      return this;
    }
    mount(canvas) {
      const cells=this.material.flatMap(m=>Array.from(m.values()));
      this.material=null;
      let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
      for(const p of cells) {
        left=Math.min(left,p.x);right=Math.max(right,p.x);
        top=Math.min(top,p.y);bottom=Math.max(bottom,p.y);
      }
      left-=6;top-=5;
      const width=right-left+52,height=bottom-top+44;
      canvas.width=width;canvas.height=height;
      const g=this.pitch;
      Object.assign(canvas.style,{left:left*g+'px',top:top*g+'px',width:width*g+'px',height:height*g+'px'});
      const ctx=canvas.getContext('2d'), image=ctx.createImageData(width,height);
      const pixels=new Uint32Array(image.data.buffer);
      const waves=128, offsets=new Int8Array(waves),light=new Float32Array(waves);
      for(const p of cells) {
        p.index=(p.y-top)*width+p.x-left;
        p.band=((p.x*.39+p.y*.27+this.seed)%waves+waves)%waves|0;
      }
      let nextDrop=.7+this.rand()*.6,drops=[],last=-1;
      return (progress,seconds,still=false)=>{
        if(!progress && last===0)return;
        last=progress;
        pixels.fill(0);
        for(let i=0;i<waves;i++) {
          const phase=i*2*Math.PI/waves;
          offsets[i]=Math.round(Math.sin(seconds*1.25+phase)*.9+.34*Math.sin(seconds*.66+phase*2));
          light[i]=Math.sin(seconds*1.35+phase)+.27*Math.sin(seconds*.73-phase);
        }
        for(const p of cells) {
          if(progress<=p.birth)continue;
          const phase=light[p.band];
          let shade=p.shade;
          if(phase>.62)shade++;
          if(phase<-.62)shade--;
          const sway=Math.round(offsets[p.band]*p.flex*(p.kind?1:.7));
          pixels[p.index+sway*width]=colors[p.kind][limit(shade,0,colors[p.kind].length-1)];
        }
        ctx.putImageData(image,0,0);
        if(still||progress<.1){drops=[];nextDrop=seconds+.65;return}
        if(seconds>=nextDrop && this.sources.length) {
          const source=this.sources[Math.floor(this.rand()*this.sources.length)];
          if(progress>source.birth) drops.push({source,born:seconds,life:2.5+this.rand()*1.4,phase:this.rand()*6});
          nextDrop=seconds+1.15+this.rand()*1.35;
        }
        drops=drops.filter(d=>seconds-d.born<d.life);
        for(const d of drops) {
          if(progress<d.source.birth)continue;
          const age=(seconds-d.born)/d.life;
          const x=Math.round(d.source.x-left+38*age+3*Math.sin(age*5+d.phase)-3*Math.sin(d.phase));
          const y=Math.round(d.source.y-top+30*age-3*Math.sin(age*6));
          ctx.globalAlpha=.92*(1-limit((age-.36)/.64,0,1))**1.2;
          leaf(ctx,x,y,Math.cos(d.phase+age*5)>0?1:-1);
        }
        ctx.globalAlpha=1;
      };
    }
  }
  function bonsai() {
    const b=new Plant(58,.85);
    b.stroke([[64,96],[62,87],[72,77],[77,70],[73,64],[57,58],[53,51],[62,44],[71,39],[67,31],[73,21]],
      5.6,{span:.67,mossiness:.24,taper:.84,flex:.34});
    b.stroke([[63,88],[54,91],[45,96]],3.1,{span:.18,mossiness:.4});
    b.stroke([[64,89],[70,93],[83,96]],2.9,{span:.18,mossiness:.3});
    const limbs=[
      [[[73,73],[83,69],[95,61],[106,59]],3.1,.23],
      [[[58,58],[49,52],[35,49],[23,42]],2.7,.32],
      [[[57,52],[44,55],[30,57],[14,54]],2,.38],
      [[[65,43],[78,45],[87,42],[97,41]],2.1,.45],
      [[[69,36],[58,33],[52,30]],2,.5],
      [[[68,30],[75,25],[82,22]],1.5,.55]
    ];
    for(const [points,r,start] of limbs)b.stroke(points,r,{start,span:.19,mossiness:.3,flex:.8});
    const pads=[[104,58,21,7,.5],[22,42,20,8,.55],[18,54,16,5,.6],[97,40,19,6,.65],
      [50,30,16,6,.72],[77,19,23,8,.78],[74,13,11,6,.84]];
    for(const [x,y,w,h,t] of pads) {
      for(let i=0;i<5;i++) {
        const u=(i-2)/2;
        b.tuft(x+u*w*.66,y-h*.64*(1-u*u),w*(.37+.12*b.rand()),h*(.72+.23*b.rand()),t,.7);
      }
    }
    return b;
  }
  return {Plant,bonsai,bark,moss,bayer,leaf};
})();
