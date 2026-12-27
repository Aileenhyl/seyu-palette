window.Hue = (() => {
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), between=(a,b)=>a+Math.random()*(b-a);
 const mix=(a,b,t)=>a.map((v,i)=>v*(1-t)+b[i]*t);
 const rgb=h=>h.slice(1).match(/../g).map(s=>parseInt(s,16));
 const hex=v=>'#'+v.map(x=>Math.round(clamp(x,0,255)).toString(16).padStart(2,'0')).join('').toUpperCase();
 const linear=h=>rgb(h).map(x=>x/255<=.04045?x/3294.6:((x/255+.055)/1.055)**2.4);
 const lum=h=>{let [r,g,b]=linear(h);return .2126*r+.7152*g+.0722*b};
 function lab(h){
   const [r,g,b]=linear(h);
   const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
   return [.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]
 }
 function toHex([L,a,b]){
   // Reduce chroma to reach sRGB while keeping the intended lightness and hue.
   for(let i=0;i<=36;i++){
     const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
     const v=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
     if(i===36||v.every(x=>x>=-1e-6&&x<=1.000001))return hex(v.map(x=>255*(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055)));
     a*=.94;b*=.94
   }
 }
 const lch=([l,a,b])=>[l,Math.hypot(a,b),Math.atan2(b,a)*180/Math.PI];
 const polar=(l,c,h)=>[l,c*Math.cos(h*Math.PI/180),c*Math.sin(h*Math.PI/180)];
 const rotate=(a,b)=>(b-a+900)%360-180;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],(a[1]-b[1])*1.35,(a[2]-b[2])*1.35);
 function format(h,f){
   let v=rgb(h);
   if(f==='RGB')return 'rgb('+v.join(', ')+')';
   if(f==='HSL'){
     let [r,g,b]=v.map(x=>x/255),hi=Math.max(r,g,b),lo=Math.min(r,g,b),l=(hi+lo)/2,d=hi-lo,S=d?d/(1-Math.abs(2*l-1)):0,H=!d?0:60*(hi===r?(g-b)/d:hi===g?(b-r)/d+2:(r-g)/d+4);
     return 'hsl('+Math.round(H+360)%360+', '+Math.round(S*100)+'%, '+Math.round(l*100)+'%)'
   }
   return h
 }
 const presets=collections.map(x=>({...x,labs:x.hex.map(lab)}));
 const colors={红:26,橙:56,橘:53,黄:94,绿:147,青:189,蓝:254,紫:302,粉:352,棕:61,金:83,red:26,pink:352,orange:56,yellow:94,green:147,cyan:189,blue:254,purple:302,brown:61};
 function interpret(raw){
   let str=raw.trim().toLowerCase(),avoid=[],wanted=[];
   str=str.replace(/(?:不要|避免|拒绝|不喜欢|不想要|不含|别用|去掉|不带|无)([红橙橘黄绿青蓝紫粉棕])色?/g,(_,c)=>{avoid.push(colors[c]);return ' '});
   str=str.replace(/不要太亮|不要太鲜艳|不鲜艳|不要太艳|不太艳|不刺眼|不艳|不要高饱和/g,'柔和').replace(/不要太暗|不要太深|不暗/g,'明亮').replace(/不要太浅/g,'深色').replace(/不要太冷/g,'暖色').replace(/不要太暖/g,'冷色');
   const gray=/黑白|灰阶|灰度|无彩|无色|纯灰|黑灰|monochrome|grayscale/.test(str);
   const mono=gray||/同色|单色|一个色|单一|渐变/.test(str);
   const low=/低饱和|淡雅|灰调|柔和|素雅|浅淡|柔美|雾感|莫兰迪|低彩度|温柔|soft|muted|morandi/.test(str);
   const high=/鲜艳|浓郁|饱和度高|高饱和|跳跃|艳丽|多巴胺|浓烈|荧光|夺目|鲜亮|高彩度|vivid|vibrant/.test(str);
   const pale=/浅|明亮|通透|干净|清透|轻盈|明快|明度高|高明度|奶油|亮色|粉彩|淡色|light|pastel/.test(str);
   const dark=/暗|深色|深沉|低明度|深邃|深[红橙黄绿青蓝紫粉棕]|夜晚|暗黑|dark/.test(str);
   const warm=/温暖|暖色|偏暖|暖调|暖系|暖意|warm/.test(str);
   const cool=/冷调|冷色|偏冷|冷系|清冷|清凉|清爽|cool/.test(str);
   const contrast=/高对比|对比强|强烈|撞色|互补|对比色/.test(str);
   // Keep the scene's colors for compound nouns such as 青花瓷 or 黄昏.
   const colorWords=str.replace(/青花瓷?|青柠|青春|青年|青山|橙子|橘子海|橘子|黄昏|黄金时代|金融|金属|粉彩|紫罗兰|红酒|白云/g,' ');
   for(const key of colorWords.match(/[红橙橘黄绿青蓝紫粉棕金]|red|pink|orange|yellow|green|cyan|blue|purple|brown/g)||[])
     if(!wanted.some(h=>Math.abs(rotate(h,colors[key]))<10))wanted.push(colors[key]);
   const softTerms=/^(低饱和|温柔|清新|柔和|治愈|浪漫|明亮|奶油|温暖|宁静|清爽|简约|文艺|自然|安静|高级|暗调|鲜艳|温馨|高冷|情绪|暖色|暖调|冷色|浅淡|优雅|平静|活泼|开心|夏天|沉稳|明快|淡雅|高级感|柔美|轻盈|纯净)$/;
   const scored=presets.map(p=>{
     const hits=p.terms.filter(t=>str.includes(t)).map(t=>({t,w:softTerms.test(t)?1:Math.min(4,t.length)+.6})).sort((a,b)=>b.w-a.w);
     return {...p,score:!hits.length?0:hits[0].w+Math.min(3,hits.length-1)*.62,term:hits[0]?.t}
   });
   return {scored,gray,mono,low,high,pale,dark,warm,cool,contrast,wanted,avoid,known:!!(gray||mono||low||high||pale||dark||warm||cool||contrast||wanted.length||avoid.length||scored.some(p=>p.score))}
 }
 function choose(plan,pins){
   const best=Math.max(...plan.scored.map(p=>p.score));
   let pool=plan.scored.filter(p=>(!best||p.score>0&&p.score>=best-1.12)&&(!plan.wanted.length&&!pins.length||plan.gray||p.title!=='黑白映画'));
   if(!pool.length)pool=presets;
   const rank=p=>{
     let penalty=pins.length?pins.reduce((d,v)=>d+Math.min(...p.labs.map(x=>dist(v,x))),0)/pins.length:0;
     return (p.score||0)*.2-penalty*2.65+Math.random()*.47
   }
   return pool.map(p=>[p,rank(p)]).sort((a,b)=>b[1]-a[1])[0][0]
 }
 function resample(values,n){
   if(n===values.length)return values.slice();
   return Array.from({length:n},(_,i)=>{
     const j=i/(n-1)*(values.length-1);
     return mix(values[Math.floor(j)],values[Math.ceil(j)],j%1)
   })
 }
 const chromatic=([L,a,b])=>Math.hypot(a,b)>.026;
 // Choose a representative of the whole group, ignoring near-neutral swatches.
 function mainTone(pins){
   const tones=pins.filter(chromatic);
   if(!tones.length)return;
   const score=p=>tones.reduce((sum,q)=>sum+dist(p,q),0)/tones.length-.3*lch(p)[1];
   return tones.reduce((a,b)=>score(a)<=score(b)?a:b)
 }
 // Match pins to planned colors as a set. Each pin replaces a different
 // candidate, minimizing total displacement even when two pins are similar.
 function fillGaps(candidates,pins){
   if(!pins.length)return candidates;
   const size=1<<candidates.length;
   const cost=new Float64Array(size).fill(Infinity);
   const count=new Uint8Array(size);
   const distances=pins.map(p=>candidates.map(q=>dist(p,q)**2));
   let best=Infinity,used=0;
   cost[0]=0;
   for(let mask=0;mask<size;mask++){
     if(mask)count[mask]=1+count[mask&(mask-1)];
     const k=count[mask];
     if(k===pins.length){
       if(cost[mask]<best){best=cost[mask];used=mask}
       continue
     }
     if(cost[mask]>=best)continue;
     for(let j=0;j<candidates.length;j++){
       const bit=1<<j;
       if(mask&bit)continue;
       const next=mask|bit;
       cost[next]=Math.min(cost[next],cost[mask]+distances[k][j])
     }
   }
   return candidates.filter((_,i)=>!(used&(1<<i)))
 }
 // Find the best complete path through up to twelve colors. Short perceptual
 // steps keep hue families together. A soft lightness penalty limits zigzags
 // while allowing a contrasting accent to sit naturally at either edge.
 function arrange(items){
   const n=items.length;
   if(n<2)return items.slice();
   const tones=items.map(c=>lab(c.hex));
   const edges=tones.map(a=>tones.map(b=>{
     const delta=dist(a,b);
     const tint=Math.hypot(a[1]-b[1],a[2]-b[2]);
     return delta+.75*delta*delta+1.2*tint+.25*Math.max(0,a[0]-b[0])
   }));
   const size=1<<n,full=size-1;
   const cost=new Float64Array(size*n).fill(Infinity);
   const prev=new Int8Array(size*n);
   for(let i=0;i<n;i++)cost[(1<<i)*n+i]=0;
   for(let mask=1;mask<full;mask++){
     for(let last=mask;last;last&=last-1){
       const i=31-Math.clz32(last&-last),base=cost[mask*n+i];
       for(let rest=full^mask;rest;rest&=rest-1){
         const bit=rest&-rest,j=31-Math.clz32(bit);
         const at=(mask|bit)*n+j,score=base+edges[i][j];
         if(score<cost[at]){cost[at]=score;prev[at]=i}
       }
     }
   }
   let end=0,mask=full;
   for(let i=1;i<n;i++)if(cost[full*n+i]<cost[full*n+end])end=i;
   const ordered=Array(n);
   for(let pos=n-1;pos>=0;pos--){
     ordered[pos]=items[end];
     const last=prev[mask*n+end];mask^=1<<end;end=last
   }
   return ordered
 }
 function generate(n,raw,locks=[]){
   // Only the color and its label are fixed. Canonicalize before sampling
   // so neither the source slot nor the entry order biases the palette.
   locks=locks.map(({hex,name})=>({hex,name,locked:true})).sort((a,b)=>a.hex<b.hex?-1:a.hex>b.hex?1:0);
   if(locks.length===n)return {title:'自选配色',items:arrange(locks),matched:true};
   const plan=interpret(raw),pinLabs=locks.map(c=>lab(c.hex)),preset=choose(plan,pinLabs);
   const {wanted,avoid,gray,mono,low,high,pale,dark,warm,cool,contrast}=plan;
   let anchor=mainTone(pinLabs);
   const source=preset.labs.slice();
   if(!anchor)anchor=source.find(chromatic)||source[1];
   const [,ac,ah]=lch(anchor);
   let angle=between(-10,10);
   if(locks.length&&ac>.026){
     const nearest=source.filter(chromatic).sort((a,b)=>dist(a,anchor)-dist(b,anchor))[0];
     if(nearest)angle+=rotate(lch(nearest)[2],ah)*(preset.score?.20:.88)
   }
   const gain=between(.89,1.1),lift=between(-.038,.035),baseHue=ah+between(-7,7);
   const grad=mono||(!raw.trim()&&locks.length===1&&Math.random()<.22);
   const candidates=resample(source,n).map((q,i)=>{
     let [L,C,H]=lch(q),t=i/(n-1);
     L+=lift+between(-.018,.018);C*=gain*between(.94,1.06);H+=angle+between(-3,3);
     if(grad){
       L=.26+t*.665+lift;C=gray?0:clamp(ac,.07,.155)*(.53+Math.sin(t*Math.PI)*.62);
       H=baseHue+t*6;
     }
     if(wanted.length&&!gray){
       const accent=/点缀|为主|少量|一点/.test(raw)&&wanted.length>1;
       const pos=accent?(i===n-1?wanted.length-1:0):Math.min(wanted.length-1,Math.floor(t*wanted.length));
       let dest=wanted[pos];
       if(mono&&wanted.length>1){
         let k=t*(wanted.length-1),a=Math.floor(k);
         dest=wanted[a]+rotate(wanted[a],wanted[Math.ceil(k)])*(k-a)
       }
       H=dest+between(-10,10)+(t-.5)*14;
       C=clamp(C,.047,.20);
       if(dest===61)C*=.68;
       if(dest===83){L=.62+L*.27;C=.126}
       if(dest===352&&!mono)L=.32+L*.68;
       if(mono&&wanted.includes(352))L=.29+L*.70;
     }
     if(contrast&&!gray){
       if(!wanted.length||wanted.length===1)H=(wanted[0]??baseHue)+(i>=Math.ceil(n*.51)?174:0)+between(-12,12);
       L=.56+(L-.56)*1.23;C=Math.max(C,.115)
     }
     if(warm&&!cool)H+=rotate(H,57)*(wanted.length?.12:.58);
     if(cool&&!warm)H+=rotate(H,237)*(wanted.length?.12:.58);
     if(low&&!high)C=Math.min(.083,C*.65);
     if(high&&!low)C=Math.max(.13,C*1.34);
     if(pale&&!dark)L=.42+L*.57;
     if(dark&&!pale)L=.065+L*.59;
     if(gray)C=0;
     if(!gray&&i===0&&/黑色|黑金|红黑|黑红|黑灰|黑蓝/.test(raw)){L=.205;C=.012}
     if(!gray&&i===n-1&&/白色|奶油白|蓝白|米白|纯白|粉白/.test(raw)){L=.966;C=.014}
     for(let k=0;k<16&&avoid.some(h=>Math.abs(rotate(H,h))<27);k++)H+=29;
     return polar(clamp(L,.16,.975),C,H)
   });
   const out=locks.slice(),assigned=pinLabs.slice(),used=locks.map(c=>c.name);
   for(const v of fillGaps(candidates,pinLabs)){
     const [l,c,h]=lch(v);
     let selected,highest=-1;
     for(let k=0;k<32;k++){
       let y=k===0?v:polar(clamp(l+between(-1,1)*(.018+k*.006),.12,.988),gray?0:c*between(.73,1.22),h+between(-1,1)*(avoid.length?0:mono?3:13));
       let color=toHex(y),q=lab(color),d=Math.min(1,...assigned.map(o=>dist(q,o)));
       if(d>highest){selected=color;highest=d}
       if(d>Math.min(grad ? .06 : .082,.48/n))break
     }
     const name=InkNames.name(selected,used);
     out.push({hex:selected,name,locked:false});used.push(name);assigned.push(lab(selected))
   }
   const family=gray?'墨':wanted.slice(0,2).map(h=>Object.keys(colors).find(k=>colors[k]===h)).join('');
   const title=family?family+'色'+['序曲','光影','拾光','回响','印象'][Math.floor(between(0,5))]:preset.title;
   return {title,items:locks.length?arrange(out):out,matched:plan.known,term:preset.term}
 }
 function displayColors(items){
   let labs=items.map(x=>lab(x.hex));
   if(labs.length<5)labs=resample(labs,5);
   const sorted=labs.slice().sort((a,b)=>a[0]-b[0]);
   const a=sorted.shift(),d=sorted.pop();
   const c=sorted.pop(),b=sorted.shift();
   const e=sorted.sort((x,y)=>lch(y)[1]-lch(x)[1])[0];
   // Use the two lightest swatches for sky and sunlight, most vivid remaining for accents.
   const [sky,accent]=lch(c)[1]>lch(e)[1]?[e,c]:[c,e];
   return [a,b,sky,d,accent].map(toHex)
 }
 return {generate,interpret,displayColors,lab,toHex,hex,rgb,lum,format,clamp}
})();
