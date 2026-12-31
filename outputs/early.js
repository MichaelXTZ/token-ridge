/* Runs BEFORE app.js: intercept chart->texture draws.
   Right-arm print must read horizontally; uploaded 8K art must replace generated chart on the jacket. */
(()=>{window.__TR={arm:false,custom:null};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.locations button');if(b)window.__TR.arm=/右臂/.test(b.textContent)},true);
const orig=CanvasRenderingContext2D.prototype.drawImage;
function temp(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
CanvasRenderingContext2D.prototype.drawImage=function(src,...a){try{
 const chart=document.querySelector('#chart');
 if(chart&&src===chart&&this.canvas!==chart&&this.canvas.width>=800&&(window.__TR.arm||window.__TR.custom)){
  let s=src;
  if(window.__TR.custom){const c=temp(chart.width,chart.height),x=c.getContext('2d'),img=window.__TR.custom;
   const k=Math.max(c.width/img.width,c.height/img.height);x.fillStyle='#0a0a0a';x.fillRect(0,0,c.width,c.height);
   orig.call(x,img,(c.width-img.width*k)/2,(c.height-img.height*k)/2,img.width*k,img.height*k);s=c}
  if(window.__TR.arm){const c=temp(s.width,s.height),x=c.getContext('2d');
   x.fillStyle='#0a0a0a';x.fillRect(0,0,c.width,c.height);x.translate(c.width/2,c.height/2);x.rotate(-Math.PI/2);
   orig.call(x,s,-s.width/2,-s.height/2);s=c}
  return orig.call(this,s,...a)}
}catch(e){}
 return orig.call(this,src,...a)};
})();
/* v2 broad: any rotated print draw (arm) counter-rotated; custom art substitutes print-like source */
(()=>{const prev=CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage=function(src,...a){try{
 const w=src&&(src.naturalWidth||src.width),h=src&&(src.naturalHeight||src.height);
 const t=this.getTransform?this.getTransform():{b:0,c:0};
 const rotated=Math.abs(t.b)>0.01||Math.abs(t.c)>0.01;
 const printLike=w>=600&&h>=300&&w/h>1.2&&w/h<2.4&&this.canvas.width>=600;
 if(printLike&&(rotated||window.__TR.custom)){
  let s=src;
  if(window.__TR.custom&&src!==window.__TR.custom){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),img=window.__TR.custom,k=Math.max(w/img.width,h/img.height);x.fillStyle='#0a0a0a';x.fillRect(0,0,w,h);prev.call(x,img,(w-img.width*k)/2,(h-img.height*k)/2,img.width*k,img.height*k);s=c}
  if(rotated){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#0a0a0a';x.fillRect(0,0,w,h);x.translate(w/2,h/2);x.rotate(-Math.PI/2);prev.call(x,s,-w/2,-h/2);s=c}
  return prev.call(this,s,...a)}
}catch(e){}
 return prev.call(this,src,...a)};
})();
/* v3 capture Three canvas textures; rotate arm print horizontal in texture space */
(()=>{window.__TR.textures=[];
try{if(window.THREE&&THREE.CanvasTexture){const O=THREE.CanvasTexture;function CT(...a){const t=new O(...a);window.__TR.textures.push(t);return t}CT.prototype=O.prototype;THREE.CanvasTexture=CT}}catch(e){}
function fix(){try{(window.__TR.textures||[]).forEach(tex=>{const cv=tex.image;if(!cv||cv.width<512)return;const x=cv.getContext('2d');if(!x)return;
 const W=cv.width,H=cv.height,d=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0,n=0;
 for(let yy=0;yy<H;yy+=2)for(let xx=0;xx<W;xx+=2){const i=(yy*W+xx)*4,r=d[i],g=d[i+1],b=d[i+2];if(Math.max(r,g,b)-Math.min(r,g,b)>45){n++;if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy}}
 if(n<200)return;const bw=x1-x0,bh=y1-y0;if(bw<40||bh<40)return;
 const pad=8;x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(W,x1+pad);y1=Math.min(H,y1+pad);
 const rw=x1-x0,rh=y1-y0,region=document.createElement('canvas');region.width=rw;region.height=rh;
 region.getContext('2d').drawImage(cv,x0,y0,rw,rh,0,0,rw,rh);
 const si=((Math.floor((y0+y1)/2)*W)+Math.max(0,x0-6))*4;
 x.fillStyle='rgb('+d[si]+','+d[si+1]+','+d[si+2]+')';x.fillRect(x0,y0,rw,rh);
 if(window.__TR.custom){const img=window.__TR.custom,k=Math.min(rw/img.width,rh/img.height),w=img.width*k,h=img.height*k;
  x.drawImage(img,x0+(rw-w)/2,y0+(rh-h)/2,w,h)}
 else if(window.__TR.arm&&rh>rw){const s=rw/rh,w=rw,h=rw*rw/rh;
  x.save();x.translate(x0+rw/2,y0+rh/2);x.rotate(Math.PI/2);x.scale(s,s);x.drawImage(region,-rw/2,-rh/2);x.restore()}
 else{x.drawImage(region,x0,y0)}
 tex.needsUpdate=true})}catch(e){}}
let timer;function schedule(){clearTimeout(timer);timer=setTimeout(fix,450)}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.locations button,#tones,#colors'))schedule()},true);
document.addEventListener('change',e=>{if(e.target.type==='file')setTimeout(schedule,800)},true);
document.addEventListener('drop',()=>setTimeout(schedule,1000),true);
})();
/* v4 track all 2d canvases; rotate saturated print region on arm */
(()=>{const seen=new Set();const og=HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext=function(t,...a){const r=og.call(this,t,...a);if(t==='2d')seen.add(this);return r};
try{if(window.THREE&&THREE.Texture){const O=THREE.Texture;function TX(...a){const t=new O(...a);window.__TR.textures.push(t);return t}TX.prototype=O.prototype;Object.assign(TX,O);THREE.Texture=TX}}catch(e){}
function fixCanvas(cv){try{if(!cv||cv.width<512||cv.id==='chart')return;const x=cv.getContext('2d');const W=cv.width,H=cv.height,d=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0,n=0;
 for(let yy=0;yy<H;yy+=2)for(let xx=0;xx<W;xx+=2){const i=(yy*W+xx)*4,r=d[i],g=d[i+1],b=d[i+2];if(Math.max(r,g,b)-Math.min(r,g,b)>45){n++;x0=Math.min(x0,xx);x1=Math.max(x1,xx);y0=Math.min(y0,yy);y1=Math.max(y1,yy)}}
 if(n<200)return;x0=Math.max(0,x0-8);y0=Math.max(0,y0-8);x1=Math.min(W,x1+8);y1=Math.min(H,y1+8);const rw=x1-x0,rh=y1-y0;if(rw<40||rh<40)return;
 const region=document.createElement('canvas');region.width=rw;region.height=rh;region.getContext('2d').drawImage(cv,x0,y0,rw,rh,0,0,rw,rh);
 const si=((Math.floor((y0+y1)/2)*W)+Math.max(0,x0-6))*4;x.fillStyle='rgb('+d[si]+','+d[si+1]+','+d[si+2]+')';x.fillRect(x0,y0,rw,rh);
 if(window.__TR.custom){const img=window.__TR.custom,k=Math.min(rw/img.width,rh/img.height);x.drawImage(img,x0+(rw-img.width*k)/2,y0+(rh-img.height*k)/2,img.width*k,img.height*k)}
 else if(window.__TR.arm&&rh>rw){x.save();x.translate(x0+rw/2,y0+rh/2);x.rotate(Math.PI/2);x.scale(rw/rh,rw/rh);x.drawImage(region,-rw/2,-rh/2);x.restore()}
 else x.drawImage(region,x0,y0);
 (window.__TR.textures||[]).forEach(t=>{if(t.image===cv)t.needsUpdate=true})}catch(e){}}
function run(){seen.forEach(fixCanvas)}
let tm;function sched(){clearTimeout(tm);tm=setTimeout(run,650)}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.locations button,#tones,#colors'))sched()},true);
document.addEventListener('change',e=>{if(e.target.type==='file')setTimeout(sched,900)},true);
document.addEventListener('drop',()=>setTimeout(sched,1100),true);setInterval(()=>{if(window.__TR.arm||window.__TR.custom)run()},900);
})();
setInterval(()=>{if(window.__TR.arm||window.__TR.custom)run()},900);
