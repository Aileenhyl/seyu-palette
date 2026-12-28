'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const shapes={
 sliders:'M4 5h16M4 12h16M4 19h16M8 2.5v5M16 9.5v5M10 16.5v5',
 picture:'M5 3.5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2M3 17l5.5-5.5L13 16l3.5-3.5L21 17M17 8.4a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0',
 upload:'M7.4 17.5H6A5 5 0 0 1 5.4 7.6 7 7 0 0 1 18.8 9 4.4 4.4 0 0 1 18 17.7h-1.5M12 21V10m-4 4 4-4 4 4',
 shield:'M12 2 4 5.3V12q0 5.3 8 10 8-4.7 8-10V5.3ZM9 11.8l2 2 4.4-4.5',
 check:'M4 12l5 5L20 6',
 dropper:'M3 21l3.5-1 10-10-3-3-10 10ZM11.5 5.5l7 7M14 7l3-3a2.1 2.1 0 0 1 3 3l-3 3',
 layout:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M3 10h18M11 10v11',
 history:'M3 11a9 9 0 1 1 2.1 7M3 5v6h6M12 7v5l3.5 2',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9.4 9a2.7 2.7 0 1 1 4.2 2.3Q12 12.3 12 14M12 17h.01',
 settings:'M3 6h9m5 0h4M3 12h4m5 0h9M3 18h10m5 0h3M17 6a2.35 2.35 0 1 1-4.7 0 2.35 2.35 0 1 1 4.7 0M11.8 12a2.35 2.35 0 1 1-4.7 0 2.35 2.35 0 1 1 4.7 0M18 18a2.35 2.35 0 1 1-4.7 0 2.35 2.35 0 1 1 4.7 0',
 reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 6',
 plus:'M12 5v14M5 12h14',close:'M6 6l12 12M18 6 6 18',
 dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M7.5 7.5h.25v.25H7.5zM12 12h.25v.25H12zM16.5 16.5h.25v.25h-.25z',
 spark:'M10 3C11.1 9.2 12.8 11 19 12C12.8 13.1 11.1 14.9 10 21C8.9 14.9 7.1 13.1 1 12C7.1 11 8.9 9.2 10 3ZM19 1v6M16 4h6M20 16v5M17.5 18.5h5',
 shuffle:'M3 6h1c6 0 8 12 14 12h3m-3-3 3 3-3 3M3 18h1c2.3 0 3.8-1.7 5.1-3.5M14.8 8.5Q16.2 6 18 6h3m-3-3 3 3-3 3',
 pencil:'M15 5l4 4M3.5 20.5l1.1-5.2L16.7 3.2a2.2 2.2 0 0 1 3.1 0l1 1a2.2 2.2 0 0 1 0 3.1L8.7 19.4Z',
 undo:'M9 5 4 10l5 5M4 10h9c5 0 7 2 7 7v2',
 redo:'M15 5l5 5-5 5M20 10h-9c-5 0-7 2-7 7v2',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
 mouse:'M5.5 9a6.5 6.5 0 1 1 13 0v6a6.5 6.5 0 1 1-13 0ZM12 6.5v3.3',
 chevron:'M6 9l6 6 6-6',
 copy:'M11 9h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 heart:'M12 21 4.1 13a5.9 5.9 0 0 1 8-8.7A5.9 5.9 0 0 1 20 13Z',
 lock:'M7 10h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2M8 10V7a4 4 0 1 1 8 0v3M12 14.5v2',
 unlock:'M7 10h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2M8 10V7a4 4 0 1 1 8 0',
 folder:'M3 7V5q0-1.5 1.5-1.5H10l2.5 3H20q1.5 0 1.5 1.5v10q0 2-2 2h-15q-2 0-2-2V7Z M3 10h18',
 trash:'M3 6h18M9 6V3h6v3M5 6l1 13q.1 2 2 2h8q1.9 0 2-2l1-13M10 10v7m4-7v7',
 inbox:'M3 12l3-8h12l3 8v7q0 1-1 1H4q-1 0-1-1ZM3 12h5l2 3h4l2-3h5',
 more:'M5 12h.6m6.1 0h.6m6.1 0h.6'
};
const ico=k=>'<svg class="ic" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path '+(k==='more'?'stroke-width="3"':'')+' d="'+shapes[k]+'"/></svg>';
$$('[data-icon]').forEach(e=>e.outerHTML=ico(e.dataset.icon));
const escapeText=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const iconBtn=(cls,icon,tip,attrib='')=>'<button type="button" class="icon '+cls+'" title="'+escapeText(tip)+'" aria-label="'+escapeText(tip)+'" '+attrib+'>'+ico(icon)+'</button>';
const clone=s=>JSON.parse(JSON.stringify(s));
const dlg=$('#modal');
let timer;
function toast(t,action){
 const el=$('#toast');el.textContent=t;
 if(action){
   const b=document.createElement('button');b.textContent='加入合集';
   b.onclick=()=>{el.classList.remove('show');action()};el.append(b)
 }
 el.classList.add('show');clearTimeout(timer);
 timer=setTimeout(()=>{el.classList.remove('show');el.replaceChildren()},action?4600:2500)
}
const read=(key,d)=>{try{return JSON.parse(localStorage.getItem('isle.1.'+key))??d}catch{return d}};
function store(key,v){try{localStorage.setItem('isle.1.'+key,JSON.stringify(v))}catch{toast('浏览器未允许存储，改动只在本次打开时保留')}}
function dialog(title,content,cls=''){
 $('#toast').classList.remove('show');dlg.className=cls;
 dlg.innerHTML='<div class="dialog-top"><h2 id="dialogTitle">'+title+'</h2>'+iconBtn('','close','关闭','data-dismiss')+'</div>'+content;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
}
dlg.addEventListener('click',e=>{if(e.target.closest('[data-dismiss]'))dlg.close();else if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
const foot=(label)=>'<div class="foot"><button type="button" class="btn secondary" data-dismiss>取消</button><button type="submit" class="btn primary">'+label+'</button></div>';
async function copy(value,msg='已复制色值'){
 try{await navigator.clipboard.writeText(value)}
 catch{
   const temp=document.createElement('textarea');temp.value=value;temp.style.cssText='position:fixed;top:0;opacity:0';(dlg.open?dlg:document.body).append(temp);temp.select();let ok=false;try{ok=document.execCommand('copy')}catch{}temp.remove();
   if(!ok){dialog('手动复制','<textarea readonly id="manual">'+escapeText(value)+'</textarea>');$('#manual').select();return}
 }
 if(dlg.open)dlg.close();toast(msg)
}
const initialNames=['暮海蓝','风信子蓝','浅藤紫','杏桃奶油','珊瑚橘'];
const builtIn=collections.map((p,i)=>{
 let used=[];let items=p.hex.map((hex,j)=>{let name=i?InkNames.name(hex,used):initialNames[j];used.push(name);return {hex,name,locked:false}});
 return {title:p.title,items,count:5,brief:'',group:p.group}
});
let state=clone(builtIn[0]),favorites=read('favorites',[]),recents=read('recents',[]),previous=[],next=[],format=read('format','HEX');
const locks=()=>state.items.map((v,index)=>({...v,index})).filter(c=>c.locked);
const signature=p=>p.items.map(c=>c.hex+c.name).join('|')+'@'+p.title;
const isFav=p=>favorites.some(q=>signature(p)===signature(q));
function remember(p){
 recents=[{...clone(p),time:Date.now()},...recents.filter(q=>signature(p)!==signature(q))].slice(0,48);store('recents',recents)
}
function apply(newState,record=true){
 previous.push({...clone(state),view:activeView});if(previous.length>70)previous.shift();next=[];
 state=newState;render();if(record)remember(state)
}
function modify(fn,record=true){const q=clone(state);fn(q);apply(q,record)}
function travel(a,b){
 if(!a.length)return;b.push({...clone(state),view:mode});state=a.pop();mode=state.view==='photo'?'photo':'free';delete state.view;render()
}
$('#undo').onclick=()=>travel(previous,next);$('#redo').onclick=()=>travel(next,previous);
function toggleSave(p){
 const remove=isFav(p),key=signature(p),assigned=albumsFor(p);
 function finish(){
   if(remove&&assigned.length){
     albums.forEach(a=>a.keys=a.keys.filter(k=>k!==key));
     store('favoriteAlbums',albums)
   }
   favorites=remove?favorites.filter(q=>signature(q)!==key):[clone(p),...favorites];
   toast(remove?'已取消收藏':'已加入我的收藏',remove?null:()=>assignAlbums(p));
   store('favorites',favorites);refreshFavorites()
 }
 if(remove&&assigned.length){
   confirmRemoval('取消收藏','「'+p.title+'」将从全部收藏及所属的 '+assigned.length+' 个合集中移除。','取消收藏',finish)
 }else finish()
}
function paintSave(){
 const active=isFav(state);
 $('#studioAlbum').hidden=!active;
 $('#studioAlbum').classList.toggle('organized',active&&albumsFor(state).length>0);
 const b=$('#save'),label=active?'已收藏':'收藏';
 b.classList.toggle('active',active);b.title=active?'取消收藏':'收藏色卡';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',active);b.innerHTML=ico('heart')+'<span>'+label+'</span>';
}
$('#save').onclick=()=>toggleSave(state);
$('#studioAlbum').onclick=()=>assignAlbums(state);
function pin(index){
 modify(q=>{const c=q.items[index];c.locked=!c.locked;if(c.locked&&q.count&&q.count<locks().length+1)q.count=locks().length+1},false);
 toast(state.items[index].locked?'已锁定「'+state.items[index].name+'」':'已解除锁定')
}
const styles=['莫兰迪','清新','复古','温柔','多巴胺','赛博朋克'];
function showStyle(){
 $('#chips').innerHTML=styles.map(t=>'<button type="button" class="chip '+(state.brief.includes(t)?'active':'')+'" aria-pressed="'+state.brief.includes(t)+'">'+t+'</button>').join('')
}
$('#chips').onclick=e=>{
 const chip=e.target.closest('button');if(!chip)return;let text=chip.textContent;
 state.brief=(state.brief.includes(text)?state.brief.replaceAll(text,'').replace(/，\s*，/g,'，').replace(/^[，,\s]+|[，,\s]+$/g,''):[state.brief.trim(),text].filter(Boolean).join('，')).slice(0,140);
 $('#brief').value=state.brief;showStyle()
};
$('#brief').oninput=e=>{state.brief=e.target.value;showStyle()};
const ideas=['雨后的森林，清新又宁静','暮色中的海边，温柔的晚霞','未来都市的赛博霓虹灯','秋日午后的复古咖啡馆','梦幻的粉紫色花海','像水墨画一样的远山，低饱和','夏日清爽的青柠汽水','冰岛冬日，安静的冷色调','可爱的糖果色，明亮活泼'];
$('#idea').onclick=()=>{let list=ideas.filter(t=>t!==state.brief);state.brief=list[Math.floor(Math.random()*list.length)];$('#brief').value=state.brief;showStyle()};
function paintCounts(){
 let pins=locks().length,more=![3,4,5,6,7].includes(state.count);
 $('#counts').innerHTML=[3,4,5,6,7].map(n=>'<button class="num '+(n===state.count?'active':'')+'" data-number="'+n+'" '+(n<pins?'disabled title="请先解锁部分颜色"':'')+' aria-pressed="'+(n===state.count)+'">'+n+'</button>').join('')+
 '<div class="num more '+(more?'active':'')+'">'+(more?state.count||'自动':ico('more'))+'<select title="更多数量" aria-label="更多颜色数量">'+[0,2,3,4,5,6,7,8,9,10,11,12].map(n=>'<option value="'+n+'" '+(n===state.count?'selected':'')+' '+(n&&n<pins?'disabled':'')+'>'+(n?n+' 色':'自动')+'</option>').join('')+'</select></div>'
}
$('#counts').onclick=e=>{if(e.target.dataset.number){pickCount(+e.target.dataset.number)}};
$('#counts').onchange=e=>{pickCount(+e.target.value)};
function paintSettings(){
 $('#anchors').innerHTML=locks().map(c=>'<div class="anchor"><button data-edit="'+c.index+'"><span class="dot" style="background:'+c.hex+'"></span><span class="anchor-label">'+escapeText(c.name)+'</span><small>'+c.hex+'</small></button>'+iconBtn('small','close','移除指定颜色','data-remove="'+c.index+'"')+'</div>').join('');
 $('#add').hidden=locks().length===12;
 $('#brief').value=state.brief;showStyle();paintCounts()
}
$('#anchors').onclick=e=>{let b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-edit'))editor(+b.dataset.edit);else pin(+b.dataset.remove)};
$('#add').onclick=()=>editor();
// Reorder whole items so a swatch keeps its name, lock and sample coordinates.
function moveColor(items,from,to){
 const result=items.slice();
 if(from!==to&&from>=0&&from<items.length&&to>=0&&to<items.length)
  result.splice(to,0,result.splice(from,1)[0]);
 return result
}
function colorDropIndex(boxes,x,y){
 return boxes.findIndex(r=>x>=r.left&&x<r.right&&y>=r.top&&y<r.bottom)
}
function installReorder(palette){
 let drag=null,suppressClick=false;
 function move(from,to,keyboard=false){
  if(to<0||to>=state.items.length||to===from)return;
  modify(q=>{q.items=moveColor(q.items,from,to)});
  if(keyboard){
   palette.children[to].querySelector('.copy-color').focus({preventScroll:true});
   palette.children[to].scrollIntoView({block:'nearest'});
   toast('「'+state.items[to].name+'」已移至第 '+(to+1)+' 位')
  }
 }
 function clearDrag(){
  if(!drag)return;
  const d=drag;drag=null;
  cancelAnimationFrame(d.frame);
  if(d.button.hasPointerCapture(d.id))d.button.releasePointerCapture(d.id);
  if(!d.badge)return;
  d.badge.remove();
  palette.classList.remove('sorting');
  d.nodes[d.from].classList.remove('moving');
  d.nodes.forEach(el=>el.style.removeProperty('order'));
  d.animations.forEach(a=>a.cancel())
 }
 function startPreview(d){
  suppressClick=true;
  const c=state.items[d.from];
  d.badge=document.createElement('div');
  d.badge.className='move-badge';
  d.badge.setAttribute('aria-hidden','true');
  d.badge.innerHTML='<i></i><span></span><b></b>';
  d.badge.firstChild.style.backgroundColor=c.hex;
  d.badge.children[1].textContent=c.name;
  document.body.append(d.badge);
  palette.classList.add('sorting');
  d.nodes[d.from].classList.add('moving')
 }
 function preview(d){
  // Use the original slots even while swatches animate across rows.
  const rect=palette.getBoundingClientRect();
  const to=colorDropIndex(d.boxes,d.x-rect.left,d.y-rect.top);
  if(d.to!==to){
   d.to=to;
   d.badge.lastChild.textContent=to<0?'松开取消':(to+1)+' / '+d.nodes.length;
   const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches&&d.button.animate;
   const before=animate&&d.nodes.map(n=>n.getBoundingClientRect());
   d.animations.forEach(a=>a.cancel());d.animations=[];
   moveColor(d.nodes,d.from,to).forEach((node,i)=>node.style.order=i);
   if(animate)d.nodes.forEach((node,i)=>{
    if(i===d.from)return;
    const b=node.getBoundingClientRect(),x=before[i].left-b.left,y=before[i].top-b.top;
    if(x||y)d.animations.push(node.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}],{duration:145,easing:'ease-out'}))
   })
  }
  const w=d.badge.offsetWidth;
  d.badge.style.transform='translate('+Math.max(6,Math.min(innerWidth-w-6,d.x-w/2))+'px,'+(d.y<68?d.y+20:d.y-58)+'px)';
  if(!d.frame&&d.x>=rect.left&&d.x<rect.right&&(d.y<48||d.y>innerHeight-48)){
   d.frame=requestAnimationFrame(()=>{
    d.frame=0;if(d!==drag)return;
    const before=scrollY;
    if(d.y<48&&rect.top<0)window.scrollBy(0,-10);
    else if(d.y>innerHeight-48&&rect.bottom>innerHeight)window.scrollBy(0,10);
    if(before!==scrollY)preview(d)
   })
  }
 }
 function update(e){
  const d=drag;
  if(!d||e.pointerId!==d.id)return;
  d.x=e.clientX;d.y=e.clientY;
  if(!d.badge){
   if(Math.hypot(d.x-d.sx,d.y-d.sy)<(e.pointerType==='touch'?9:5))return;
   startPreview(d)
  }
  preview(d)
 }
 palette.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||drag)return;
  suppressClick=false;
  const button=e.target.closest('.copy-color');
  if(!button||state.items.length<2)return;
  const nodes=Array.from(palette.children),p=palette.getBoundingClientRect();
  const boxes=nodes.map(n=>{
   const r=n.getBoundingClientRect();
   return {left:r.left-p.left,right:r.right-p.left,top:r.top-p.top,bottom:r.bottom-p.top}
  });
  button.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,button,nodes,boxes,from:+button.closest('.swatch').dataset.idx,
        sx:e.clientX,sy:e.clientY,frame:0,animations:[]}
 });
 palette.addEventListener('pointermove',update);
 palette.addEventListener('pointerup',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  update(e);
  const {from,to,badge}=drag;
  clearDrag();
  if(badge)move(from,to)
 });
 for(const event of ['pointercancel','lostpointercapture']){
  palette.addEventListener(event,e=>{if(drag&&e.pointerId===drag.id)clearDrag()})
 }
 palette.addEventListener('click',e=>{
  if(suppressClick&&e.detail){e.preventDefault();e.stopImmediatePropagation();suppressClick=false}
 },true);
 palette.addEventListener('contextmenu',e=>{if(drag)e.preventDefault()});
 palette.addEventListener('keydown',e=>{
  if(drag||!e.target.matches('.copy-color')||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
  const n=state.items.length,from=+e.target.closest('.swatch').dataset.idx;
  const step=n>6&&matchMedia('(min-width:581px)').matches?Math.ceil(n/2):1;
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-step,ArrowDown:step}[e.key];
  if(delta){e.preventDefault();move(from,from+delta,true)}
 });
 document.addEventListener('keydown',e=>{if(drag&&e.key==='Escape'){e.preventDefault();clearDrag()}});
 for(const event of ['blur','resize','hashchange','pagehide'])window.addEventListener(event,clearDrag);
 return clearDrag
}
const cancelReorder=installReorder($('#palette'));
function paintPalette(){
 cancelReorder();
 let n=state.items.length;
 const palette=$('#palette');palette.classList.toggle('sortable',n>1);palette.classList.toggle('multi',n>6);palette.classList.toggle('six',n===6||n>10);
 palette.style.setProperty('--cols',n>6?Math.ceil(n/2):n);
 palette.innerHTML=state.items.map((c,i)=>{
   const light=Hue.lum(c.hex)>.27;
   return '<div class="swatch" data-idx="'+i+'"><div class="ink" style="--color:'+c.hex+';--tone:'+(light?'#242539':'#fff')+';--tint:'+(light?'#ffffff52':'#ffffff2e')+'">'+
    '<button class="copy-color" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown" aria-description="拖动或按方向键调整顺序，点击复制色值" aria-label="复制'+escapeText(c.name)+'色值"></button>'+
    (mode==='photo'&&c.share!=null&&state.photoId===photoId?'<span class="area-shares">'+(c.share<.005?'&lt;1':Math.round(c.share*100))+'%</span>':'')+
    iconBtn('lock '+(c.locked?'pinned':''),c.locked?'lock':'unlock',(c.locked?'解锁':'锁定')+c.name,'aria-pressed="'+c.locked+'"')+
    '<div class="swatch-actions">'+iconBtn('edit-color','pencil','调整颜色或名字')+(c.locked?'':iconBtn('swap','reset','只换这一色'))+'</div></div>'+
    '<div class="info"><button class="color-title" title="编辑「'+escapeText(c.name)+'」"><span>'+escapeText(c.name)+'</span>'+ico('pencil')+'</button><button class="swatch-value '+(format==='HEX'?'':'long')+'" title="复制色值"><span>'+Hue.format(c.hex,format).replace(/^(rgb|hsl)\((.+)\)$/i,'$2').replaceAll(', ',',')+'</span>'+ico('copy')+'</button></div></div>'
 }).join('')
}
$('#palette').onclick=e=>{
 const item=e.target.closest('[data-idx]'),b=e.target.closest('button');if(!item||!b)return;
 const i=+item.dataset.idx,c=state.items[i];
 if(b.matches('.lock'))pin(i);
 else if(b.matches('.edit-color,.color-title'))editor(i);
 else if(b.matches('.swap')){
  const fixed=state.items.map((v,index)=>({...v,index})).filter(q=>q.index!==i);
  if(mode==='photo'){swapSpot(i);return}
  if(state.items.length===1){toast('请先增加颜色数量');return}
  // A single replacement stays in the requested slot, regardless of full-card order.
  const fresh=Hue.generate(state.items.length,state.brief,fixed).items.find(c=>!c.locked);
  modify(q=>q.items[i]=fresh)
 }else{const value=Hue.format(c.hex,format);copy(value,'已复制 '+value)}
};
$('#format').value=format;
$('#format').onchange=e=>{format=e.target.value;store('format',format);paintPalette()};
$('#copyAll').onclick=()=>copy(state.items.map(c=>Hue.format(c.hex,format)).join('\n'),'已复制全部 '+state.items.length+' 个色值');
function render(){
 if(mode==='photo'&&state.photoId){
  if(images.has(state.photoId))photoId=state.photoId;else mode='free'
 }
 $('#paletteTitle').textContent=state.title;$('#undo').disabled=!previous.length;$('#redo').disabled=!next.length;
 paintSave();paintSettings();paintPalette();refreshStudio()
}
function go(random=false){
 if(!random&&mode==='photo'){refreshSample();return}
 let pins=locks(),n=state.count||Math.max(Math.min(12,pins.length+1),Math.floor(3+Math.random()*6));
 if(n<pins.length){toast('颜色数量少于指定色，请增加数量或解除锁定');return}
 const brief=random?'':state.brief.trim();
 const {title,items,matched}=Hue.generate(n,brief,pins);
 const full=n===pins.length&&n===state.items.length;
 if(full&&items.every((c,i)=>c.hex===state.items[i].hex)){
   toast('已保留全部指定色，当前顺序无需调整');return
 }
 apply({title:full?state.title:title,items,count:state.count,brief});
 if(n===pins.length)toast('已保留全部指定色并自动排列');
 else if(brief&&!matched)toast('未识别到风格，已自动搭配。可试试「复古」或「低饱和」');
 else if(pins.length)toast('已保留指定色，按明暗和色调自动排列');
 if(matchMedia('(max-width:960px)').matches)window.scrollTo({top:0,behavior:'smooth'})
}
$('#generate').onclick=()=>go();$('#random').onclick=()=>go(true);
$('#random').title='忽略风格，保留已锁定的颜色和所选数量';
$('#reset').onclick=()=>{modify(q=>{q.brief='';q.count=5;q.items.forEach(c=>c.locked=false)},false);toast('已清空配色条件，当前色卡保留')};
$('#rename').onclick=()=>{
 dialog('修改色卡名称','<form><input id="newTitle" value="'+escapeText(state.title)+'" aria-label="色卡名称" maxlength="24" required autofocus>'+foot('确定')+'</form>');
 $('#newTitle').select();$('#modal form').onsubmit=e=>{e.preventDefault();let text=$('#newTitle').value.trim();if(!text)return;modify(q=>q.title=text);dlg.close()}
};
function editor(index){
 const add=index===undefined,original=state.items[index];
 let value=original?.hex||'#8395DD',H=0,S=0,V=0,custom=!!original?.locked,touched=!add;
 dialog(add?'添加颜色':'编辑颜色',
 '<form><div class="sv" role="group" aria-label="选择饱和度和明度"><i></i></div><input class="hue" type="range" min="0" max="360" aria-label="色相">'+
 '<div><label class="label" for="hexInput">色值</label><div class="flex color-input"><label class="well" title="打开系统取色器"><input aria-label="系统取色器" type="color" id="nativeColor"></label><input id="hexInput" placeholder="#8395DD 或 RGB 数值" autocomplete="off" spellcheck="false" maxlength="36"></div></div>'+
 '<div><label class="label" for="nameInput">颜色名称<small>选填</small></label><input id="nameInput" maxlength="24" autocomplete="off" placeholder="输入名字，或留空自动命名" value="'+escapeText(original?.name||'')+'"><div id="suggestions"></div></div>'+
 '<p class="desc" id="nameNote">点选下方建议可匹配色值。自定义名称会保留原色。</p><p id="editorError" class="err" hidden></p>'+foot(add?'添加并锁定':'保存并锁定')+'</form>');
 const area=$('.sv'),hue=$('.hue'),code=$('#hexInput'),label=$('#nameInput'),native=$('#nativeColor'),error=$('#editorError');
 function showError(text=''){error.hidden=!text;error.textContent=text}
 function sync(fromHex=true,write=true){
  if(fromHex){
   let [r,g,b]=Hue.rgb(value).map(v=>v/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
   V=max;S=max?d/max:0;
   if(d)H=(360+60*(max===r?(g-b)/d:max===g?(b-r)/d+2:(r-g)/d+4))%360
  }else{
   const f=n=>{const k=(n+H/60)%6;return 255*V*(1-S*Math.max(0,Math.min(k,4-k,1)))};
   value=Hue.hex([f(5),f(3),f(1)])
  }
  if(write)code.value=value;
  native.value=value;hue.value=H;
  $('#modal form').style.setProperty('--hue','hsl('+H+',100%,50%)');$('.well').style.background=value;
  $('.sv i').style.cssText='left:'+S*100+'%;top:'+(1-V)*100+'%;background:'+value;
  label.placeholder='自动命名 · '+InkNames.name(value);
  if(!custom&&(!original||original.hex!==value))label.value='';
  showError()
 }
 function pick(e){
  touched=true;
  const r=area.getBoundingClientRect();
  S=Hue.clamp((e.clientX-r.left)/r.width);V=Hue.clamp(1-(e.clientY-r.top)/r.height);
  sync(false)
 }
 area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);pick(e)};
 area.onpointermove=e=>{if(area.hasPointerCapture(e.pointerId))pick(e)};
 hue.oninput=()=>{touched=true;H=+hue.value;sync(false)};
 native.oninput=()=>{touched=true;value=native.value.toUpperCase();sync()};
 function parseColor(t){
   const clean=t.trim().replace(/^#/,'');
   if(/^([\da-f]{3}|[\da-f]{6})$/i.test(clean))return '#'+(clean.length===3?clean.replace(/./g,'$&$&'):clean).toUpperCase();
   const match=t.trim().match(/^(?:rgb\s*\()?\s*(\d{1,3})[ ,，]+(\d{1,3})[ ,，]+(\d{1,3})\s*\)?$/i);
   return match&&match.slice(1).every(x=>Number(x)<=255)?Hue.hex(match.slice(1).map(Number)):null
 }
 code.oninput=()=>{touched=true;const c=parseColor(code.value);if(c){value=c;sync(true,false)}};
 code.onblur=()=>{if(parseColor(code.value))code.value=value;else showError('请输入有效的 HEX 色值或三个 0 到 255 的 RGB 数字')};
 function suggest(){
  const t=label.value.trim(),s=InkNames.suggest(t,6);
  $('#suggestions').innerHTML=s.map(({hex,name})=>'<button type="button" class="suggest" data-hex="'+hex+'"><span class="dot" style="background:'+hex+'"></span>'+escapeText(name)+'</button>').join('');
  $('#nameNote').textContent=s.length?'点击建议色名可同时填入色值，也可以自定义名称。':'自定义名称会与当前色值一起保留。'
 }
 label.oninput=()=>{custom=!!label.value.trim();const match=InkNames.lookup(label.value);if(!touched&&match){value=match;sync()}suggest()};
 $('#suggestions').onclick=e=>{let b=e.target.closest('[data-hex]');if(!b)return;touched=true;custom=true;label.value=b.textContent;value=b.dataset.hex;sync();suggest()};
 sync();suggest();
 $('#modal form').onsubmit=e=>{
  e.preventDefault();
  const hex=parseColor(code.value);
  if(!hex){showError('色值格式有误，例如 #AABBCC 或 170, 187, 204');return}
  const duplicate=state.items.findIndex((c,i)=>i!==index&&c.hex===hex&&c.locked);
  if(duplicate!==-1){showError('这个色值已锁定，请换一个颜色。');return}
  const same=state.items.findIndex(c=>c.hex===hex&&!c.locked);
  let slot=add?(same!==-1?same:state.items.findIndex(c=>!c.locked)):index;
  const name=label.value.trim()||InkNames.name(hex,state.items.filter((c,i)=>i!==slot).map(c=>c.name));
  modify(q=>{
    const c={hex,name,locked:true};
    if(original&&original.hex===c.hex&&original.x!=null)Object.assign(c,{x:original.x,y:original.y,share:original.share});
    else q.items.forEach(x=>delete x.share);
    if(slot===-1)q.items.push(c);else q.items[slot]=c;
    const count=q.items.filter(v=>v.locked).length;
    if(q.count&&q.count<count)q.count=count
  });
  dlg.close();toast('已锁定「'+name+'」')
 }
}
const studyTitles=['风景插画','几何图案','品牌名片'];
function paintArt(){
 $('#art').innerHTML=designStudies(state.items,'mini').map((svg,i)=>'<button aria-label="预览'+studyTitles[i]+'" data-card="'+i+'">'+svg+'</button>').join('')
}
$('#art').onclick=e=>{const card=e.target.closest('[data-card]');if(card)preview(+card.dataset.card)};
function tabs(arr,active){
 return '<div class="format-tabs">'+arr.map((t,i)=>'<button type="button" data-tab="'+i+'" aria-pressed="'+(active===i)+'" class="'+(active===i?'active':'')+'">'+t+'</button>').join('')+'</div>'
}
function preview(start){
 let i=start,art=designStudies(state.items,'large');
 dialog('应用预览','<div id="bigArt"></div><div id="artTabs"></div><div class="foot"><div class="ribbon">'+strip(state)+'</div><button class="btn black" id="exportArt">'+ico('download')+'保存图片</button></div>','preview');
 function draw(){ $('#bigArt').innerHTML=art[i];$('#artTabs').innerHTML=tabs(studyTitles,i) }
 $('#artTabs').onclick=e=>{if(e.target.dataset.tab){i=+e.target.dataset.tab;draw()}};
 $('#exportArt').onclick=()=>raster(art[i].replace('width="100%" height="100%"','width="1800" height="1030"'),1800,1030,state.title+'-'+studyTitles[i]);draw()
}
function download(blob,name){
 const a=document.createElement('a'),url=URL.createObjectURL(blob);
 a.href=url;a.download=name.replace(/[\\/:*?"<>|]/g,'-');document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function raster(svg,w,h,name){
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
 const img=new Image();
 const fail=()=>{URL.revokeObjectURL(url);dlg.close();toast('图片生成失败，请重试或选择 SVG 格式')};
 img.onerror=fail;
 img.onload=()=>{
   const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');
   try{
     ctx.drawImage(img,0,0,w,h);URL.revokeObjectURL(url);
     canvas.toBlob(blob=>{if(!blob){fail();return}download(blob,name+'.png');dlg.close();toast('已生成 PNG 图片')},'image/png')
   }catch{fail()}
 };img.src=url
}
$('#export').onclick=()=>openLayout();$('#export').setAttribute('aria-label','排版与导出色卡');
const strip=p=>p.items.map(c=>'<span style="background:'+c.hex+'"></span>').join('');
const page=()=>['#saved','#explore'].includes(location.hash)?location.hash.slice(1):'studio';
let group='全部',visible=[];
function loadPalette(p){
 requestId++;$('#photoArea').removeAttribute('aria-busy');
 // Older saved palettes can always be edited as colors, regardless of their source.
 const {title,items,count,brief='',group,photoId,preference}=clone(p);
 const copy={title,items,count,brief,group};
 mode=photoId&&images.has(photoId)?'photo':'free';
 if(mode==='photo')Object.assign(copy,{kind:'photo',photoId,preference});
 apply(copy);if(dlg.open)dlg.close();location.hash='studio';window.scrollTo(0,0)
}
// Album membership is separate from the original saved palettes and gallery tags.
let albums=read('favoriteAlbums',[]),albumFilter='all';
const albumsFor=p=>{const key=signature(p);return albums.filter(a=>a.keys.includes(key))};
const currentAlbum=()=>albums.find(a=>a.id===albumFilter);
const makeAlbum=(name,keys)=>({id:crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2),name,keys});
function refreshFavorites(){
 if(!['all','loose'].includes(albumFilter)&&!currentAlbum())albumFilter='all';
 paintSave();if(page()!=='studio')paintLibrary()
}
function commitAlbums(message){
 dlg.close();toast(message);store('favoriteAlbums',albums);refreshFavorites()
}
function confirmRemoval(title,detail,label,action){
 dialog(title,'<p class="desc confirm-detail">'+escapeText(detail)+'</p><div class="foot"><button type="button" class="btn secondary" data-dismiss>返回</button><button class="btn danger" id="confirmRemove">'+label+'</button></div>','album-modal');
 $('#confirmRemove').onclick=()=>{dlg.close();action()}
}
function filterChip(id,title,count,icon){
 const on=albumFilter===id;
 return '<button type="button" data-album="'+escapeText(id)+'" aria-pressed="'+on+'" title="'+escapeText(title)+'" class="chip '+(on?'active':'')+'">'+ico(icon)+'<span>'+escapeText(title)+'</span><small>'+count+'</small></button>'
}
function paintAlbumBar(){
 const chosen=currentAlbum(),assigned=new Set(albums.flatMap(a=>a.keys));
 const free=favorites.filter(p=>!assigned.has(signature(p))).length;
 $('#filters').innerHTML=filterChip('all','全部收藏',favorites.length,'heart')+filterChip('loose','未分类',free,'inbox')+
  albums.map(a=>filterChip(a.id,a.name,a.keys.length,'folder')).join('');
 const tools=$('#albumTools');tools.hidden=!chosen;
 tools.innerHTML=chosen?'<h2>'+ico('folder')+'<span>'+escapeText(chosen.name)+'</span></h2><div class="flex">'+
  '<button id="manageCards" class="plain">'+ico('settings')+'管理色卡</button><button id="renameAlbum" class="plain">'+ico('pencil')+'重命名</button><button id="deleteAlbum" class="plain">'+ico('trash')+'删除合集</button></div>':''
}
const albumError='<p class="err" id="albumError" role="alert" hidden></p>';
function nameField(name=''){
 return '<div class="album-input"><label class="label" for="albumName">合集名称</label><input type="text" id="albumName" autocomplete="off" maxlength="30" placeholder="例如，春日灵感、角色配色" value="'+escapeText(name)+'" aria-describedby="albumError">'+albumError+'</div>'
}
function validName(skipId){
 const input=$('#albumName'),name=input.value.trim(),key=t=>t.normalize('NFKC').toLowerCase().trim();
 let error='';
 if(!name)error='请填写合集名称';
 else if(['全部收藏','未分类'].includes(key(name)))error='这是系统分类名称，请换一个名字';
 else if(albums.some(a=>a.id!==skipId&&key(a.name)===key(name)))error='已有同名合集，请换一个名字';
 if(error){
   $('#albumError').textContent=error;$('#albumError').hidden=false;input.focus();
   input.oninput=()=>{$('#albumError').hidden=true};return null
 }
 return name
}
function albumEditor(mode,album){
 const create=mode==='create',rename=mode==='rename',hasList=!rename&&favorites.length>0;
 const selected=new Set(album?.keys||[]);
 const list=hasList?'<div class="card-choices"><div class="row"><h3>'+(create?'选择色卡':'我的收藏')+'</h3><span id="selectedCount"></span></div>'+
  (favorites.length>6?'<input type="search" id="findCard" placeholder="搜索收藏的色卡" aria-label="搜索收藏的色卡">':'')+
  '<div id="selectCards" class="choice-list"></div></div>':'';
 const title=create?'新建合集':rename?'重命名合集':'管理色卡';
 const header=mode==='manage'?'<p class="desc">勾选要放进「'+escapeText(album.name)+'」的色卡。取消勾选只会从该合集中移除。</p>':nameField(album?.name);
 dialog(title,'<form>'+header+list+foot(create?'创建合集':'保存')+'</form>','album-modal');
 if(hasList){
   const count=()=>$('#selectedCount').textContent='已选 '+selected.size+' 张';
   const choices=()=>{
     const q=($('#findCard')?.value||'').trim().toLowerCase();
     $('#selectCards').innerHTML=favorites.map((p,i)=>matches(p,q)?
      '<label class="choice"><input type="checkbox" value="'+i+'" '+(selected.has(signature(p))?'checked':'')+'><span class="ribbon">'+strip(p)+'</span><span class="choice-name">'+escapeText(p.title)+'</span><small>'+p.items.length+' 色</small></label>':'').join('')||'<p class="desc no-choice">没有匹配的色卡</p>';
     count()
   };
   choices();if($('#findCard'))$('#findCard').oninput=choices;
   $('#selectCards').onchange=e=>{
     const key=signature(favorites[Number(e.target.value)]);
     if(e.target.checked)selected.add(key);else selected.delete(key);count()
   }
 }
 $('#albumName')?.select();
 $('#modal form').onsubmit=e=>{
   e.preventDefault();
   const name=mode==='manage'?album.name:validName(album?.id);
   if(!name)return;
   if(create){
     const a=makeAlbum(name,[...selected]);albums.push(a);albumFilter=a.id;$('#search').value=''
   }else if(rename)album.name=name;
   else album.keys=[...selected];
   commitAlbums(create?'已创建「'+name+'」':rename?'合集已重命名':'已更新合集，共 '+selected.size+' 张色卡')
 }
}
function assignAlbums(p){
 if(!isFav(p))return;
 const key=signature(p);
 const rows=albums.map((a,i)=>'<label class="choice"><input type="checkbox" value="'+i+'" '+(a.keys.includes(key)?'checked':'')+'>'+ico('folder')+'<span class="choice-name">'+escapeText(a.name)+'</span><small>'+a.keys.length+' 张</small></label>').join('');
 dialog('加入合集','<form><div class="album-card"><span class="ribbon">'+strip(p)+'</span><strong>'+escapeText(p.title)+'</strong></div>'+
   (rows?'<p class="desc">可同时加入多个合集。取消全部勾选会将色卡归入未分类。</p><div class="choice-list">'+rows+'</div><button type="button" class="plain" id="inlineNew">'+ico('plus')+'新建合集</button>':'<p class="desc">创建第一个合集，收好这张色卡。</p>')+
   '<div id="inlineName" '+(rows?'hidden':'')+'>'+nameField()+(rows?'<button type="button" class="plain quiet" id="cancelInline">取消新建</button>':'')+'</div>'+foot(rows?'完成':'创建并加入')+'</form>','album-modal');
 if(rows){
   $('#inlineNew').onclick=()=>{$('#inlineNew').hidden=true;$('#inlineName').hidden=false;$('#albumName').focus()};
   $('#cancelInline').onclick=()=>{$('#inlineNew').hidden=false;$('#inlineName').hidden=true;$('#albumError').hidden=true}
 }else $('#albumName').focus();
 $('#modal form').onsubmit=e=>{
   e.preventDefault();
   const create=!$('#inlineName').hidden,name=create?validName():null;
   if(create&&!name)return;
   $$('#modal .choice input').forEach(c=>{
     const a=albums[Number(c.value)];
     if(!c.checked)a.keys=a.keys.filter(k=>k!==key);
     else if(!a.keys.includes(key))a.keys.push(key)
   });
   if(create)albums.push(makeAlbum(name,[key]));
   const chosen=albumsFor(p);
   commitAlbums(chosen.length===0?'已移至未分类':chosen.length===1?'已加入「'+chosen[0].name+'」':'已加入 '+chosen.length+' 个合集')
 }
}
$('#createAlbum').onclick=()=>albumEditor('create');
$('#albumTools').onclick=e=>{
 const a=currentAlbum(),id=e.target.closest('button')?.id;if(!a)return;
 if(id==='manageCards')albumEditor('manage',a);
 if(id==='renameAlbum')albumEditor('rename',a);
 if(id==='deleteAlbum')confirmRemoval('删除合集','确定删除「'+a.name+'」吗？其中的 '+a.keys.length+' 张色卡会保留在我的收藏中。','删除合集',()=>{
   albums=albums.filter(item=>item.id!==a.id);albumFilter='all';$('#search').value='';commitAlbums('已删除合集，收藏的色卡已保留')
 })
};
function albumButton(p){
 const names=albumsFor(p).map(a=>a.name);
 const text=names.length?names.join('、'):'加入合集';
 return '<button class="album-link '+(names.length?'categorized':'')+'" title="'+escapeText(names.length?'管理所属合集 · '+text:text)+'" aria-label="为「'+escapeText(p.title)+'」选择合集">'+ico('folder')+'<span>'+escapeText(text)+'</span>'+ico('chevron')+'</button>'
}
const matches=(p,q,extra=[])=>!q||[p.title,...p.items.flatMap(c=>[c.hex,c.name]),...extra].some(s=>s.toLowerCase().includes(q));
function emptyShelf(gallery,q){
 let message='还没有收藏，点击色卡旁的爱心就能保存在这里',button='浏览灵感库',icon='heart';
 if(q){message='暂时没有符合条件的色卡';button='清除搜索';icon='search'}
 else if(!gallery&&currentAlbum()){
   message='这个合集里还没有色卡';button=favorites.length?'从收藏中添加':'浏览灵感库';icon='folder'
 }else if(!gallery&&albumFilter==='loose'&&favorites.length){
   message='所有收藏都已加入合集';button='查看全部收藏';icon='inbox'
 }
 return '<div class="empty">'+ico(icon)+'<p>'+message+'</p><button class="btn secondary" id="browse">'+button+'</button></div>'
}
function paintLibrary(){
 const gallery=page()==='explore',q=$('#search').value.trim().toLowerCase();
 $('#shelfTitle').textContent=gallery?'灵感库':'我的收藏';
 $('#createAlbum').hidden=gallery;$('#albumTools').hidden=true;
 $('#filters').classList.toggle('albums',!gallery);
 if(gallery){
   $('#filters').innerHTML=['全部',...new Set(collections.map(p=>p.group))].map(t=>'<button class="chip '+(t===group?'active':'')+'">'+t+'</button>').join('');
   visible=builtIn.filter((p,i)=>(group==='全部'||p.group===group)&&matches(p,q,collections[i].terms))
 }else{
   paintAlbumBar();
   const chosen=currentAlbum();
   visible=favorites.filter(p=>{
     if(chosen&&!chosen.keys.includes(signature(p)))return false;
     if(albumFilter==='loose'&&albumsFor(p).length)return false;
     return matches(p,q,albumsFor(p).map(a=>a.name))
   })
 }
 $('#tiles').innerHTML=visible.length?visible.map((p,i)=>{
  const saved=isFav(p);
  return '<article class="tile '+(gallery?'':'saved-tile')+'" data-tile="'+i+'"><button class="mini" title="使用这组配色" aria-label="使用'+escapeText(p.title)+'">'+strip(p)+'</button><div class="tile-info row"><button class="open">'+escapeText(p.title)+'</button>'+iconBtn('fav '+(saved?'active':''),'heart',saved?'取消收藏':'收藏')+'</div>'+(gallery?'':albumButton(p))+'</article>'
 }).join(''):emptyShelf(gallery,q)
}
$('#filters').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(page()==='saved')albumFilter=b.dataset.album;else group=b.textContent;
 paintLibrary()
};
$('#search').oninput=paintLibrary;
$('#tiles').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='browse'){
   if($('#search').value){$('#search').value='';paintLibrary()}
   else if(page()==='saved'&&currentAlbum()&&favorites.length)albumEditor('manage',currentAlbum());
   else if(page()==='saved'&&albumFilter==='loose'&&favorites.length){albumFilter='all';paintLibrary()}
   else location.hash='explore';
   return
 }
 const p=visible[+b.closest('[data-tile]').dataset.tile];
 if(b.classList.contains('fav'))toggleSave(p);
 else if(b.classList.contains('album-link'))assignAlbums(p);
 else loadPalette(p)
};
window.addEventListener('storage',e=>{
 if(e.key!==null&&!['isle.1.favorites','isle.1.favoriteAlbums'].includes(e.key))return;
 if(dlg.open&&dlg.classList.contains('album-modal')){dlg.close();toast('收藏已在其他标签页更新，请重新打开合集')}
 favorites=read('favorites',[]);albums=read('favoriteAlbums',[]);
 refreshFavorites()
});
function route(){
 const studio=page()==='studio';
 $('#studio').hidden=!studio;$('#library').hidden=studio;
 $$('nav a').forEach(el=>{el.classList.toggle('current',el.hash==='#'+page());if(el.classList.contains('current'))el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 group='全部';$('#search').value='';if(!studio)paintLibrary();window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);
$('#history').onclick=()=>{
 const list=recents.length?recents:[state];
 dialog('历史记录','<div class="hist">'+list.map((p,i)=>'<button data-record="'+i+'"><span class="mini">'+strip(p)+'</span><span>'+escapeText(p.title)+'<small>'+p.items.length+' 色 · '+(p.time?new Date(p.time).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'当前色卡')+'</small></span></button>').join('')+'</div><p class="desc" style="margin-top:16px">仅在当前浏览器保留最近 48 张色卡。</p>');
 $('.hist').onclick=e=>{let b=e.target.closest('button');if(b)loadPalette(list[+b.dataset.record])}
};
$('#help').onclick=()=>dialog('使用帮助','<div class="explain">'+[
 ['怎样从图片提取颜色？','上传、拖入或粘贴一张图片，也可以点示例图片。拖动圆点就能调整取色位置，锁定的颜色会保留。色块占比为抽样估算，移动后不再显示这一组的占比。'],
 ['图片会保存吗？','原图仅在当前标签页临时使用。历史和收藏只保存配色与相关设置。关闭页面后，如要导出带原图的版式，请重新选择图片。'],
 ['怎样排版？','点击下方的版式或上方的「导出色卡」，设置比例、背景和文字后保存。选择影集版式会使用当前图片，其他模式下会使用配色插画。'],
 ['从哪里开始？','在「自由配色」里直接点「随机生成」即可。默认生成 5 色，数量栏的更多选项支持 2 至 12 色，选「自动」可让数量随搭配变化。'],
 ['怎样指定颜色？','点「添加颜色」，可用取色器、HEX 或 RGB 数值。输入色名后点选建议会填入对应色值，也可直接填写自己的名字。色名是近似描述，以色值为准。'],
 ['怎么让配色更接近想法？','试试「雨后的森林，低饱和」或「粉紫色渐变」。风格通过本地关键词和预设识别，可搭配冷暖、明暗与饱和度描述。点「生成色卡」应用条件。'],
 ['指定色会排在哪里？','自由配色会保留指定色的色值和名称，按整张色卡的明暗和色调安排位置。若全部颜色都已指定，生成时只调整顺序。点「只换这一色」时，其他颜色留在原位。'],
 ['只保留喜欢的颜色','点锁图标保留颜色或解除锁定，指定色默认锁定。点击色名可以编辑。随机生成会清空风格并保留数量和锁定色。想完全随机时，先点重置。'],
 ['怎样调整颜色顺序？','按住色块拖到想放的位置，松手后其他颜色会依次让位。拖出色卡松手或按 Esc 取消，也可以用「撤销」恢复。用 Tab 选中色块后，按方向键也能移动。锁定的颜色同样可以移动。'],
 ['怎样使用色卡？','点击色块就能复制色值。应用预览会选取或插值出五个代表色。导出图片时可隐藏标题、色名或色值，开发时也能导出 CSS 和 JSON。'],
 ['怎样整理收藏？','在「我的收藏」中新建合集并勾选色卡。点击色卡下方的文件夹，可同时加入多个合集。删除合集会保留其中的色卡。'],
 ['色卡保存在哪里？','合集、收藏和最近的历史记录保存在当前设备的浏览器中。清除网站数据会同时清除这些记录。']
 ].map(([h,t])=>'<div><h3>'+h+'</h3><p>'+t+'</p></div>').join('')+'</div>');
document.addEventListener('keydown',e=>{
 if(dlg.open||page()!=='studio'||e.target.matches('textarea,input,select')||e.isComposing)return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();if(e.shiftKey)travel(next,previous);else travel(previous,next)}
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();go()}
});

