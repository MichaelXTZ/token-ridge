/* TOKEN RIDGE atelier layer v3 — luxury references: Porsche / Mercedes-Benz / Ferrari / Rolex.
   Gemini critique applied (Helium was paywalled in-account; Auto+search used). Grok check pending. */
(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const PROMPT=`你是我专属的「数据热力图印刷设计师」。请为 TOKEN RIDGE TR-01 山地硬壳定制一张可直接印在衣服上的 8K 热力图。

【先向我要数据，禁止编造】
第一步只问我三件事，等我回复后再生成：1) 平台与用户名（如 Muse / Codex / GitHub）；2) 我的真实用量数据（我会粘贴 CSV/JSON/截图，或逐日数字）；3) 偏好配色（石墨绿 / 熔岩橙 / 冰川蓝 / 香槟金）与印制位置（后背 / 胸前 / 右臂）。没有真实数据时绝不许虚构数字、日期或总量。

【画面规格 · 必须严格执行】
- 画布：7680×4320 px（8K，16:9 横版），sRGB，PNG 导出；若你的工具上限低于 8K，先以最高分辨率生成再无损放大到 7680×4320，并明确告诉我原始分辨率。
- 构图：GitHub 贡献图式热力矩阵——横轴 52 周、纵轴 7 天（Mon–Sun），圆角方格（圆角≈格宽 22%），格距均匀，四周留白 ≥6% 安全边距，重要内容不贴边。
- 数据映射：颜色深浅严格对应我给的每日用量分位（5 档），零用量为近黑灰；图例 Less→More 五档与矩阵同色阶。
- 文字（全部横向、从左到右阅读，右臂印制也必须横着，禁止竖排/旋转文字）：顶部小字平台名 + @用户名；主标题为总用量（如 2.4B TOKENS）；底部月份 Jan–Dec、图例、年份。字体用现代无衬线，字距拉开，层级克制，像奢侈品官网排版。
- 质感：深黑底（#0A0A0A）或透明底二选一并说明；格子带极细高光与微妙纵深，禁止廉价荧光、禁止杂乱装饰、禁止水印、禁止多余 Logo、禁止错别字与乱码。
- 印刷安全：所有文字与格子边缘锐利、无压缩噪点、无半透明脏边；缩放到 30cm 宽印在硬壳面料上仍清晰。

【交付】
直接输出最终图片文件（不要只给描述）。输出后附一行核对清单：分辨率 / 是否横向 / 数据来源 / 配色 / 底色。任何一项不达标，先自检重做再交付。`;
const css=`
:root{--ink:#f5f2ea;--mut:#9a968c;--gold:#c8a96a;--line:rgba(245,242,234,.14)}
html{background:#050505}body{background:#050505!important;color:var(--ink)!important;font-family:Inter,system-ui,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif!important}
::selection{background:var(--gold);color:#000}:focus-visible{outline:1px solid var(--gold)!important;outline-offset:3px}
#stage{background:radial-gradient(ellipse 70% 55% at 50% 38%,#2b2b2e 0%,#141415 45%,#050505 78%)!important;position:relative}
#stage:before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 90% 90% at 50% 45%,transparent 55%,rgba(0,0,0,.75) 100%);z-index:2}
#stage canvas{filter:contrast(1.06) saturate(.92)}
header,#navline{color:var(--ink)!important}header button,#home,#about{background:transparent!important;color:var(--ink)!important;border-color:var(--line)!important;letter-spacing:.18em}
#intro{color:var(--ink)!important}#intro h1{font-weight:200!important;letter-spacing:.01em!important;line-height:1.02!important;font-size:clamp(44px,4.6vw,76px)!important}
#intro p{color:var(--mut)!important;font-weight:300;letter-spacing:.04em;line-height:1.9}
#upload{background:var(--ink)!important;color:#050505!important;border:1px solid var(--ink)!important;border-radius:999px!important;padding:14px 30px!important;letter-spacing:.14em;font-weight:500;transition:.45s cubic-bezier(.22,1,.36,1)}
#upload:hover{background:transparent!important;color:var(--ink)!important}
#details{color:var(--mut)!important;letter-spacing:.2em}
#rail button{color:var(--mut)!important;letter-spacing:.3em;background:transparent!important;border-color:transparent!important}
#rail button[aria-pressed=true]{color:var(--ink)!important;border-bottom:1px solid var(--gold)!important}
#tools button{background:rgba(10,10,10,.55)!important;color:var(--ink)!important;border:1px solid var(--line)!important;border-radius:999px!important;backdrop-filter:blur(12px);transition:.4s}
#tools button:hover{border-color:var(--gold)!important;color:var(--gold)!important}
aside{background:#0a0a0a!important;color:var(--ink)!important;border-left:1px solid var(--line)!important;scrollbar-width:thin;scrollbar-color:#333 transparent}
aside h2{font-weight:200!important;letter-spacing:.02em!important}aside h2:before{content:'ATELIER — BESPOKE PRINT';display:block;font-size:10px;letter-spacing:.42em;color:var(--gold);margin-bottom:14px;font-weight:500}
aside *{border-color:var(--line)!important}aside label,aside legend,aside h3{color:var(--mut)!important;letter-spacing:.24em!important;font-size:11px!important;text-transform:uppercase}
aside p{color:var(--mut)!important;line-height:1.8}
#locations button,#sizes button{background:transparent!important;color:var(--mut)!important;border:1px solid var(--line)!important;border-radius:999px!important;padding:10px 18px!important;letter-spacing:.12em;transition:.4s}
#locations button:hover,#sizes button:hover{color:var(--ink)!important;border-color:rgba(245,242,234,.5)!important}
#locations button[aria-pressed=true],#sizes button[aria-pressed=true]{background:var(--ink)!important;color:#050505!important;border-color:var(--ink)!important}
aside input[type=text],aside input:not([type]){background:transparent!important;color:var(--ink)!important;border:0!important;border-bottom:1px solid var(--line)!important;border-radius:0!important;padding:10px 2px!important}
aside input:focus{border-bottom-color:var(--gold)!important;outline:none!important}
#enlarge{background:#000!important;border:1px solid var(--line)!important;border-radius:6px!important;overflow:hidden;transition:.5s cubic-bezier(.22,1,.36,1)}
#enlarge:hover{border-color:rgba(200,169,106,.65)!important;transform:translateY(-2px)}
#source{width:100%;background:transparent!important;color:var(--gold)!important;border:1px solid rgba(200,169,106,.55)!important;border-radius:999px!important;padding:13px 20px!important;letter-spacing:.16em;cursor:pointer;transition:.4s}
#source:hover{background:var(--gold)!important;color:#050505!important}
#buy{background:var(--ink)!important;color:#050505!important;border:1px solid var(--ink)!important;border-radius:999px!important;padding:18px!important;letter-spacing:.22em;font-weight:600;transition:.45s cubic-bezier(.22,1,.36,1)}
#buy:hover{background:transparent!important;color:var(--ink)!important}
#save{background:transparent!important;color:var(--ink)!important;border:1px solid var(--line)!important;border-radius:999px!important;padding:16px!important;letter-spacing:.18em}
#shipping{color:var(--mut)!important;background:transparent!important}footer{color:#55524b!important;letter-spacing:.14em}
.atelier{margin:22px 0;padding:26px 0 4px;border-top:1px solid var(--line)}
.atelier .eyebrow{font-size:10px;letter-spacing:.42em;color:var(--gold);margin-bottom:16px}
.atelier .steps{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;margin-bottom:18px}
.atelier .step b{display:block;font-weight:200;font-size:26px;color:var(--ink);margin-bottom:6px}
.atelier .step span{font-size:11px;color:var(--mut);letter-spacing:.08em;line-height:1.7;display:block}
.atelier .drop{border:1px dashed rgba(245,242,234,.3);border-radius:6px;padding:26px 18px;text-align:center;cursor:pointer;transition:.4s;color:var(--mut);letter-spacing:.14em;font-size:12px;line-height:2}
.atelier .drop:hover,.atelier .drop.over{border-color:var(--gold);color:var(--ink);background:rgba(200,169,106,.06)}
.atelier .status{font-size:11px;color:var(--gold);letter-spacing:.1em;margin-top:12px;min-height:16px;line-height:1.8}
.atelier details{margin-top:14px}.atelier summary{cursor:pointer;color:var(--mut);font-size:11px;letter-spacing:.24em}
.atelier pre{white-space:pre-wrap;font-size:11px;line-height:1.9;color:#cfcbc2;background:#000;border:1px solid var(--line);border-radius:6px;padding:16px;max-height:260px;overflow:auto}
@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
#intro,#rail,#tools,aside{animation:rise .9s cubic-bezier(.22,1,.36,1) both}aside{animation-delay:.15s}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* --- replace CSV import with prompt-copy + 8K upload --- */
const chart=$('#chart');let custom=null,bypass=false;
const file=document.createElement('input');file.type='file';file.accept='image/png,image/jpeg,image/webp';file.hidden=true;document.body.appendChild(file);
$$('input[type=file]').forEach(i=>{if(i!==file){i.disabled=true;i.style.display='none'}});
function status(t){const s=$('.atelier .status');if(s)s.textContent=t}
async function copyPrompt(btn){try{await navigator.clipboard.writeText(PROMPT)}catch(e){const t=document.createElement('textarea');t.value=PROMPT;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}
 const old=btn.textContent;btn.textContent='✓ 已复制 — 粘贴到你的 AI';status('提示词已复制。粘贴到你的 AI，回答它的三个问题，生成 8K 图后回到这里上传。');setTimeout(()=>btn.textContent=old,3200)}
function swap(id,text,fn){const el=$(id);if(!el)return null;const c=el.cloneNode(true);c.textContent=text;el.replaceWith(c);c.addEventListener('click',e=>{e.preventDefault();fn(c)});return c}
swap('#source','01 · 复制最强 AI 提示词',copyPrompt);
swap('#upload','上传 8K 热力图 ↗',()=>file.click());
const box=document.createElement('section');box.className='atelier';
box.innerHTML=`<div class=eyebrow>YOUR DATA, YOUR MASTERPIECE</div><div class=steps><div class=step><b>01</b><span>复制上方最强提示词</span></div><div class=step><b>02</b><span>粘贴到你自己的 AI，生成 8K 热力图</span></div><div class=step><b>03</b><span>上传 8K 图，在此预览上身效果</span></div></div><div class=drop role=button tabindex=0>03 · 上传 8K 热力图<br>PNG / JPG / WebP · 点击或拖放至此 · 建议 7680×4320</div><div class=status></div><details><summary>查看提示词全文</summary><pre></pre></details>`;
box.querySelector('pre').textContent=PROMPT;
const anchor=$('#enlarge');if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor.nextSibling);
const drop=box.querySelector('.drop');
drop.addEventListener('click',()=>file.click());
drop.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')file.click()});
['dragover','dragenter'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over')}));
drop.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)load(f)});
file.addEventListener('change',()=>{if(file.files[0])load(file.files[0])});
function drawCustom(){if(!custom||!chart)return;const x=chart.getContext('2d'),W=chart.width,H=chart.height;
 const s=Math.max(W/custom.width,H/custom.height),w=custom.width*s,h=custom.height*s;
 x.save();x.fillStyle='#0a0a0a';x.fillRect(0,0,W,H);x.drawImage(custom,(W-w)/2,(H-h)/2,w,h);x.restore()}
function currentLoc(){return $$('#locations button').find(b=>b.getAttribute('aria-pressed')==='true')||$$('#locations button')[0]}
function applyPlacement(btn){if(!btn)return;
 if(/右臂/.test(btn.textContent)&&chart){ /* horizontal on right arm: pre-rotate -90deg so print reads left-to-right across the arm */
  const copy=document.createElement('canvas');copy.width=chart.width;copy.height=chart.height;
  copy.getContext('2d').drawImage(chart,0,0);const x=chart.getContext('2d');
  x.save();x.fillStyle='#0a0a0a';x.fillRect(0,0,chart.width,chart.height);
  x.translate(chart.width/2,chart.height/2);x.rotate(-Math.PI/2);
  x.drawImage(copy,-copy.width/2,-copy.height/2);x.restore();
  bypass=true;btn.click();bypass=false;
  setTimeout(()=>{chart.getContext('2d').drawImage(copy,0,0)},350);
 }else{bypass=true;btn.click();bypass=false}}
function load(f){if(!/^image\//.test(f.type)){status('请选择图片文件（PNG / JPG / WebP）。');return}
 const url=URL.createObjectURL(f),img=new Image();
 img.onload=()=>{custom=img;drawCustom();applyPlacement(currentLoc());
  const k=img.width>=7000?'8K 规格 ✓':img.width>=3800?'接近 4K，建议导出 7680×4320 以获得最佳印刷效果':'分辨率偏低，建议让 AI 导出 7680×4320（8K）';
  status('已上身预览 · '+img.width+'×'+img.height+' · '+k);URL.revokeObjectURL(url)};
 img.onerror=()=>status('图片读取失败，请换一张 PNG / JPG 再试。');img.src=url}
/* right-arm horizontal + keep custom art when other controls redraw */
document.addEventListener('click',e=>{const b=e.target.closest('#locations button');
 if(b&&!bypass&&/右臂/.test(b.textContent)){e.preventDefault();e.stopPropagation();applyPlacement(b)}},true);
document.addEventListener('click',e=>{if(!custom||bypass)return;
 if(e.target.closest('#tones,#colors,#identity,#sizes'))setTimeout(()=>{drawCustom();applyPlacement(currentLoc())},60)});
})();

/* v3.1 selector patch: intro/rail/tools/locations/identity are classes */
(()=>{const css=`.intro{color:var(--ink)!important}.intro h1{font-weight:200!important;letter-spacing:.01em!important;line-height:1.02!important;font-size:clamp(44px,4.6vw,76px)!important}.intro p{color:var(--mut)!important;font-weight:300;letter-spacing:.04em;line-height:1.9}.rail button{color:var(--mut)!important;letter-spacing:.3em;background:transparent!important;border-color:transparent!important}.rail button[aria-pressed=true]{color:var(--ink)!important;border-bottom:1px solid var(--gold)!important}.tools button{background:rgba(10,10,10,.55)!important;color:var(--ink)!important;border:1px solid var(--line)!important;border-radius:999px!important;backdrop-filter:blur(12px)}.tools button:hover{border-color:var(--gold)!important;color:var(--gold)!important}.locations button{background:transparent!important;color:var(--mut)!important;border:1px solid var(--line)!important;border-radius:999px!important;padding:10px 18px!important;letter-spacing:.12em;transition:.4s}.locations button:hover{color:var(--ink)!important}.locations button[aria-pressed=true]{background:var(--ink)!important;color:#050505!important;border-color:var(--ink)!important}.panel>section,.panel section{background:transparent!important;color:var(--ink)!important;border:0!important;border-top:1px solid var(--line)!important;border-radius:0!important;box-shadow:none!important}.panel b,.panel strong,.price{color:var(--ink)!important}.micro,#help,.trust-strip,.hint{color:var(--mut)!important}#fit{background:transparent!important;color:var(--mut)!important;border:1px solid var(--line)!important;border-radius:999px!important}.intro,.rail,.tools{animation:rise .9s cubic-bezier(.22,1,.36,1) both}`;
const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
const chart=document.querySelector('#chart');let bypass=false,custom=false;
const cur=()=>[...document.querySelectorAll('.locations button')].find(b=>b.getAttribute('aria-pressed')==='true');
function place(btn){if(!btn||!chart)return;if(/右臂/.test(btn.textContent)){const c=document.createElement('canvas');c.width=chart.width;c.height=chart.height;c.getContext('2d').drawImage(chart,0,0);const x=chart.getContext('2d');x.save();x.fillStyle='#0a0a0a';x.fillRect(0,0,chart.width,chart.height);x.translate(chart.width/2,chart.height/2);x.rotate(-Math.PI/2);x.drawImage(c,-c.width/2,-c.height/2);x.restore();bypass=true;btn.click();bypass=false;setTimeout(()=>chart.getContext('2d').drawImage(c,0,0),350)}else{bypass=true;btn.click();bypass=false}}
document.addEventListener('click',e=>{const b=e.target.closest('.locations button');if(b&&!bypass&&/右臂/.test(b.textContent)){e.preventDefault();e.stopPropagation();place(b)}},true);
document.addEventListener('change',e=>{if(e.target.type==='file'&&e.target.files&&e.target.files[0]){custom=true;setTimeout(()=>place(cur()),700)}},true);
document.addEventListener('drop',()=>{custom=true;setTimeout(()=>place(cur()),900)},true);
document.addEventListener('click',e=>{if(custom&&!bypass&&e.target.closest('#tones,#colors,.identity,#sizes'))setTimeout(()=>place(cur()),220)});
})();

/* v3.2 dark cinematic viewer + register 8K art for early.js */
(()=>{const css=`.viewer{background:radial-gradient(ellipse 75% 60% at 58% 40%,#2e2e31 0%,#151516 48%,#050505 82%)!important;color:var(--ink)!important}#stage{background:transparent!important;border-radius:0!important;box-shadow:none!important}.intro{color:var(--ink)!important}.intro h1{color:var(--ink)!important;font-weight:200!important}.intro .eyebrow{color:var(--gold)!important;letter-spacing:.42em!important}.intro p,.spec{color:var(--mut)!important}.logo{color:var(--ink)!important}#about{color:var(--mut)!important}.ghost{-webkit-text-stroke:1px rgba(245,242,234,.16)!important;color:transparent!important}.rail,.tools{background:transparent!important}aside h2,.heading strong,.heading span{color:var(--ink)!important}.panel>section:nth-of-type(odd),.panel>section:nth-of-type(even){background:var(--frost-grey,#e2e6eb)!important;border-radius:2px!important;box-shadow:0 1px 6px rgba(20,23,26,.05)!important}.panel section>span,.panel section>b{color:var(--mut)!important;letter-spacing:.18em}#source{flex:1;width:auto}.atelier .steps{gap:8px}.atelier .step span{font-size:10px}#stage canvas{filter:brightness(.94) contrast(1.08) saturate(.9)}`;
const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
function reg(f){if(!f||!/^image\//.test(f.type))return;const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{window.__TR=window.__TR||{};window.__TR.custom=i};i.src=u}
document.addEventListener('change',e=>{if(e.target.type==='file')reg(e.target.files&&e.target.files[0])},true);
document.addEventListener('drop',e=>reg(e.dataTransfer&&e.dataTransfer.files[0]),true);
})();

/* v3.3 ChatGPT critique: focus mode, narrower panel, sharp radius */
(()=>{const css=`aside{width:min(392px,100vw)!important}.intro{max-width:400px}.panel section,.atelier .drop,#enlarge{border-radius:2px!important}body.focus aside,body.focus .intro,body.focus .rail{opacity:0;pointer-events:none;transform:translateX(24px)}aside,.intro,.rail{transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1)}#focusBtn{position:fixed;right:22px;bottom:22px;z-index:60;background:rgba(10,10,10,.55);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:11px 20px;letter-spacing:.24em;font-size:10px;cursor:pointer;backdrop-filter:blur(12px)}#focusBtn:hover{border-color:var(--gold);color:var(--gold)}`;
const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
const b=document.createElement('button');b.id='focusBtn';b.textContent='FOCUS';b.onclick=()=>{document.body.classList.toggle('focus');b.textContent=document.body.classList.contains('focus')?'EXIT':'FOCUS'};document.body.appendChild(b);
})();

/* v3.4 panel contrast + button nowrap */
(()=>{const css=`.locations button,#sizes button{white-space:nowrap!important}.locations button svg{display:none!important}.identity input,.panel input{background:transparent!important;color:var(--ink)!important;border-bottom:1px solid var(--line)!important}aside,aside section,aside div{color:var(--ink)}aside h2{color:var(--ink)!important;opacity:1!important}.panel{opacity:1!important}`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

(()=>{const css=`
html body aside{--panel-surface:var(--frost-grey,#e2e6eb);--panel-ink:#14171a;--panel-muted:#525c68;--panel-border:#6d7883;background:#fff!important;color:var(--panel-ink)!important;color-scheme:light}
html body aside .panel>*{background:var(--panel-surface)!important;color:var(--panel-ink)!important;border:1px solid var(--panel-border)!important;border-radius:2px!important;padding:14px!important;box-shadow:0 1px 6px rgba(20,23,26,.05)!important}
html body aside .panel>.tr-stepnav{position:sticky;padding:0 12px!important}
html body aside .panel>section,.panel .atelier{border-top:1px solid var(--panel-border)!important}
html body aside .panel,html body aside .panel *{color:var(--panel-ink)!important;border-color:var(--panel-border)!important;text-shadow:none}
html body aside .panel small,html body aside .panel #hint,html body aside .panel .tone-names,html body aside .panel .trust-strip,html body aside .panel .bottom,html body aside .panel .atelier .eyebrow,html body aside .panel .atelier .status,html body aside .panel .atelier summary{color:var(--panel-muted)!important}
html body aside .panel #enlarge,html body aside .panel #chart{background:var(--panel-surface)!important}
html body aside .panel input,html body aside .panel select,html body aside .panel textarea,html body aside .panel .handle,html body aside .panel #face{background:#fff!important;color:var(--panel-ink)!important;border:1px solid #6d7883!important;border-radius:2px!important}
html body aside .panel .handle input{background:transparent!important;border:0!important}
html body aside .panel input::placeholder{color:#525c68!important;opacity:1}
html body aside .panel button{color:var(--panel-ink)!important;text-shadow:none!important}
html body aside .panel button:not(#colors button):not(#tones button){background:#f8f9fa!important;border:1px solid #6d7883!important}
html body aside .panel button:not(#colors button):not(#tones button):hover{background:#d4dbe3!important;color:#111317!important}
html body aside .panel button:not(#colors button):not(#tones button):active{background:#c5cdd6!important;color:#111317!important}
html body aside .panel .locations button,html body aside .panel #sizes button{background:#f8f9fa!important;color:var(--panel-ink)!important;border:1px solid #6d7883!important}
html body aside .panel .locations button[aria-pressed=true]:not(#colors button):not(#tones button),html body aside .panel #sizes button[aria-pressed=true]:not(#colors button):not(#tones button){background:#c5cdd6!important;color:#14171a!important;outline:1px solid #384553!important;outline-offset:1px;box-shadow:0 2px 6px rgba(20,23,26,.12)!important;transform:translateY(-1px)}
html body aside .panel #source,html body aside .panel #fit,html body aside .panel #save{background:#f8f9fa!important;color:#3d454e!important;border:1px solid #6d7883!important}
html body aside .panel #buy{background:#f8f9fa!important;color:var(--panel-ink)!important;border:1px solid #6d7883!important}
html body aside .panel #buy:hover{background:#d4dbe3!important;color:#14171a!important}
html body aside .panel :disabled:not(#colors button):not(#tones button),html body aside .panel [aria-disabled=true]:not(#colors button):not(#tones button){background:#d6dbe1!important;color:#525c68!important;border-color:#6d7883!important;cursor:not-allowed!important;opacity:1}
html body aside .panel button:focus-visible,html body aside .panel input:focus-visible,html body aside .panel select:focus-visible,html body aside .panel textarea:focus-visible{outline:2px solid #005b91!important;outline-offset:2px}
html body aside .tr-stepnav{background:var(--panel-surface)!important;color:var(--panel-ink)!important;border:1px solid var(--panel-border)!important;box-shadow:0 1px 6px rgba(20,23,26,.05)!important}
html body aside #tr-stepnav-list{background:var(--panel-surface)!important;border:1px solid var(--panel-border)!important}
html body aside #tr-stepnav-list button{color:var(--panel-ink)!important}
html body aside .tr-stepnav button{color:var(--panel-ink)!important;text-shadow:none!important}
html body aside .tr-stepnav button:hover{background:#d4dbe3!important;color:#14171a!important}
html body aside .tr-stepnav button:active{background:#c5cdd6!important;color:#14171a!important}
html body aside #help{color:var(--panel-muted)!important;text-shadow:none!important}
html body aside #help:hover{color:#14171a!important}
html body aside .site-footer{color:var(--panel-muted)!important;border-color:var(--panel-border)!important}
html body aside .panel .atelier pre{background:#f8f9fa!important;color:var(--panel-ink)!important;border:1px solid var(--panel-border)!important}
html body aside .panel .atelier .drop{background:#f8f9fa!important;color:var(--panel-ink)!important;border:1px dashed #6d7883!important}
html body aside .panel .atelier .drop:hover,html body aside .panel .atelier .drop.over{background:#d4dbe3!important;color:#14171a!important;border-color:#384553!important}
html body aside .panel #tones button::after{color:#fff!important}
html body aside .panel #tones button[aria-pressed=true]::before,html body aside .panel #colors button[aria-pressed=true]::before{outline:1px solid #14171a!important;outline-offset:3px;box-shadow:0 0 0 2px #fff!important}
html body aside .panel #tones button:active::before,html body aside .panel #colors button:active::before{transform:scale(.94)}
html body aside .panel [aria-invalid=true],html body aside .panel :invalid{border-color:#9b2415!important}
html body dialog{background:var(--frost-grey,#e2e6eb)!important;color:#14171a!important;border:1px solid #6d7883!important;color-scheme:light}
html body dialog p,html body dialog label,html body dialog small,html body dialog strong,html body dialog .row{color:#14171a!important}
html body dialog input,html body dialog select,html body dialog textarea{background:#fff!important;color:#14171a!important;border:1px solid #6d7883!important}
html body dialog input::placeholder,html body dialog textarea::placeholder{color:#525c68!important;opacity:1}
html body dialog button:not(.action){background:#f8f9fa!important;color:#14171a!important;border:1px solid #6d7883!important}
html body dialog button:hover{background:#d4dbe3!important;color:#14171a!important}
html body dialog button:active{background:#c5cdd6!important;color:#14171a!important}
html body dialog .action{background:#f8f9fa!important;color:#14171a!important;border:1px solid #6d7883!important}
html body dialog .action:hover{background:#d4dbe3!important;color:#14171a!important}
html body dialog #msg{color:#9b2415!important}
html body dialog .warm{color:#525c68!important}
html body dialog [aria-invalid=true],html body dialog :invalid{border-color:#9b2415!important}
html body dialog :disabled{background:#d6dbe1!important;color:#525c68!important;border-color:#6d7883!important;opacity:1}
html body dialog :focus-visible{outline:2px solid #005b91!important;outline-offset:2px}
html body dialog .action:active{background:#c5cdd6!important;color:#14171a!important}
html,body{background:#fff!important;color:#14171a!important;color-scheme:light}
:root{--ink:#14171a;--mut:#3d454e;--gold:#85621d;--line:#d3d8de;--dim:#525c68;--bg-surface:#fff;--bg-panel:#e2e6eb;--ring-focus:#005b91}
body{font-family:Inter,Arial,"Microsoft YaHei UI","PingFang SC",sans-serif!important;letter-spacing:.025em}
main,.viewer{background:#fff!important;color:#14171a!important}
.viewer{isolation:isolate}
#stage{background:transparent!important}
.viewer::before{-webkit-text-stroke:1px #c3cad2!important}
#stage::before{display:block!important;inset:10% 10% 5%;border-radius:50%;background:radial-gradient(ellipse 42% 10% at 50% 82%,rgba(20,23,26,.14),transparent 72%),radial-gradient(ellipse 50% 46% at 50% 46%,rgba(226,230,235,.3),transparent 70%)!important;box-shadow:none!important}
#stage::after{display:none!important}
#stage canvas{filter:drop-shadow(0 10px 12px rgba(20,23,26,.11))!important}
.navline.tr-topbar{background:#fff!important;border-bottom:1px solid #d3d8de!important;backdrop-filter:none!important}
.tr-topbar,.tr-topbar button,.logo,.navline button{color:#14171a!important;text-shadow:none!important}
.tr-topbar button:hover,.navline button:hover{background:#f1f3f5!important;color:#14171a!important;text-shadow:none!important}
.tr-topbar button:active,.navline button:active{background:#e2e6eb!important}
.logo svg path{fill:#14171a!important}
.intro,.intro h1,.intro .micro,.spec,.tools{color:#14171a!important}
.intro .micro,.spec span,.tools .micro{color:#525c68!important}
.intro p{color:#3d454e!important}
.spec:hover,.rail button:hover{color:#14171a!important;text-shadow:none!important}
h1:after{background:radial-gradient(circle at calc(100% - 3px) 50%,#14171a 2px,transparent 2.5px),linear-gradient(90deg,#6d7883,#6d7883) center/100% 1px no-repeat!important}
#upload{background:#252a30!important;color:#fff!important;border:1px solid #252a30!important;box-shadow:0 3px 10px rgba(20,23,26,.08)}
#upload:hover{background:#fff!important;color:#14171a!important;border-color:#6d7883!important}
#upload:active{background:#414952!important;color:#fff!important}
.rail{color:#525c68!important}
.rail .current,.rail button[aria-pressed=true]{color:#14171a!important;border-color:#6d7883!important;box-shadow:0 1px #6d7883!important}
.tools button{background:#fff!important;border:1px solid #6d7883!important;color:#14171a!important;box-shadow:0 1px 6px rgba(20,23,26,.05);backdrop-filter:none!important}
.tools button:hover{background:#e2e6eb!important;color:#14171a!important;border-color:#384553!important;text-shadow:none!important}
.tools button:active{background:#c5cdd6!important;color:#14171a!important}
.tools #spin{background:#f8f9fa!important;color:#14171a!important}
.tools #reset{border:1px solid #6d7883!important}
.mobile-buybar{background:#e2e6eb!important;color:#14171a!important;border-top:1px solid #6d7883!important;backdrop-filter:none!important;box-shadow:0 -3px 12px rgba(20,23,26,.06)}
.mobile-buybar,.mobile-buybar *{color:#14171a!important}
.mobile-buybar small,#tr-buybar-summary{color:#525c68!important}
.mobile-buybar .action{background:#252a30!important;color:#fff!important;border:1px solid #252a30!important;box-shadow:0 1px 6px rgba(20,23,26,.08)}
.mobile-buybar .action:hover{background:#414952!important;color:#fff!important}
.mobile-buybar .action:active{background:#525c68!important;color:#fff!important}
html body aside .site-footer{background:transparent!important;color:#525c68!important;border-color:#6d7883!important}
html body dialog::backdrop{background:rgba(23,25,29,.22)!important;backdrop-filter:none!important}
#focusBtn{background:#fff!important;color:#14171a!important;border:1px solid #6d7883!important;box-shadow:0 1px 6px rgba(20,23,26,.06);backdrop-filter:none!important}
#focusBtn:hover{background:#e2e6eb!important;color:#14171a!important;border-color:#384553!important}
#focusBtn:active{background:#c5cdd6!important}
html body button:focus-visible,html body [tabindex]:focus-visible{outline-color:#005b91!important}
`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

/* Final warm-stone art direction and two-column purchase layout. */
(()=>{
  const css=`
:root{--tr-stone:#E9E6DF;--tr-paper:#F0EFEA;--tr-ink:#141414;--tr-muted:#68665F;--tr-line:#CAC7BE;--tr-orange:#FF4D00}
html,body,main,.viewer{background:var(--tr-stone)!important;color:var(--tr-ink)!important}
body{font-family:Inter,"Helvetica Neue",Arial,"Microsoft YaHei UI","PingPang SC",sans-serif!important}
main{grid-template-columns:minmax(0,62fr) minmax(390px,38fr)!important}
.viewer{background:var(--tr-stone)!important;box-shadow:none!important}
.viewer::before{content:"TR–01"!important;left:7%!important;top:22%!important;font-size:10vw!important;max-font-size:120px;-webkit-text-stroke:1px rgba(20,20,20,.075)!important;opacity:.7!important;z-index:0!important;pointer-events:none}
#stage{inset:8% 2% 8% 7%!important;z-index:2!important}
#stage::before{display:block!important;inset:auto 18% 4%;height:24px;border-radius:50%;background:radial-gradient(ellipse,rgba(20,20,20,.22) 0,rgba(20,20,20,.07) 35%,transparent 72%)!important;box-shadow:none!important}
#stage canvas{filter:drop-shadow(0 18px 16px rgba(20,20,20,.14)) contrast(1.04)!important}
.navline.tr-topbar{background:rgba(240,239,234,.96)!important;color:var(--tr-ink)!important;border-bottom:1px solid var(--tr-line)!important}
.tr-topbar button,.navline button,.logo{color:var(--tr-ink)!important}
.intro{left:clamp(42px,5vw,76px)!important;top:17%!important;max-width:360px!important}
.intro .micro,.spec span,.tools .micro{color:var(--tr-muted)!important}
.intro h1{color:var(--tr-ink)!important;font-size:clamp(52px,5.4vw,92px)!important;line-height:.9!important;font-weight:650!important;letter-spacing:-.065em!important}
.intro p{color:var(--tr-muted)!important}
.intro h1:after{display:none}
.tools{left:52%!important;bottom:3%!important}
.tools button{width:44px!important;height:44px!important;border-radius:50%!important}
.spec{display:none!important}
html body aside{background:var(--tr-paper)!important;color:var(--tr-ink)!important;border-left:1px solid var(--tr-line)!important;padding-inline:clamp(28px,2.8vw,40px)!important}
html body aside>.row:first-child{min-height:64px!important;height:64px!important}
.panel{width:100%;max-width:430px!important;margin:0 auto!important;gap:12px!important}
.panel>.heading{border:0!important;padding:0!important;margin:0!important;align-items:end!important}
.product-heading{display:grid;gap:5px}
.product-heading #eyebrow{font:600 10px/1.2 Consolas,"Microsoft YaHei",monospace!important;letter-spacing:.16em;text-transform:uppercase;color:var(--tr-muted)!important}
.heading h2{font-size:34px!important;line-height:1!important;font-weight:650!important;letter-spacing:-.045em!important}
.price-block{display:grid;justify-items:end;gap:3px}
.price-block #mode{font-size:10px!important;text-transform:uppercase;letter-spacing:.12em;color:var(--tr-muted)!important}
.price-block #price{color:var(--tr-orange)!important;font-size:28px!important;line-height:1;font-weight:700;letter-spacing:-.03em}
.purchase-spec{display:grid!important;grid-template-columns:repeat(3,1fr) auto;align-items:center!important;gap:12px;width:100%;min-height:54px;border-top:1px solid var(--tr-line)!important;border-bottom:1px solid var(--tr-line)!important;color:var(--tr-muted)!important;font-size:11px!important}
.purchase-spec span{white-space:nowrap}.purchase-spec strong{display:block;color:var(--tr-ink)!important;font-size:12px}
.purchase-spec .stock{font-size:11px;color:var(--tr-ink)!important}
.trust-strip{display:none!important}
.panel>section,.panel>section:nth-of-type(odd),.panel>section:nth-of-type(even),html body aside .panel>*{background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important}
.panel>section{padding-top:8px!important}
.panel b,.panel strong,.heading strong{color:var(--tr-ink)!important}
.panel small,.panel #hint,.tone-names small{color:var(--tr-muted)!important}
.panel .tones{display:grid!important;grid-template-columns:120px 1fr!important;align-items:center!important}
.tone-copy{display:grid;gap:4px}
#tones{display:flex!important;justify-content:flex-end!important;gap:8px!important}
#tones button{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;border:0!important;border-radius:50%!important}
#tones button::before{width:30px!important;height:30px!important;border-radius:50%!important}
#tones button[aria-pressed=true]::before{outline:2px solid var(--tr-orange)!important;outline-offset:3px!important;box-shadow:none!important}
#colors{gap:8px!important;margin:0!important}
#colors button{width:44px!important;height:44px!important;min-width:44px!important}
#colors button::before{width:28px!important;height:28px!important}
#colors [aria-pressed=true]::before{outline:2px solid var(--tr-orange)!important;outline-offset:3px!important;box-shadow:none!important}
.locations{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;margin-top:8px!important}
.locations button,#sizes button{min-height:44px!important;height:44px!important;padding:8px!important;border:1px solid var(--tr-line)!important;border-radius:2px!important;background:transparent!important;color:var(--tr-ink)!important}
.locations button[aria-pressed=true],#sizes button[aria-pressed=true]{background:var(--tr-ink)!important;color:#fff!important;border-color:var(--tr-ink)!important;box-shadow:inset 0 0 0 2px var(--tr-orange)!important}
#sizes{gap:8px!important;margin-top:8px!important}
#sizes button{flex:1 1 52px}
#chart{height:104px!important;max-height:104px!important;margin:6px 0!important;border:1px solid var(--tr-line)!important}
.identity{margin-top:6px!important}
.identity input,.identity .handle,#face{min-height:44px!important;border:1px solid var(--tr-line)!important;border-radius:2px!important;background:transparent!important}
.identity .handle input{border:0!important}
.action,#buy,.mobile-buybar .action{background:var(--tr-ink)!important;color:#fff!important;border:1px solid var(--tr-ink)!important;border-radius:2px!important;min-height:52px!important;height:52px!important}
.action:hover,#buy:hover,.mobile-buybar .action:hover{background:var(--tr-orange)!important;border-color:var(--tr-orange)!important;color:#fff!important}
.bottom{margin-top:6px!important}
.bottom button{min-height:44px!important}
.mobile-buybar{background:rgba(240,239,234,.97)!important;border-top:1px solid var(--tr-line)!important}
.mobile-buybar strong{color:var(--tr-orange)!important}
.mobile-buybar small,#tr-buybar-summary{color:var(--tr-muted)!important}
button:focus-visible,[tabindex]:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--tr-orange)!important;outline-offset:3px!important}
.site-footer{border-top:1px solid var(--tr-line)!important;color:var(--tr-muted)!important}
.tr-stepnav,#focusBtn,.atelier{display:none!important}
#enlarge{border:0!important;background:transparent!important;border-radius:0!important;box-shadow:none!important}
html body aside>.row:first-child{display:none!important}
html body aside h2:before{display:none!important}
html body aside>.row:not(.heading):not(.bottom){display:none!important}
@media(min-width:1000px){
  .mobile-buybar{display:none!important}
  html body aside{padding-bottom:24px!important}
}

@media(min-width:1000px){
  main{grid-template-columns:minmax(0,62fr) minmax(390px,38fr)!important}
  .viewer{top:64px!important;height:calc(100svh - 64px)!important}
  aside{max-height:calc(100svh - 64px)!important;overflow-y:auto!important;padding-bottom:92px!important}
  .panel{gap:10px!important}
  .heading h2{font-size:30px!important}
  #chart{height:88px!important;max-height:88px!important}
  .panel>section{padding-top:6px!important}
}
@media(min-width:1000px) and (max-height:760px){
  .panel{gap:8px!important}
  .heading h2{font-size:26px!important}
  .price-block #price{font-size:24px!important}
  .purchase-spec{min-height:48px!important}
  #chart{height:72px!important;max-height:72px!important}
  .panel>section{padding-top:4px!important}
}
@media(max-width:999px){
  main{grid-template-columns:1fr!important}
  .viewer{height:min(43svh,390px)!important;min-height:290px!important;background:var(--tr-stone)!important}
  .viewer::before{font-size:min(10vw,44px)!important;top:12%!important;left:4%!important}
  #stage{inset:8% 0 12%!important}
  .intro{display:none!important}
  html body aside{max-height:none!important;overflow:visible!important;border-left:0!important;border-top:1px solid var(--tr-line)!important;background:var(--tr-paper)!important;padding-inline:max(18px,calc((100% - 520px)/2))!important;padding-bottom:calc(var(--buybar-h) + var(--safe-bottom) + 24px)!important}
  .panel{max-width:520px!important;gap:14px!important}
  .heading h2{font-size:27px!important}
  .purchase-spec{grid-template-columns:repeat(3,1fr) auto!important}
  #chart{height:min(22vw,120px)!important;max-height:120px!important}
  .mobile-buybar{background:rgba(240,239,234,.97)!important}
}
@media(max-width:480px){
  .heading h2{font-size:24px!important}
  .price-block #price{font-size:24px!important}
  .purchase-spec{gap:6px!important;font-size:10px!important}
  .panel .tones{grid-template-columns:108px 1fr!important}
  .locations{gap:6px!important}
  .locations button{font-size:11px!important;padding-inline:4px!important}
}
`;
  const style=document.createElement('style');
  style.id='tr-final-warm-layout';
  style.textContent=css;
  document.head.appendChild(style);
})();
