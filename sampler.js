// In-browser palette extraction. No image pixels or filenames leave the caller.
window.Pigment = (() => {
  const linear = Float64Array.from({length:256},(_,i) =>
    i <= 10 ? i / 3294.6 : ((i/255+.055)/1.055)**2.4);
  function lab(r,g,b){
    const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b);
    const m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b);
    const s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
    return {l:.2104542553*l+.793617785*m-.0040720468*s,
            a:1.9779984951*l-2.428592205*m+.4505937099*s,
            b:.0259040371*l+.7827717662*m-.808675766*s};
  }
  function distance(u,v){
    const l=u.l-v.l,a=u.a-v.a,b=u.b-v.b;
    return l*l+1.6*(a*a+b*b);
  }
  function nearest(point,centers){
    let best=Infinity,at=-1;
    for(let i=0;i<centers.length;i++){
      const d=distance(point,centers[i]);
      if(d<best){best=d;at=i}
    }
    return at;
  }
  function sample(imageData,count=0,mode='balanced'){
    if(!imageData)return [];
    const {width:w,height:h,data:p}=imageData,N=w*h;
    if(!N||!p||p.length<4*N)return [];
    const dominant=mode==='dominant',vivid=mode==='vivid';
    const requested=Math.max(0,Math.min(12,Math.round(+count)||0));
    const cap=requested||7;
    // A 5-bit RGB histogram bounds the cost of perceptual clustering.
    // Store linear-light means and use alpha as visible area, never as black.
    const hist=new Array(32768),bins=[],pixelBin=new Uint16Array(N);
    let total=0;
    for(let i=0,j=0;i<N;i++,j+=4){
      const alpha=p[j+3];if(!alpha)continue;
      const r=p[j],g=p[j+1],b=p[j+2];
      const code=((r>>3)<<10)|((g>>3)<<5)|(b>>3);
      pixelBin[i]=code;
      let v=hist[code];
      if(!v){v=hist[code]={r:0,g:0,z:0,n:0,l:0,a:0,b:0,weight:0,label:-1};bins.push(v)}
      v.r+=linear[r]*alpha;v.g+=linear[g]*alpha;v.z+=linear[b]*alpha;
      total+=alpha;v.n+=alpha;
    }
    if(!total)return [];
    // Aggregate nearby shades into candidate modes before choosing seeds.
    const pool=new Map();
    for(const x of bins){
      const v=lab(x.r/x.n,x.g/x.n,x.z/x.n);
      x.l=v.l;x.a=v.a;x.b=v.b;
      const c=Math.hypot(v.a,v.b);
      x.weight=dominant?x.n:vivid?x.n**.75*(.3+c*5.5)**2.3:x.n**.91*(1+2*c);
      const key=(Math.round(x.l*20)<<12)+((Math.round(x.a*26)+16)<<6)+Math.round(x.b*26)+16;
      let group=pool.get(key);
      if(!group){group={l:0,a:0,b:0,n:0,weight:0,label:-1};pool.set(key,group)}
      group.l+=x.l*x.n;group.a+=x.a*x.n;group.b+=x.b*x.n;group.n+=x.n;group.weight+=x.weight;
    }
    const candidates=[...pool.values()];
    for(const v of candidates){
      v.l/=v.n;v.a/=v.n;v.b/=v.n;
      const c=Math.min(.31,Math.hypot(v.a,v.b)),f=v.n/total;
      v.salience=dominant?f:vivid?f**.36*(.28+5*c)**2.45:f**.56*(1+2.4*c);
    }
    const centers=[];
    while(centers.length<cap){
      let best=null,score=-1,error=0,bestD=0;
      for(const v of candidates){
        const d=centers.length?distance(v,centers[nearest(v,centers)]):1;
        error+=d*(v.n/total);
        if(d<(requested ? .00028 : .0009))continue;
        const priority=v.salience*Math.min(d,dominant ? .012 : vivid ? .083 : .16)**(dominant ? .85 : .68);
        if(priority>score){score=priority;best=v;bestD=d}
      }
      // Recover distinct small swatches that share a coarse cell.
      if(!best&&requested){
        for(const v of bins){
          const d=distance(v,centers[nearest(v,centers)]);
          const priority=v.n*d;
          if(d>.0005&&priority>score){score=priority;best=v}
        }
      }
      if(!best)break;
      if(!requested&&centers.length>=3&&(error<.0017||bestD<.0064||best.n/total<.00045))break;
      centers.push({l:best.l,a:best.a,b:best.b});
    }
    // Refine in OKLab. Keep vivid selections anchored to actual accents.
    const starts=centers.map(v=>({...v}));
    const prior=bins.reduce((s,x)=>s+x.weight,0)/centers.length*(vivid ? .16 : dominant ? 0 : .012);
    const training=bins.length>1800?candidates:bins;
    for(let round=0;round<8;round++){
      const sums=starts.map(v=>({l:v.l*prior,a:v.a*prior,b:v.b*prior,n:prior}));
      let changed=false;
      for(const v of training){
        const index=nearest(v,centers),s=sums[index],n=v.weight;
        changed=changed||v.label!==index;v.label=index;
        s.l+=v.l*n;s.a+=v.a*n;s.b+=v.b*n;s.n+=n;
      }
      if(!changed)break;
      for(let j=0;j<sums.length;j++){
        const v=sums[j];if(!v.n)continue;
        centers[j].l=v.l/v.n;centers[j].a=v.a/v.n;centers[j].b=v.b/v.n;
      }
    }
    for(const v of bins)v.label=nearest(v,centers);
    // Select a real source pixel per cluster. Favor contiguous interiors
    // rather than edge pixels, even if the region centroid falls outside it.
    const regions=centers.map(()=>({mass:0,x:0,y:0,pixel:-1,cost:Infinity}));
    const labels=new Uint8Array(N),interior=new Uint16Array(N);
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){
      const alpha=p[4*i+3];if(!alpha)continue;
      const tag=hist[pixelBin[i]].label,r=regions[tag];
      labels[i]=tag+1;
      r.mass+=alpha;r.x+=alpha*x;r.y+=alpha*y;
      if(x&&y&&labels[i-1]===tag+1&&labels[i-w]===tag+1)
        interior[i]=Math.min(interior[i-1],interior[i-w])+1;
    }
    for(const r of regions)if(r.mass){r.x/=r.mass;r.y/=r.mass}
    const target=Math.max(2,Math.min(w,h)*.065);
    for(let y=h-1,i=N-1;y>=0;y--)for(let x=w-1;x>=0;x--,i--){
      const tag=labels[i];if(!tag)continue;
      if(x===w-1||y===h-1||labels[i+1]!==tag||labels[i+w]!==tag)interior[i]=0;
      else interior[i]=Math.min(interior[i],interior[i+1]+1,interior[i+w]+1);
      const r=regions[tag-1],j=4*i,dx=(x-r.x)/w,dy=(y-r.y)/h;
      const penalty=.0009*(dx*dx+dy*dy)+.0013*Math.max(0,1-interior[i]/target)**2+.003*(1-p[j+3]/255);
      if(penalty>=r.cost)continue;
      const pixel=lab(linear[p[j]],linear[p[j+1]],linear[p[j+2]]);
      const cost=distance(pixel,centers[tag-1])+penalty;
      if(cost<r.cost){r.cost=cost;r.pixel=i}
    }
    const used=[];
    return regions.filter(r=>r.pixel>=0).map(r=>{
      const j=r.pixel*4,hex='#'+(0x1000000+p[j]*65536+p[j+1]*256+p[j+2]).toString(16).slice(1).toUpperCase();
      const point=lab(linear[p[j]],linear[p[j+1]],linear[p[j+2]]);
      const rank=dominant?-r.mass:vivid?-Math.hypot(point.a,point.b):point.l;
      return {rank,hex,x:(r.pixel%w+.5)/w,y:(Math.floor(r.pixel/w)+.5)/h,share:r.mass/total}
    }).sort((a,b)=>a.rank-b.rank).map(({rank,...v})=>{
      v.name=InkNames.name(v.hex,used);used.push(v.name);return v
    });
  }
  return {sample}
})();
