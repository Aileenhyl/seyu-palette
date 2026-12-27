'use strict';
let mode='photo',activeView='photo',photoId='demo0',preference='balanced',requestId=0,pass=0;
const images=new Map();
let freeText='';
const demos=['落日海湾','春山新雨','几何假日','焦糖纸笺'].map((title,i)=>{
 let src='sunset.jpg';
 if(i){
  let svg=designStudies(builtIn[[0,3,13,10][i]].items,'example'+i)[i-1].replace('width="100%" height="100%"','width="1080" height="618"');
  src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 }
 return {title,id:'demo'+i,src}
});
$('#examples').innerHTML=demos.map((p,i)=>'<button title="'+p.title+'" aria-label="示例图片 · '+p.title+'" data-demo="'+i+'"><img draggable="false" alt="" src="'+p.src+'"></button>').join('');
$('#examples').onclick=e=>{let b=e.target.closest('[data-demo]');if(b)selectPicture(demos[b.dataset.demo])};
$('#upload').onclick=()=>$('#file').click();
$('#file').onchange=e=>{let f=e.target.files[0];e.target.value='';if(f)useFile(f)};
$('#clearPhoto').onclick=()=>{
 const id=photoId;images.delete(id);
 dlg.replaceChildren();$('#layouts').replaceChildren();
 selectPicture(demos[0],true)
};
function useFile(f){
 if(!f||!/^image\/(jpeg|png|webp|avif|gif|bmp|pjpeg)$/i.test(f.type)){toast('请使用 JPG、PNG 或 WebP 等图片格式');return}
 const id='file'+Date.now(),src=URL.createObjectURL(f);
 selectPicture({id,title:'拾色记',src,user:true}).finally(()=>URL.revokeObjectURL(src))
}
function accepts(e){return page()==='studio'&&!dlg.open&&Array.from(e.dataTransfer.types).includes('Files')}
let leaveTimer;
window.addEventListener('dragover',e=>{
 if(!accepts(e))return;
 e.preventDefault();e.dataTransfer.dropEffect='copy';$('#studio').classList.add('dragging');
 clearTimeout(leaveTimer);leaveTimer=setTimeout(()=>$('#studio').classList.remove('dragging'),250)
});
window.addEventListener('drop',e=>{
 if(!accepts(e))return;
 e.preventDefault();$('#studio').classList.remove('dragging');useFile(e.dataTransfer.files[0])
});
window.addEventListener('paste',e=>{
 if(page()!=='studio'||dlg.open)return;
 const f=Array.from(e.clipboardData?.files||[]).find(f=>f.type.startsWith('image/'));
 if(f){e.preventDefault();useFile(f)}
});
// Original files and temporary image buffers never enter the serializable palette.
function shrink(img,max){
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,k=Math.min(1,max/Math.max(w,h));
 const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(w*k));canvas.height=Math.max(1,Math.round(h*k));
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);return canvas
}
function pixels(pic,max=440){
 const c=shrink(pic.canvas,max);
 return c.getContext('2d').getImageData(0,0,c.width,c.height)
}
async function resolvePicture(p){
 if(images.has(p.id))return images.get(p.id);
 const pic=new Image();pic.src=p.src;await pic.decode();
 if(!pic.naturalWidth||!pic.naturalHeight)throw Error();
 const canvas=shrink(pic,2160);
 let transparent=false;
 if(p.user&&pic.src.startsWith('blob:')){
  const data=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
  for(let i=3;i<data.length;i+=4)if(data[i]!==255){transparent=true;break}
 }
 const mime=transparent?'image/png':'image/jpeg';
 return {...p,w:pic.naturalWidth,h:pic.naturalHeight,canvas,src:canvas.toDataURL(mime,.94),thumb:shrink(canvas,500).toDataURL(mime,.89)}
}
async function selectPicture(p,clear=false,first=false){
 const token=++requestId;
 $('#photoArea').setAttribute('aria-busy','true');
 try{
  const rec=await resolvePicture(p);if(requestId!==token)return;
  const colors=Pigment.sample(pixels(rec),state.count,preference);
  if(!colors.length){toast('图片完全透明，请换一张可见的图片');return}
  images.set(rec.id,rec);
  const uploads=[...images.values()].filter(v=>v.user);
  if(uploads.length>4)images.delete(uploads[0].id);
  pass=0;mode='photo';commitSample(rec,colors,state.count,clear?[]:locks(),first,clear);
  if(rec.user)showResult()
 }catch(e){
  if(requestId!==token)return;
  if(first){mode='free';render()}
  toast('未能读取图片，请换一张 JPG、PNG 或 WebP 图片')
 }finally{if(token===requestId)$('#photoArea').removeAttribute('aria-busy')}
}
function difference(a,b){
 const [L,x,y]=Hue.lab(a),[l,u,v]=Hue.lab(b);return (L-l)**2+1.5*((x-u)**2+(y-v)**2)
}
function commitSample(rec,colors,count,pins,first=false,clear=false){
 const same=state.photoId===rec.id;
 const limit=count||Math.min(12,Math.max(colors.length,pins.length+1));
 const items=new Array(limit).fill(null);
 colors=colors.map(c=>({...c,locked:false}));
 for(const c of pins){
  let slot=c.index<limit&&!items[c.index]?c.index:items.indexOf(null);
  if(slot===-1)continue;
  items[slot]={hex:c.hex,name:c.name,locked:true};
  if(same&&c.x!=null)Object.assign(items[slot],{x:c.x,y:c.y});
  if(colors.length){
   const near=colors.reduce((a,b)=>difference(a.hex,c.hex)<=difference(b.hex,c.hex)?a:b);
   if(near.hex===c.hex||colors.length>items.filter(x=>!x).length)colors.splice(colors.indexOf(near),1)
  }
 }
 const used=pins.map(c=>c.name);
 for(let i=0;i<items.length&&colors.length;i++)if(!items[i]){
  const c=colors.shift();
  if(used.includes(c.name))c.name=InkNames.name(c.hex,used);
  used.push(c.name);items[i]=c
 }
 const clean=items.filter(Boolean);
 if(pins.length)clean.forEach(c=>delete c.share);
 const title=same&&!clear?state.title:rec.title;
 photoId=rec.id;
 const q={photoId,kind:'photo',title,items:clean,brief:'',count,preference};
 if(first){state=q;render()}else apply(q);
 if(count&&clean.length<count)toast('图中可区分的颜色较少，已提取 '+clean.length+' 色');
 else if(pins.length)toast(pins.length===clean.length?'全部颜色已锁定，解锁后可重新取色':'已保留 '+pins.length+' 个锁定色')
}
function refreshSample(count=state.count,repeat=true){
 const pic=images.get(photoId);
 if(!pic){selectPicture(demos[0]);return}
 if(repeat)pass=(pass+1)%4;else pass=0;
 const colors=Pigment.sample(pixels(pic,[440,381,465,409][pass]),count,preference);
 if(!colors.length){toast('没有找到可用的颜色');return}
 commitSample(pic,colors,count,locks());
 if(repeat){showResult();if(!locks().length&&(!count||count<=state.items.length))toast('已重新提取 '+state.items.length+' 种颜色')}
}
$('#preference').onclick=e=>{
 const b=e.target.closest('[data-pref]');if(!b||preference===b.dataset.pref)return;
 preference=b.dataset.pref;refreshSample(state.count,false)
};
function repick(i,c){
 if(!c||state.items[i].locked)return;
 const name=c.hex===state.items[i].hex?state.items[i].name:InkNames.name(c.hex,state.items.filter((_,j)=>j!==i).map(v=>v.name));
 modify(q=>{q.items[i]={...c,name,locked:false};q.items.forEach(v=>delete v.share)})
}
function swapSpot(i){
 const candidates=Pigment.sample(pixels(images.get(photoId)),12,'vivid');
 const score=v=>Math.min(...state.items.map(c=>difference(v.hex,c.hex)));
 const best=candidates.sort((a,b)=>score(b)-score(a))[0];
 if(!best||score(best)<.00001){toast('暂无其他代表色，可在图片上手动取色');return}
 repick(i,best)
}
function pointColor(x,y){
 const {canvas}=images.get(photoId);
 x=Hue.clamp(x);y=Hue.clamp(y);
 const [r,g,b,a]=canvas.getContext('2d').getImageData(Math.min(canvas.width-1,Math.floor(x*canvas.width)),Math.min(canvas.height-1,Math.floor(y*canvas.height)),1,1).data;
 return a?{x,y,hex:Hue.hex([r,g,b])}:null
}
function placePoint(b,c){
 b.style.left=(100*c.x)+'%';b.style.top=(100*c.y)+'%';b.style.background=c.hex;
 b.setAttribute('data-hex',c.hex);b.classList.toggle('below',c.y<.24);
 b.style.setProperty('--tip',c.x<.1?'0%':c.x>.9?'-100%':'-50%')
}
function drawSpots(el){
 const pic=images.get(photoId);if(!pic)return;
 const tiny=Math.max(pic.canvas.width,pic.canvas.height)<360;
 el.previousElementSibling.style.width=tiny?Math.round(250*pic.canvas.width/Math.max(pic.canvas.width,pic.canvas.height))+'px':'';
 if(el.previousElementSibling.dataset.id!==photoId){
  el.previousElementSibling.src=pic.src;el.previousElementSibling.dataset.id=photoId
 }
 el.replaceChildren();
 state.items.forEach((c,i)=>{
  if(c.x==null)return;
  const b=document.createElement('button');b.className='spot'+(c.locked?' fixed':'');b.dataset.i=i;
  b.setAttribute('aria-label','取色点 '+(i+1)+' · '+c.name+' '+c.hex+(c.locked?'，已锁定':'，可拖动或使用方向键'));
  b.setAttribute('aria-disabled',!!c.locked);if(c.locked)b.innerHTML=ico('lock');
  placePoint(b,c);el.append(b);
  b.onpointerenter=()=>$('#palette').children[i]?.classList.add('linked');
  b.onpointerleave=()=>$('#palette').children[i]?.classList.remove('linked');
  b.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)||c.locked)return;
   e.preventDefault();let step=e.shiftKey?.04:.006;
   const v=pointColor(c.x+step*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),c.y+step*((e.key==='ArrowDown')-(e.key==='ArrowUp')));
   if(v){repick(i,v);el.querySelector('[data-i="'+i+'"]')?.focus({preventScroll:true})}
  }
 });
 let drag=null;
 function move(e){
  if(!drag||e.pointerId!==drag.id)return;
  const {r,b,i}=drag;
  const c=pointColor((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);if(!c)return;
  drag.c=c;placePoint(b,c);
  const swatch=$('#palette').children[i];
  swatch.querySelector('.ink').style.setProperty('--color',c.hex);
  swatch.querySelector('.swatch-value span').textContent=Hue.format(c.hex,format)
 }
 el.onpointerdown=e=>{
  if(e.button!==0||drag)return;
  const r=el.getBoundingClientRect();let b=e.target.closest('.spot');
  const hit=!!b;
  if(!hit){
   const d=v=>Math.hypot(v.offsetLeft-e.clientX+r.left,v.offsetTop-e.clientY+r.top);
   b=[...el.children].filter(v=>!v.classList.contains('fixed')).sort((a,b)=>d(a)-d(b))[0]
  }
  if(!b||b.classList.contains('fixed')){if(!dlg.open)toast('先解锁颜色，再调整取色位置');return}
  el.setPointerCapture(e.pointerId);drag={r,b,i:+b.dataset.i,id:e.pointerId};b.classList.add('moving');
  if(!hit)move(e)
 };
 el.onpointermove=move;
 el.onpointerup=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(drag.c)move(e);
  const {b,i,c}=drag;drag=null;b.classList.remove('moving');if(c)repick(i,c)
 };
 el.onpointercancel=el.onlostpointercapture=()=>{if(drag){drag=null;render()}}
}
$('#zoomPhoto').onclick=()=>{
 dialog('放大取色','<div class="img-frame" id="zoomFrame"><img alt="放大后的取色图片" draggable="false"><div id="bigSpots"></div></div><div class="row zoom-foot"><span id="zoomColors"></span><button class="btn primary" data-dismiss>完成</button></div>','zoomer');
 zoomSpots()
};
function zoomSpots(){
 if(!dlg.open||!$('#bigSpots'))return;
 drawSpots($('#bigSpots'));$('#zoomColors').innerHTML=strip(state)
}

function showResult(){
 if(matchMedia('(max-width:960px)').matches)window.scrollTo({top:0,behavior:'smooth'})
}
function pickCount(n){
 if(mode==='photo'){if(n!==state.count)refreshSample(n,false);return}
 state.count=n;paintCounts()
}
function restoreDraft(saved){
 if(!saved||saved.count!==state.count)return false;
 const marks=locks();
 if(marks.some(c=>saved.items[c.index]?.hex!==c.hex||saved.items[c.index]?.name!==c.name))return false;
 const q=clone(saved);
 q.items.forEach((c,i)=>c.locked=marks.some(x=>x.index===i));
 apply(q,false);return true
}
$$('.modes button').forEach(b=>b.onclick=()=>{
 const target=b.dataset.mode;if(target===mode)return;
 if(mode==='free')freeText=$('#brief').value;
 requestId++;$('#photoArea').removeAttribute('aria-busy');mode=target;
 if(mode==='free'&&state.kind)state.brief=freeText;
 if(mode==='photo'){
  if(!images.has(photoId)){selectPicture(demos[0]);return}
  if(state.photoId!==photoId){if(!restoreDraft(images.get(photoId).last))refreshSample(state.count,false);return}
 }
 render()
});
const setPressed=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)};
function refreshStudio(){
 const isPhoto=mode==='photo',rec=isPhoto&&images.get(state.photoId);
 if(rec){photoId=rec.id;preference=state.preference||'balanced';rec.last=clone(state)}
 activeView=mode;$('#studio').dataset.mode=mode;
 $$('.modes button').forEach(b=>setPressed(b,b.dataset.mode===mode));
 $('#photoSettings').hidden=!isPhoto;$('#normalSettings').hidden=isPhoto;
 $('#photoArea').hidden=!rec;$('#clearPhoto').hidden=!rec?.user;
 $('#random').hidden=isPhoto;$('#privacy').hidden=!isPhoto;
 $('#generate').innerHTML=ico(isPhoto?'dropper':'spark')+'<span>'+(isPhoto?'提取色卡':'生成色卡')+'</span>';
 $('#tips').innerHTML=ico(isPhoto?'dropper':'mouse')+(isPhoto?'拖动取色点微调<span class="wide-hint">，点击色块复制色值</span>':'点击色块复制色值<span class="wide-hint">，按空格键换一组</span>');
 if(isPhoto){
  $$('#preference button').forEach(b=>setPressed(b,b.dataset.pref===preference));
  $$('#examples button').forEach(b=>setPressed(b,'demo'+b.dataset.demo===photoId));
  $('#fileInfo').textContent=rec?.user?rec.w+' × '+rec.h:'';
  if(rec){drawSpots($('#spots'));zoomSpots()}
 }
 showStudies(!$('#layouts').hidden)
}
function showStudies(layout){
 $('#art').hidden=layout;$('#layouts').hidden=!layout;
 setPressed($('#layoutsTab'),layout);setPressed($('#artTab'),!layout);
 $('#expand').innerHTML=layout?ico('sliders')+'编辑排版':ico('expand')+'放大查看';
 $('#expand').onclick=()=>layout?openLayout():preview(0);
 if(layout)paintLayouts();else paintArt()
}
$('#layoutsTab').onclick=()=>showStudies(true);$('#artTab').onclick=()=>showStudies(false);
const hoverSpot=(e,yes)=>{
 const c=e.target.closest('.swatch');if(c&&mode==='photo')$('#spots [data-i="'+c.dataset.idx+'"]')?.classList.toggle('lit',yes)
};
$('#palette').onmouseover=e=>hoverSpot(e,true);$('#palette').onmouseout=e=>hoverSpot(e,false);
render();route();selectPicture(demos[0],false,true);
