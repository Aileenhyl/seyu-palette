// The same document is used for the thumbnail, the proof and the final artwork.
window.Typeset=(()=>{
  const titles=['影像手记','经典横排','条纹色谱','圆形色样','渐变光谱','山海拼贴'];
  const serif='Noto Serif CJK SC,Songti SC,SimSun,serif';
  const sans='Arial,PingFang SC,Microsoft YaHei,Noto Sans CJK SC,sans-serif';
  const mono='SFMono-Regular,Consolas,Liberation Mono,monospace';
  const esc=v=>escapeText(String(v).replace(/[\u0000-\u001f\ud800-\udfff\ufffe\uffff]/gu,' '));
  const two=n=>String(n).padStart(2,'0');
  const rect=(x,y,w,h,c,r=0,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" '+extra+'/>';
  const circle=(x,y,r,c,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+extra+'/>';
  const widthOf=(s,isCode)=>Array.from(s).reduce((a,k)=>a+(isCode?.63:/[a-zA-Z0-9,.: _-]/.test(k)&&!/[WMwm]/.test(k)?.75:1.06),0);
  function label(s,x,cy,maxWidth,size,ink,family=sans,weight=400,align='middle'){
    if(!s)return '';
    const z=Math.min(size,maxWidth/Math.max(1,widthOf(s,family===mono)));
    return '<text x="'+x+'" y="'+(cy+z*.34)+'" text-anchor="'+align+'" font-family="'+family+'" font-size="'+z+'" font-weight="'+weight+'" fill="'+ink+'">'+esc(s)+'</text>';
  }
  function draw(index,items,options={}){
    const {title='',showTitle=true,showNames=true,showValues=true,format='HEX',width=2400,height=1800,src='',background='#FFFFFF',uid='art'}=options;
    const id='seyu'+String(uid).replace(/[^a-z0-9_-]/ig,'')+'-'+index+'-';
    const safe=h=>/^#[a-f\d]{6}$/i.test(h)?h:'#808080';
    const paper=safe(background),dark=Hue.lum(paper)<.3;
    const fg=dark?'#F5F4F2':'#21222C',muted=dark?'#C7C8D1':'#555968';
    const hair='stroke="'+fg+'" stroke-opacity=".16" stroke-width="1"';
    const n=items.length,colors=items.map(c=>safe(c.hex));
    const W=1200,H=height*W/width,pad=H<700?38:52,X=pad,B=W-2*pad;
    const tall=H>=1200,wide=H<800;
    const hasTitle=showTitle&&title.trim(),rowsOfText=Number(showNames)+Number(showValues);
    const all=fn=>items.map((_,i)=>fn(i)).join('');
    const code=i=>Hue.format(colors[i],format);
    const entries=items.map((c,i)=>{
      const s=String(c.name||'').trim(),parts=Array.from(s);
      if(widthOf(s,false)<=10||[2,5].includes(index))return [s];
      const cut=Math.ceil(parts.length/2);
      return [parts.slice(0,cut).join(''),parts.slice(cut).join('')];
    });
    const lines=(showNames?Math.max(...entries.map(x=>x.length)):0)+Number(showValues);
    function legend(i,x,y,w,h,left=false){
      const names=showNames?entries[i]:[];
      if(!rowsOfText)return '';
      const lead=Math.min(tall?39:34,h/(names.length+Number(showValues)));
      let cy=y+(h-lead*(names.length+Number(showValues)))/2+lead*.5;
      const a=left?'start':'middle';
      let out='';
      for(let s of names){
        out+=label(s,x,cy,w,lead*.75,fg,sans,550,a);cy+=lead;
      }
      if(showValues)out+=label(code(i),x,cy,w,lead*.625,muted,mono,400,a);
      return out;
    }
    const mounted=hasTitle?(wide?78:tall?137:105):0,top=pad+mounted,A=H-top-pad;
    let svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+W+' '+H+'" role="img">'+rect(0,0,W,H,paper);
    if(hasTitle){
      const face=[0,3,5].includes(index)?serif:sans;
      const cy=pad+mounted*.31;
      svg+=label(title,pad,cy,B-280,wide?42:tall?65:54,fg,face,700,'start');
      svg+=label('S E Y U   /   '+two(n),W-pad,cy+1,242,wide?19:22,muted,mono,400,'end');
    }
    // Balanced rows allow all counts from one to twelve, including odd counts.
    function grid(rowCount,y,h,gap,cell){
      let i=0,cellH=(h-(rowCount-1)*gap)/rowCount;
      for(let r=0;r<rowCount;r++){
        const cols=Math.ceil((n-i)/(rowCount-r)),cellW=B/cols;
        for(let j=0;j<cols;j++)svg+=cell(i++,X+j*cellW,y+r*(cellH+gap),cellW,cellH,j,cols);
      }
    }
    const rows=Math.ceil(n/6);
    if(index===0||index===4){
      const gap=wide?16:22,lead=wide&&rows===2?20:tall?35:28;
      const lh=lead*lines,swatch=index===4?(wide?22:tall?46:32):(wide?48:tall?115:78);
      const bottomH=rows*(lh+swatch+(lines?10:0))+gap*(rows-1);
      const areaH=A-bottomH-gap;
      if(index===0){
        svg+='<defs><clipPath id="'+id+'frame">'+rect(X,top,B,areaH,'#fff')+'</clipPath></defs><g clip-path="url(#'+id+'frame)">';
        if(/^data:image\/(?:jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(src)){
          svg+='<image x="'+X+'" y="'+top+'" width="'+B+'" height="'+areaH+'" preserveAspectRatio="xMidYMid slice" xlink:href="'+src+'"/>';
        }else{
          svg+=drawShore(Hue.displayColors(items),id).replace('width="100%" height="100%"','x="'+X+'" y="'+top+'" width="'+B+'" height="'+areaH+'" overflow="hidden"');
        }
        svg+='</g>';
      }else{
        const stops=all(i=>'<stop offset="'+(n===1?0:i/(n-1))+'" stop-color="'+colors[i]+'"/>');
        svg+='<defs><linearGradient id="'+id+'wash" x1="0%" y1="70%" x2="100%" y2="30%">'+stops+'</linearGradient></defs>';
        svg+=rect(X,top,B,areaH,'url(#'+id+'wash)',28,hair);
      }
      grid(rows,top+areaH+gap,bottomH,gap,(i,x,y,w,h,j,cols)=>{
        const inset=index===0?0:Math.min(13,w*.06);
        return rect(x+inset,y,w-2*inset,swatch,colors[i],inset?swatch/2:0,hair)+
          legend(i,x+w/2,y+h-lh,w-12,lh);
      });
    }
    if(index===1){
      grid(rows,top,A,tall?36:22,(i,x,y,w,h)=>{
        const lh=lines*(wide?29:tall?40:34),ch=h-lh-(lines?18:0);
        return rect(x,y,w,ch,colors[i],0,hair)+legend(i,x+w/2,y+h-lh,w-14,lh);
      });
    }
    if(index===2){
      const g=Math.min(14,A/n*.1),h=(A-g*(n-1))/n;
      const nameWidth=showNames?B*.214:0,valueWidth=showValues?B*(format==='HEX'?.156:.237):0;
      const w=B-nameWidth-valueWidth;
      svg+=all(i=>{
        const y=top+(h+g)*i,mid=y+h/2;
        let row=rect(X,y,w,h,colors[i],Math.min(9,h*.15),hair);
        if(showNames)row+=label(entries[i][0],X+w+22,mid,nameWidth-34,Math.min(29,h*.58),fg,sans,550,'start');
        if(showValues)row+=label(code(i),W-X,mid,valueWidth-10,Math.min(24,h*.5),muted,mono,400,'end');
        return row;
      });
    }
    if(index===3){
      const bands=n<=3?1:n<=6?2:n<10&&!wide?3:wide?2:3;
      grid(bands,top,A,20,(i,x,y,w,h)=>{
        const lh=Math.min(h*.19,tall?34:29)*lines;
        const r=Math.min((h-lh)*.435,B/Math.ceil(n/bands)*.425);
        const gap=lines?Math.min(26,(h-lh)*.072):0;
        const mid=y+(h-lh-gap)*.5;
        return circle(x+w/2,mid,r,colors[i],hair)+legend(i,x+w/2,mid+r+gap,w-18,lh);
      });
    }
    if(index===5){
      const artW=rowsOfText?B*(wide?.55:.555):B*.76;
      const tagsW=B-artW-32,x=X+artW+32;
      // A cut-paper sunrise constructed entirely from the selected palette.
      const c=j=>colors[j%n];
      const d=Math.min(artW,A),cx=artW*.63,cy=A*.33;
      let mural=rect(0,0,artW,A,c(0))+circle(cx,cy,d*.216,c(n-1));
      for(let k=0;k<4;k++){
        const y=A*(.37+k*.145),f=k%2===0;
        const path='M0 '+(y+(f?-.14:.06)*A)+' Q'+artW*.32+' '+(y+(f?.18:-.12)*A)+' '+artW*.56+' '+y+' T'+artW+' '+(y+(f?-.06:.075)*A)+' V'+A+' H0Z';
        mural+='<path d="'+path+'" fill="'+c(k+1)+'"/>';
      }
      svg+='<svg x="'+X+'" y="'+top+'" width="'+artW+'" height="'+A+'" overflow="hidden">'+mural+'</svg>';
      const slot=A/n;
      svg+=all(i=>{
        const mid=top+slot*(i+.5),h=Math.min(slot*.67,104);
        if(!rowsOfText)return rect(x,top+slot*i,tagsW,slot,colors[i],0,hair);
        const box=Math.min(h,88);
        let cell=rect(x,mid-box/2,box,box,colors[i],4,hair);
        if(i)cell+='<path d="M'+x+' '+(mid-slot/2)+'h'+tagsW+'" '+hair+'/>';
        return cell+legend(i,x+box+24,mid-h/2,tagsW-box-25,h,true);
      });
    }
    return svg+'</svg>';
  }
  return {titles,draw};
})();
