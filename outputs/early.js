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
