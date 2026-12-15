'use strict';
const PixelIcons = (() => {
  const marks=[];
  let previousPhase=-1;
  function path(ctx,points,fill,stroke) {
    ctx.beginPath();
    for(const [i,[x,y]] of points.entries()) {
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}
  }
  function glyph(type) {
    const canvas=document.createElement('canvas');
    canvas.width=28;canvas.height=26;
    canvas.className='glyph';canvas.setAttribute('aria-hidden','true');
    const ctx=canvas.getContext('2d');
    const rim='#554f40', face='#edeee0';
    ctx.lineWidth=1.25;ctx.lineJoin='round';
    if(type==='folder'||type==='open') {
      path(ctx,[[2,7],[3,4],[10,4],[13,7],[23,7],[24,9],[24,22],[2,22]],'#d7d9bd',rim);
      const front=type==='open'?[[2,22],[5,11],[27,10],[23,22]]:[[2,9],[24,9],[24,22],[2,22]];
      path(ctx,front,face,rim);
    } else {
      path(ctx,[[6,2],[16,2],[22,8],[22,24],[6,24]],face,rim);
      path(ctx,[[16,2],[16,8],[22,8]],'#d9d9be',rim);
      if(type==='text')for(let y=12;y<=19;y+=3)path(ctx,[[9,y],[y===18?15:19,y]],null,'#949581');
    }
    const data=ctx.getImageData(0,0,28,26);
    for(let y=0;y<26;y++)for(let x=0;x<28;x++) {
      const i=(y*28+x)*4;
      const grain=TreeArt.bayer[(x&3)+4*(y&3)];
      if(data.data[i+3]<72+grain*4){data.data[i+3]=0;continue}
      data.data[i+3]=255;
      const ridge=y<10&&x<14, ink=data.data[i]<200;
      const delta=ink?(grain-8)*3:(grain>13?-17:1);
      data.data[i]+=delta;data.data[i+1]+=delta+(ridge&&grain>8?8:0);data.data[i+2]+=delta-(ridge?14:0);
    }
    ctx.putImageData(data,0,0);return canvas;
  }
  function inkTile(phase=0) {
    const tile=document.createElement('canvas');tile.width=16;tile.height=16;
    const brush=tile.getContext('2d');
    for(let y=0;y<16;y++)for(let x=0;x<16;x++) {
      const d=TreeArt.bayer[(x&3)+(y&3)*4];
      const crown=y<4 && (x+y)%4!==0;
      const glint=(x+3*y+phase)%9<2?1:0;
      brush.fillStyle=crown?TreeArt.moss[(d>7?4:2)+glint]:TreeArt.bark[d>10?3:1];
      brush.fillRect(x,y,1,1);
    }
    return tile;
  }
  function ink(ctx,width,height,phase=0) {
    ctx.globalCompositeOperation='source-in';
    ctx.fillStyle=ctx.createPattern(inkTile(phase),'repeat');ctx.fillRect(0,0,width,height);
    ctx.globalCompositeOperation='source-over';
  }
  function signature(canvas) {
    const letters=[
      ['00000','00000','10001','10001','10001','10011','01101','00000','00000'],
      ['110','010','010','010','010','010','011','000','000'],
      ['00000','00000','10001','10001','10001','01111','00001','10001','01110'],
      ['00000','00000','01111','10000','01110','00001','11110','00000','00000']
    ];
    canvas.width=42;canvas.height=18;
    const ctx=canvas.getContext('2d');
    let left=0;
    for(const letter of letters) {
      letter.forEach((row,y)=>[...row].forEach((bit,x)=>{if(bit==='1')ctx.fillRect(left+2*x,2*y,2,2)}));
      left+=2*(letter[0].length+1);
    }
    marks.push(canvas);ink(ctx,canvas.width,canvas.height);
  }
  function social(canvas) {
    canvas.width=22;canvas.height=22;
    const img=new Image();
    img.onload=()=>{
      const ctx=canvas.getContext('2d');
      ctx.drawImage(img,0,0,22,22);marks.push(canvas);ink(ctx,22,22);
    };
    img.src=canvas.dataset.src;
  }
  function breathe(time) {
    const phase=Math.floor(time*1.3)%9;
    if(phase===previousPhase)return;
    previousPhase=phase;
    for(const canvas of marks)ink(canvas.getContext('2d'),canvas.width,canvas.height,phase);
  }
  function arrow(down) {
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=18;canvas.setAttribute('aria-hidden','true');
    const ctx=canvas.getContext('2d');
    ctx.save();
    ctx.fillStyle='#41433f';
    if(down){ctx.translate(0,18);ctx.scale(1,-1)}
    ctx.fillRect(8,3,3,13);
    for(let i=0;i<5;i++) {
      ctx.fillRect(7-i,4+i,2,3);ctx.fillRect(10+i,4+i,2,3);
    }
    ctx.restore();return canvas;
  }
  return {glyph,signature,social,breathe,arrow};
})();
