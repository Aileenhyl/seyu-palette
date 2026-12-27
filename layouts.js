'use strict';
function photoSource(full){
 const rec=mode==='photo'&&images.get(state.photoId);
 return rec?(full?rec.src:rec.thumb):''
}
function samplesMarkup(uid){
 const src=photoSource(false);
 return Typeset.titles.map((name,i)=>{
  const bg=['#FFFFFF','#FFFFFF','#FAF6ED','#FFFFFF','#FFFFFF','#FAF6ED'][i];
  const svg=Typeset.draw(i,state.items,{title:state.title,src,uid,background:bg,format,width:2400,height:1800});
  return '<button aria-label="排版 · '+name+'" data-template="'+i+'"><span class="proof">'+svg+'</span><span class="layout-name">'+name+'</span></button>'
 }).join('')
}
function paintLayouts(){
 $('#layouts').innerHTML=samplesMarkup('shelf');
 $('#layouts').onclick=e=>{
  const b=e.target.closest('[data-template]');if(b)openLayout(+b.dataset.template)
 }
}
function openLayout(which){
 const opt={showTitle:true,showNames:true,showValues:true,bg:0,ratio:0,template:0,...read('typeset',{})};
 if(which!=null)opt.template=which;
 const heights=[1800,2400,3200,1350],papers=['#FFFFFF','#FAF6ED','#20212A'],kinds=['PNG','SVG','CSS','JSON'];
 const bgLabels=['纸白','暖米','深灰'].map((s,i)=>'<i style="background:'+papers[i]+'"></i>'+s);
 let kind=0,f=format,content='',size=heights[opt.ratio];
 dialog('色卡排版与导出',
 '<div class="type-body"><div class="type-left"><div id="artBoard"></div><div class="type-caption row"><span id="printSize"></span><span id="srcInfo"></span></div><div id="miniatures">'+samplesMarkup('editor')+'</div></div>'+
 '<div class="type-controls"><div><div class="label">导出格式</div><div id="outTabs"></div></div>'+
 '<div id="printOptions">'+
 '<div><div class="label">画面比例</div><div id="ratios"></div></div>'+
 '<div><div class="label">背景颜色</div><div id="papers"></div></div>'+
 '<div><div class="row label"><label for="outTitle">色卡标题</label><label class="flag"><input type="checkbox" data-opt="showTitle">显示标题</label></div>'+
 '<input id="outTitle" maxlength="24" value="'+escapeText(state.title)+'" placeholder="输入标题"></div>'+
 '<div class="checks"><label><input type="checkbox" data-opt="showNames">显示色名</label><label><input type="checkbox" data-opt="showValues">显示色值</label></div></div>'+
 '<div id="formatField" class="row"><label class="label" for="outformat">色值格式</label><select id="outformat"><option>HEX</option><option>RGB</option><option>HSL</option></select></div>'+
 '<div class="type-download"><button id="copyCode" class="btn secondary">'+ico('copy')+'复制代码</button><button class="btn primary" id="exportFile"></button></div></div></div>','typesetter');
 const art=$('#artBoard'),title=$('#outTitle');
 $('#outformat').value=f;
 $$('[data-opt]').forEach(el=>{el.checked=opt[el.dataset.opt]});
 function compose(full=false){
  return Typeset.draw(opt.template,state.items,{...opt,format:f,title:title.value.trim(),width:2400,height:size,background:papers[opt.bg],src:photoSource(full),uid:full?'export':'try'})
 }
 function draw(){
  const printing=kind<2;
  size=heights[opt.ratio];
  $('#outTabs').innerHTML=tabs(kinds,kind);$('#ratios').innerHTML=tabs(['4:3','1:1','3:4','16:9'],opt.ratio);
  $('#papers').innerHTML=tabs(bgLabels,opt.bg);
  $('#miniatures').hidden=$('#printOptions').hidden=$('.type-caption').hidden=!printing;
  $('#copyCode').hidden=printing;$('#formatField').hidden=printing&&!opt.showValues;
  $('#printSize').textContent=Typeset.titles[opt.template]+'  ·  2400 × '+size+' px';
  $('#srcInfo').textContent=opt.template===0&&photoSource(false)?'此版式会包含当前图片':'';
  $$('#miniatures button').forEach((b,i)=>setPressed(b,i===opt.template));
  $('#exportFile').innerHTML=ico('download')+'下载 '+kinds[kind];
  title.disabled=!opt.showTitle;
  if(printing)content=compose();
  else if(kind===2)content=':root {\n'+state.items.map((c,i)=>'  --color-'+(i+1)+': '+Hue.format(c.hex,f)+'; /* '+c.name.replaceAll('*/','* /')+' */').join('\n')+'\n}';
  else content=JSON.stringify({title:title.value.trim()||state.title,format:f,colors:state.items.map(c=>({name:c.name,value:Hue.format(c.hex,f)}))},null,2);
  art.classList.toggle('code',!printing);
  art.innerHTML=printing?content:'<pre>'+escapeText(content)+'</pre>'
 }
 const redraw=()=>{draw();store('typeset',opt)};
 $('#miniatures').onclick=e=>{const b=e.target.closest('[data-template]');if(b){opt.template=+b.dataset.template;redraw()}};
 for(let [sel,fn] of [['#outTabs',n=>kind=n],['#ratios',n=>opt.ratio=n],['#papers',n=>opt.bg=n]]){
  $(sel).onclick=e=>{const b=e.target.closest('[data-tab]');if(b){fn(+b.dataset.tab);redraw()}}
 }
 $('#printOptions').onchange=e=>{if(e.target.dataset.opt){opt[e.target.dataset.opt]=e.target.checked;redraw()}};
 title.oninput=draw;$('#outformat').onchange=e=>{f=e.target.value;draw()};
 $('#copyCode').onclick=()=>copy(content,'已复制 '+kinds[kind]);
 $('#exportFile').onclick=()=>{
  const name=(title.value.trim()||state.title)+(kind<2?'-'+Typeset.titles[opt.template]:'');
  if(kind===0){raster(compose(true),2400,size,name);return}
  const blob=new Blob([kind===1?compose(true):content],{type:['','image/svg+xml','text/css','application/json'][kind]+';charset=utf-8'});
  download(blob,name+'.'+kinds[kind].toLowerCase());dlg.close();toast('已生成 '+kinds[kind]+' 文件')
 };draw()
}
