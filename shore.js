// Repaint the coastline in the five current swatches.
window.drawShore = function ([dark, mid, light, warm, accent], uid) {
  const id = 'shore' + String(uid).replace(/[^a-zA-Z0-9_-]/g, '_') + '-';
  const paint = key => 'url(#' + id + key + ')';
  const ramp = (key, colors, radial = false) => {
    const tag = radial ? 'radialGradient' : 'linearGradient';
    return '<' + tag + ' id="' + id + key + '"' + (radial ? '' : ' x2="0" y2="1"') + '>' +
      colors.map(([p,c,a = 1]) => '<stop offset="'+p+'%" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('') + '</' + tag + '>';
  };
  let seed = 367;
  const rand = () => ((seed = (Math.imul(1664525,seed)+1013904223) >>> 0) / 4294967296);
  const q = n => Math.round(n * 10) / 10;
  const ink = (c,d,a=1) => '<path fill="'+c+'" opacity="'+a+'" d="'+d+'"/>';
  // Thin broken strokes of reflected light broaden toward the viewer.
  function ripples(n, focus, size) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const v = Math.pow(rand(), 1.23);
      const y = 109 + 98*v;
      const x = focus ? 220 + (rand()+rand()-1)*(14 + 55*v)*focus : 360*rand();
      const w = (1.5+rand()*14)*(0.62+v)*size;
      const h = (0.32+v*0.94)*(.34+.92*rand());
      d+='M'+q(x-w/2)+' '+q(y)+'l'+q(w*.62)+' '+q(-h*.5)+' '+q(w*.38)+' '+q(h*.36)+' '+q(-w*.65)+' '+q(h*.64)+'Z';
    }
    return d;
  }
  // A ragged outline makes each umbrella-shaped tuft a little different.
  function needles(x,y,rx,ry) {
    let d = 'M'+(x-rx)+' '+y;
    const count = Math.ceil(rx*1.45);
    for (let i=1; i<=count; i++) {
      const t = i/count;
      const px = x-rx + rx*2*t;
      const py = y - Math.sin(Math.PI*t)**.58 * ry * (.56+.5*rand());
      d+='L'+q(px-.75)+' '+q(py-rand()*1.3)+' '+q(px)+' '+q(py+.65);
    }
    return d+'Q'+q(x+rx*.28)+' '+q(y+.8)+' '+q(x)+' '+q(y+.9)+' '+q(x-rx*.25)+' '+q(y+.1)+' '+q(x-rx)+' '+y+'Z';
  }
  function pine(x,y,scale) {
    const leaves = [[-2,4,11,5],[9,2,12,6],[20,5,10,4],[29,7,9,5],[0,16,14,6],[13,15,9,5],[24,19,10,6],[37,18,12,5],[47,21,10,6],[50,25,12,4],[-13,27,12,6],[-23,30,10,5],[-8,31,16,6],[8,33,14,5],[19,32,9,4],[30,35,10,5],[38,37,11,5],[-4,42,12,5],[-18,45,10,4],[18,48,12,6],[32,47,9,4],[42,49,11,5],[51,52,10,4]];
    return '<g fill="'+dark+'" transform="translate('+x+' '+y+') scale('+scale+')">'+
      '<path d="M-42 97 Q-25 82 -18 69 L-8 60 -3 48 -5 41 1 30 0 22 6 15 10 4 9 0 13 4 9 16 3 23 5 31 0 41 1 48 -4 62 -13 72 Q-19 84 -31 99Z M7 17 Q21 20 27 7L30 5 25 14 Q20 20 4 20Z M2 30 L13 24 28 25 38 16 34 24 51 21 52 23 30 27 14 26 4 33Z M-2 40L-15 35 -21 29 -11 34 -7 26 -8 34 1 38Z M-1 48L17 38 19 31 21 37 34 34 18 41 0 51Z M-7 59L8 58 17 47 17 51 30 53 47 48 38 54 51 53 41 56 17 54 10 61 -5 63Z M-7 64L-21 51 -24 41 -17 50 -11 40 -15 51 -4 59Z M3 27L-6 21 -8 14 -5 19 5 24Z"/>'+
      '<path d="'+leaves.map(a=>needles(...a)).join('')+'"/></g>';
  }
  let grass='';
  for (let i=0;i<88;i++) {
    const x=rand()*143, y=137+x*.46+Math.cos(x/8)*3, dx=rand()*15-5, h=rand()*17+4;
    grass+='M'+q(x)+' '+q(y)+'q2 -8 '+q(dx)+' '+q(-h)+'q'+q(3-dx)+' 7 '+q(2-dx)+' '+q(h)+'Z';
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 360 206" preserveAspectRatio="xMidYMid slice" style="display:block;isolation:isolate" aria-hidden="true">
    <defs>
      ${ramp('sky',[[0,mid],[28,light],[72,accent],[100,warm]])}
      ${ramp('halo',[[0,warm,.94],[41,warm,.47],[100,warm,0]],true)}
      ${ramp('brume',[[0,light],[100,mid]])}
      ${ramp('rock',[[0,mid],[100,dark]])}
      ${ramp('sea',[[0,warm],[14,accent],[39,mid],[100,dark]])}
      ${ramp('glow',[[0,warm,.9],[56,accent,.43],[100,accent,0]],true)}
      <clipPath id="${id}horizon"><rect x="0" y="109" width="360" height="97"/></clipPath>
      <filter id="${id}grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch" seed="13"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
    </defs>
    <path fill="${paint('sky')}" d="M0 0h360v110H0z"/>
    <ellipse cx="220" cy="82" rx="109" ry="86" fill="${paint('halo')}"/>
    <g fill="${warm}" opacity=".44">
      <path d="M0 17Q43 19 81 26L58 25 108 31 0 24Z M0 34 Q55 30 153 45Q71 39 74 41L0 39Z M50 45L120 48 85 48Z M205 33Q236 26 348 21L300 26 360 25V32L297 32 320 29Z M288 15L348 9 330 13Z M300 47L360 40V46Z M238 51L297 45 282 48Z"/>
      <path d="M64 65L164 74 103 72Z M270 59L338 51 319 59Z M117 81L183 84 143 84Z M149 91L233 93 173 94Z"/>
    </g>
    <circle cx="220" cy="79" r="24.4" fill="${warm}"/>
    <circle cx="220" cy="79" r="24.4" fill="white" opacity=".71"/>
    <path d="M184 86L216 87 157 87Z M200 95L268 93 224 96Z" fill="${warm}" opacity=".64"/>
    <path d="M0 42L46 61 55 59 69 63 76 61 103 74 114 75 138 87 144 86 163 95 170 94 198 106 219 109H0Z M219 109L241 103 246 99 258 96 278 86 288 86 312 70 321 72 345 55 360 49V109Z" fill="${mid}" opacity=".37"/>
    <path d="M0 53L45 64 61 70 68 68 93 81 106 81 132 96 149 95 165 100 173 100 195 109H0Z M239 109L257 103 266 99 282 98 298 88 307 87 334 69 344 68 360 60V109Z" opacity=".77" fill="${paint('brume')}"/>
    <path d="M0 109h360v97H0z" fill="${paint('sea')}"/>
    <ellipse clip-path="${paint('horizon')}" cx="222" cy="119" rx="85" ry="100" fill="${paint('glow')}"/>
    <path fill="${light}" opacity=".31" d="M0 109H192L151 114 180 117 121 121 132 127 171 141 84 136 0 149ZM360 109H242L259 111 245 115 297 122 267 126 301 134 262 146 360 143Z"/>
    ${ink(light,ripples(107,0,1.25),.43)}
    ${ink(dark,ripples(70,0,1.6),.37)}
    ${ink(warm,ripples(71,1.7,1),.8)}
    ${ink('white',ripples(67,1,.82),.89)}
    <path fill="${mid}" d="M0 46L12 48 41 66 64 74 69 80 81 83 94 90 105 91 118 100 136 102 153 108 166 110 173 114H0Z M360 68L340 74 326 85 314 88 301 98 276 104 274 107 257 111 253 115H360Z"/>
    <path fill="${paint('rock')}" opacity=".87" d="M360 87L343 89 334 98 320 99 311 109 296 111 288 117 274 120 270 123 360 124Z M0 73L53 89 64 89 74 95 94 103 112 106 126 117 141 120 144 124H0Z"/>
    <path fill="${dark}" opacity=".63" d="M0 94L42 96 49 97 81 109 90 118 112 128 115 137 0 140Z M125 138L128 135 134 136 140 139Z M300 134L308 129 317 130 320 134Z M320 135L325 127 336 122 345 121 354 110 360 108V135Z"/>
    <path fill="${dark}" opacity=".72" d="M131 53q5 -1 9 3 1 -5 8 -7 -6 3 -7 10 -3 -4 -10 -6 M150 43q3 -1 6 1 2 -3 6 -4 -4 2 -6 6 -3 -3 -6 -3 M161 62q3 -2 6 0 3 -4 7 -4 -5 2 -7 6 -3 -2 -6 -2"/>
    <g transform="translate(173 143)">
      <path fill="${dark}" d="M-11 -2H9L6 1H-6Z M0 -23V0H-1Z"/>
      <path fill="${warm}" d="M-1 -21V-3H-10Z M0 -18Q1 -10 7 -4H0Z"/>
      <path fill="${mid}" d="M-9 2H11L1 3 7 4H-6L1 3Z"/>
    </g>
    ${pine(39,52,.96)}
    ${pine(3,30,.74)}
    ${pine(77,118,.44)}
    <path fill="${dark}" d="M0 111L17 129 39 143 54 149 65 157 78 159 88 171 115 180 124 189 143 193 170 206H0Z"/>
    ${ink(dark,grass)}
    <path d="M0 0H360V206H0Z" filter="${paint('grain')}" style="mix-blend-mode:soft-light" opacity=".39"/>
  </svg>`;
};
