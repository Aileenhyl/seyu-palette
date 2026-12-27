window.designStudies=(items,uid)=>{
 const colors=Hue.displayColors(items), [ink,blue,lilac,paper,red]=colors;
 const open=(id,box='0 0 360 206')=>'<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="'+box+'" preserveAspectRatio="xMidYMid slice" style="display:block;isolation:isolate" aria-hidden="true"><defs><filter id="'+id+'paper"><feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="3" stitchTiles="stitch"/></filter></defs>';
 const finish=(id,opacity)=>'<rect width="100%" height="100%" filter="url(#'+id+'paper)" opacity="'+opacity+'" style="mix-blend-mode:soft-light"/></svg>';
 const fan=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const geo=open('b'+uid,'0 0 360 216')+
 rect(0,0,360,216,paper)+
 '<g transform="translate(-36 0)">'+
 rect(0,0,144,108,red)+
 '<path d="M36 108A108 108 0 0 1 144 0V108Z" fill="'+ink+'"/>'+
 '<path d="M70 108A74 74 0 0 1 144 34V108Z" fill="'+lilac+'"/>'+
 '<path d="M106 108A38 38 0 0 1 144 70V108Z" fill="'+paper+'"/>'+
 rect(144,0,108,108,paper)+
 '<g transform="translate(198 54)">'+fan(12,i=>'<ellipse rx="10.5" ry="29" cy="-24.6" transform="rotate('+i*30+')" fill="'+red+'"/>')+dot(0,0,17,ink)+'</g>'+
 rect(252,0,108,108,blue)+
 '<path d="M252 108V0H360Q359 96 252 108" fill="'+ink+'"/><path d="M252 108Q253 5 360 0Q359 103 252 108" fill="'+lilac+'"/>'+
 rect(360,0,72,108,red)+
 fan(4,i=>'<path d="M360 '+(27*i)+'h36l-36 27Z" fill="'+paper+'"/>')+
 rect(0,108,90,108,blue)+rect(90,108,108,108,red)+rect(198,108,108,108,lilac)+rect(306,108,126,108,ink)+
 fan(4,i=>dot(62,121.5+i*27,10,paper))+
 '<path d="M90 108h108v108A108 108 0 0 1 90 108" fill="'+paper+'"/>'+
 '<path d="M90 108h108v108Z" fill="'+blue+'"/>'+
 '<path d="M198 108h108a54 54 0 1 1-108 0" fill="'+ink+'"/>'+
 '<path d="M198 216h108a54 54 0 1 0-108 0" fill="'+red+'"/>'+
 dot(252,162,24,paper)+
 fan(4,i=>'<path d="M306 '+(108+i*27)+'h90l-90 27Z" fill="'+[blue,lilac,blue,lilac][i]+'"/>')+
 '</g>'+finish('b'+uid,'.19');
 const id='p'+uid;
 const flower=(col,count)=>fan(count,i=>'<ellipse cy="-35" rx="12" ry="36" stroke="'+col+'" stroke-width="1.15" fill="none" transform="rotate('+(360/count*i)+')"/>');
 const print=open(id)+
 '<defs><linearGradient id="bg'+id+'" x1="0" x2=".7" y2="1"><stop stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#11081b" stop-opacity=".12"/></linearGradient>'+
 '<filter id="shadow'+id+'" x="-50%" y="-60%" width="200%" height="250%"><feDropShadow dx="2" dy="3" stdDeviation="1.4" flood-color="#0F0B23" flood-opacity=".32"/><feDropShadow dx="5" dy="10" stdDeviation="8" flood-color="#190F20" flood-opacity=".25"/></filter>'+
 '<filter id="shade'+id+'" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>'+
 '<clipPath id="clip'+id+'"><rect width="186" height="106" rx="2"/></clipPath></defs>'+
 rect(0,0,360,206,lilac)+'<rect width="360" height="206" fill="#fff" opacity=".36"/>'+
 '<g filter="url(#shade'+id+')" fill="'+ink+'" opacity=".28"><path d="M-20 0L75 -25 12 235 -20 240Z M-35 80L350 -70 400 -26 -20 123Z M200 261L374 37 400 190 303 245Z"/></g>'+
 '<g transform="translate(149 20) rotate(12 93 53)" filter="url(#shadow'+id+')">'+rect(0,0,186,106,paper)+
 '<g clip-path="url(#clip'+id+')"><g transform="translate(118 53) rotate(-8) scale(1.24)">'+flower(red,25)+dot(0,0,8,red)+'</g>'+rect(0,0,186,106,'url(#bg'+id+')')+
 '<g transform="translate(12 10)">'+fan(3,i=>rect(0,i*3.7,32-5*i,1,ink))+'</g></g></g>'+
 '<g transform="translate(37 59) rotate(-12 93 53)" filter="url(#shadow'+id+')">'+rect(0,1.8,186,106,blue)+rect(0,0,186,106,ink)+
 '<g transform="translate(93 26) scale(.185)">'+flower(paper,16)+'</g>'+
 '<text x="93" y="71" font-size="41" text-anchor="middle" fill="'+paper+'" font-family="Georgia,Times New Roman,serif" letter-spacing="-1.7">Forma</text>'+
 '<text x="95" y="87" font-size="6.5" text-anchor="middle" fill="'+paper+'" font-family="Arial,sans-serif" letter-spacing="3.9">STUDIO</text>'+rect(0,0,186,106,'url(#bg'+id+')')+'</g>'+
 '<path d="M-40 175L-40 245 374 245 397 44 318 158 156 198Z" opacity=".14" fill="'+ink+'" filter="url(#shade'+id+')"/>'+finish(id,'.44');
 return [drawShore(colors,uid),geo,print]
};
