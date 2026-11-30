"use strict";
{
const AU=149597871, DEG=Math.PI/180, J2000=Date.UTC(2000,0,1,12);
// name, color, diameter km, a AU, e, density, temp C, rot h, tilt, period d, moons, mass 1e24kg, gravity, L0, varpi, blurb, kind
const P=[
 {n:'Sun',c:'#ffb43a',d:1392700,dens:1.41,temp:5500,rot:609.1,tilt:7.25,moons:'8 planets',mass:1989100,g:274,blurb:'A G-type star holding 99.86% of the Solar System’s mass. Its equator turns every 25 days, its poles every 35.',kind:'sun'},
 {n:'Mercury',v:47.4,c:'#a9a29a',d:4879,a:.387098,e:.205630,dens:5.43,temp:167,rot:1407.6,tilt:.03,per:87.969,moons:0,mass:.330,g:3.7,L0:252.2503,w:77.4578,blurb:'Smallest planet and fastest orbiter. With almost no air it swings from 430 °C by day to −180 °C at night.',kind:'rock',spots:['#6f6a64','#8b857e']},
 {n:'Venus',v:35.0,c:'#e6c27a',d:12104,a:.723332,e:.006772,dens:5.24,temp:464,rot:-5832.5,tilt:177.4,per:224.701,moons:0,mass:4.87,g:8.9,L0:181.9791,w:131.6025,blurb:'Hottest planet: a runaway greenhouse under crushing CO₂ clouds. It spins backwards, and its day outlasts its year.',kind:'gas',bands:['#e9cf95','#d9b46a','#efd9a8']},
 {n:'Earth',v:29.8,c:'#4f8fe8',d:12756,a:1.000003,e:.016709,dens:5.51,temp:15,rot:23.93,tilt:23.44,per:365.256,moons:1,mass:5.97,g:9.8,L0:100.4645,w:102.9377,blurb:'The densest planet and the only known one with liquid surface water and life.',kind:'rock',spots:['#3f9a52','#5aa85a','#c9b07a'],ice:1},
 {n:'Mars',v:24.1,c:'#d1603d',d:6792,a:1.523710,e:.093394,dens:3.93,temp:-65,rot:24.62,tilt:25.19,per:686.98,moons:2,mass:.642,g:3.7,L0:355.4533,w:336.0406,blurb:'A cold desert with a day almost exactly as long as Earth’s and seasons from a similar tilt.',kind:'rock',spots:['#8e3a22','#a8482c'],ice:1},
 {n:'Jupiter',v:13.1,c:'#d8a878',d:142984,a:5.202887,e:.048386,dens:1.33,temp:-110,rot:9.93,tilt:3.13,per:4332.59,moons:97,mass:1898,g:23.1,L0:34.3964,w:14.7285,blurb:'More than twice the mass of all other planets combined, and the fastest spinner: a day lasts under 10 hours.',kind:'gas',bands:['#e8d2b0','#b9825a','#f0e0c4','#a8704c','#e2c49c'],spot:'#c4553a'},
 {n:'Saturn',v:9.7,c:'#e3c98c',d:120536,a:9.536676,e:.053862,dens:.69,temp:-140,rot:10.66,tilt:26.73,per:10759.22,moons:274,mass:568,g:9.0,L0:49.9548,w:92.5988,blurb:'Less dense than water. Its rings span about 280,000 km yet are mostly only tens of metres thick.',kind:'gas',bands:['#ecd8a4','#cfb276','#f2e4bc','#bfa168'],rings:1},
 {n:'Uranus',v:6.8,c:'#8fd8de',d:51118,a:19.189165,e:.047257,dens:1.27,temp:-195,rot:-17.24,tilt:97.77,per:30688.5,moons:29,mass:86.8,g:8.7,L0:313.2381,w:170.9542,blurb:'An ice giant knocked on its side: each pole gets 42 years of sunlight followed by 42 years of darkness.',kind:'gas',bands:['#9fe0e4','#88cfd6','#a8e6ea']},
 {n:'Neptune',v:5.4,c:'#4a6ff0',d:49528,a:30.069923,e:.008590,dens:1.64,temp:-200,rot:16.11,tilt:28.32,per:60182,moons:16,mass:102,g:11.0,L0:304.8800,w:44.9648,blurb:'The windiest world, with gusts over 2,000 km/h. One orbit takes 165 years; it has completed one since its discovery in 1846.',kind:'gas',bands:['#4f78f2','#3d5fd8','#6a8ef5'],spot:'#22348f'},
 {n:'Ceres',grp:'Dwarf planet',v:17.9,c:'#9a958f',d:939,a:2.7675,e:.0785,dens:2.16,temp:-105,rot:9.07,tilt:4,per:1680.0,T:Date.UTC(2022,11,7),moons:0,mass:.000939,g:.28,w:153.69,blurb:'The largest object in the asteroid belt and the only dwarf planet in the inner Solar System. It alone holds about a third of the belt\u2019s mass.',kind:'rock',spots:['#7a756f','#b5b0a8']},
 {n:'Pluto',grp:'Dwarf planet',v:4.7,c:'#c9a98a',d:2377,a:39.482,e:.2488,dens:1.85,temp:-225,rot:-153.3,tilt:122.5,per:90560,T:Date.UTC(1989,8,5),moons:5,mass:.0130,g:.62,w:224.07,blurb:'Its orbit is tilted 17\u00b0 and so stretched that Pluto was closer to the Sun than Neptune from 1979 to 1999. A 3:2 rhythm with Neptune keeps the two from ever meeting.',kind:'rock',spots:['#8a6a50','#efe3d0']},
 {n:'Eris',grp:'Dwarf planet',v:3.4,c:'#e2e2e2',d:2326,a:67.86,e:.4361,dens:2.43,temp:-231,rot:378.9,tilt:null,per:204199,T:Date.UTC(2257,0,1),moons:1,mass:.0166,g:.82,w:187.59,blurb:'Nearly Pluto\u2019s size but heavier, on an orbit tilted 44\u00b0. It is close to its farthest point, about 96 AU out, and takes 559 years to go round.',kind:'rock',spots:['#c4c4c4','#f4f4f4']},
 {n:'Haumea',grp:'Dwarf planet',v:4.5,c:'#d8d4ce',d:1632,a:43.12,e:.195,dens:2.02,temp:-241,rot:3.92,tilt:null,per:103400,T:Date.UTC(2133,0,1),moons:2,mass:.00401,g:.40,w:2.7,blurb:'Spins once every 3.9 hours, so fast it has stretched into an egg shape about 2,100 km long and 1,100 km thick. It has two moons and a thin ring.',kind:'rock',spots:['#bdb8b0','#f2efe9']},
 {n:'Makemake',grp:'Dwarf planet',v:4.4,c:'#c49a7a',d:1430,a:45.43,e:.161,dens:1.9,temp:-239,rot:22.83,tilt:null,per:111845,T:Date.UTC(2186,0,1),moons:1,mass:.0031,g:.57,w:14.4,blurb:'A reddish world coated in frozen methane, one of the brightest objects in the Kuiper belt. It is near its farthest point, about 53 AU from the Sun.',kind:'rock',spots:['#a77a5c','#e0c0a6']},
 {n:'Halley\u2019s Comet',grp:'Comet',vTxt:'0.9\u201354.5',c:'#8f8a80',d:11,a:17.834,e:.96714,dens:.6,temp:null,tempTxt:'\u2212240 to +80',rot:52.8,tilt:null,per:27509,T:Date.UTC(1986,1,9),moons:0,mass:2.2e-10,g:.0005,w:169.75,blurb:'A 15 km icy nucleus on an orbit tilted 162\u00b0, so it travels round the Sun backwards. It last passed the Sun in February 1986 and returns in July 2061.',kind:'comet',spots:['#5c5850','#a8a296']}
];
// major moons: parent index, ma = distance from planet (km), mp = orbital period (days, negative = retrograde), inc = tilt of orbit from parent's equator
const M=[
 ['Moon',3,384400,27.322,3475,3.34,-20,'#bdbdbd','Earth\u2019s companion, a quarter of its width, probably formed in a giant impact. Tidally locked, so we always see the same face.'],
 ['Phobos',4,9376,.319,22.5,1.86,-40,'#8a7d72','Circles Mars three times a day and is slowly spiralling in; in about 50 million years it will break apart or crash.'],
 ['Deimos',4,23463,1.263,12.4,1.47,-40,'#a39587','Mars\u2019s smaller, outer moon, possibly a captured asteroid or debris from an ancient impact.'],
 ['Io',5,421700,1.769,3643,3.53,-130,'#e8d36a','The most volcanic body known, kneaded by Jupiter\u2019s tides into hundreds of active volcanoes.'],
 ['Europa',5,671034,3.551,3122,3.01,-160,'#d9cbb0','An ice shell over a global salt-water ocean that holds more water than all of Earth\u2019s.'],
 ['Ganymede',5,1070412,7.155,5268,1.94,-163,'#a89f92','The largest moon in the Solar System, wider than Mercury and the only moon with its own magnetic field.'],
 ['Callisto',5,1882709,16.689,4821,1.83,-139,'#6f6559','The most heavily cratered surface known, almost unchanged for four billion years.'],
 ['Enceladus',6,237948,1.370,504,1.61,-198,'#f4f4f4','Small but active: geysers at its south pole spray ocean water into Saturn\u2019s E ring.'],
 ['Rhea',6,527108,4.518,1527,1.24,-174,'#cfcac2','Saturn\u2019s second-largest moon, a frozen ball made mostly of water ice.'],
 ['Titan',6,1221870,15.945,5150,1.88,-179,'#d6a64f','Wider than Mercury, with an atmosphere thicker than Earth\u2019s and lakes of liquid methane.'],
 ['Iapetus',6,3560820,79.32,1469,1.09,-160,'#8d8478','Two-toned: one side is dark as coal, the other bright as snow. Its orbit tilts 15\u00b0 from Saturn\u2019s equator.',15.5],
 ['Miranda',7,129390,1.413,472,1.20,-213,'#b9b4ae','A patchwork surface with cliffs up to 20 km high.'],
 ['Titania',7,435910,8.706,1578,1.71,-203,'#c3b9b0','Uranus\u2019s largest moon, split by canyons hundreds of kilometres long.'],
 ['Oberon',7,583520,13.463,1523,1.63,-198,'#a2968c','The outermost large moon of Uranus, old and heavily cratered.'],
 ['Triton',8,354759,-5.877,2707,2.06,-235,'#c8bfb8','Orbits backwards, so it was probably captured from the Kuiper belt. Nitrogen geysers erupt through its frozen surface.',23],
 ['Charon',10,19591,6.387,1212,1.70,-220,'#a59d97','Half as wide as Pluto. The pair circle a point in space between them, each always showing the other the same face.']
].map(([n,par,ma,mp,d,dens,temp,c,blurb,inc])=>({n,par,ma,mp,d,dens,temp,c,blurb,inc:inc||0,kind:'moon',rot:mp*24,moon:1,spots:['rgba(0,0,0,.25)','rgba(255,255,255,.2)']}));
const $=id=>document.getElementById(id);
const gray=h=>{const n=parseInt(h.slice(1),16),y=Math.round(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255));return `rgb(${y},${y},${y})`;};
const fmt=(x,d=0)=>x.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});

// ---- state
let t0=(Date.now()-J2000)/864e5, t=t0, playing=true, dir=1, speedIdx=68;
let trueDist=false, trueSize=false, follow=false, sel=3, zoom=1, panX=0, panY=0, yaw=-.5, pitch=1.05, incX=1;
const speedOf=i=>Math.pow(10,i/100*8.64)/86400; // real time (1 s/s) .. ~14 years/s

// 3D: inclination i and ascending node O (deg, J2000 ecliptic); pole = IAU north pole RA/Dec (deg, equatorial)
const EL={Sun:[0,0,286.13,63.87],Mercury:[7.005,48.331,281.01,61.41],Venus:[3.395,76.680,272.76,67.16],Earth:[0.00005,-11.26,0,90],Mars:[1.850,49.558,317.68,52.89],Jupiter:[1.304,100.464,268.06,64.50],Saturn:[2.486,113.666,40.59,83.54],Uranus:[0.773,74.006,257.31,-15.18],Neptune:[1.770,131.784,299.36,43.46],Ceres:[10.59,80.27,291.42,66.76],Pluto:[17.16,110.30,132.99,-6.16],Eris:[44.04,35.95,null,null],Haumea:[28.21,121.80,null,null],Makemake:[28.98,79.62,null,null],'Halley\u2019s Comet':[162.26,58.42,null,null]};
const EPS=23.4393*DEG;
P.forEach((p,k)=>{p.pl=k>0&&k<9;const [i,O,ra,de]=EL[p.n];p.i=i;p.O=O;if(ra===null){p.pole=null;return;}
  const xe=Math.cos(de*DEG)*Math.cos(ra*DEG),ye=Math.cos(de*DEG)*Math.sin(ra*DEG),ze=Math.sin(de*DEG);
  p.pole=[xe,ye*Math.cos(EPS)+ze*Math.sin(EPS),-ye*Math.sin(EPS)+ze*Math.cos(EPS)];});
const ALL=P.concat(M);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return a.map(c=>c/l);};
function basis(n){const u=unit(cross(n,Math.abs(n[2])<.9?[0,0,1]:[1,0,0]));return [u,cross(n,u)];}
M.forEach((m,k)=>{const par=P[m.par];let n=m.n==='Moon'?[0,Math.sin(5.14*DEG),Math.cos(5.14*DEG)]:par.pole;
  if(m.inc){const [u]=basis(n);n=unit(n.map((c,j)=>c*Math.cos(m.inc*DEG)+u[j]*Math.sin(m.inc*DEG)));}
  [m.u,m.v]=basis(n);m.ph=k*2.39;m.R=par.d/2;});
function orbitXYZ(p,E){
  const xo=p.a*(Math.cos(E)-p.e), yo=p.a*Math.sqrt(1-p.e*p.e)*Math.sin(E);
  const O=p.O*DEG, w=(p.w-p.O)*DEG, i=p.i*(p.pl?incX:1)*DEG, cO=Math.cos(O),sO=Math.sin(O),cw=Math.cos(w),sw=Math.sin(w),ci=Math.cos(i),si=Math.sin(i);
  return [(cO*cw-sO*sw*ci)*xo+(-cO*sw-sO*cw*ci)*yo,(sO*cw+cO*sw*ci)*xo+(-sO*sw+cO*cw*ci)*yo,sw*si*xo+cw*si*yo];
}
function pos(p,tt){
  if(!p.a) return {x:0,y:0,z:0,r:0,v:0};
  const M=(p.T!==undefined?(360*(tt-(p.T-J2000)/864e5)/p.per)%360:((p.L0+360/p.per*tt-p.w)%360))*DEG; let E=p.e>.8?Math.PI:M;
  for(let k=0;k<30;k++){const dE=(E-p.e*Math.sin(E)-M)/(1-p.e*Math.cos(E));E-=dE;if(Math.abs(dE)<1e-10)break;}
  const [x,y,z]=orbitXYZ(p,E), r=Math.hypot(x,y,z);
  return {x,y,z,r,v:29.7847*Math.sqrt(2/r-1/p.a)};
}
const radial=r=>trueDist?r:Math.log1p(r*4);

// ---- canvases
function setup(cv){const dpr=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);return {g,W,H};}
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const stars=Array.from({length:420},()=>({x:rnd(),y:rnd(),s:rnd()**3*1.6+.3,a:.25+rnd()*.6}));

// asteroid belt: 2,400 sample orbits with real-looking spread (Kirkwood gaps, e up to ~0.3, inclinations up to ~30 deg)
const GAPS=[[2.50,.035],[2.825,.02],[2.955,.015],[3.27,.04]];
const ray=sd=>sd*Math.sqrt(-2*Math.log(rnd()+1e-9)), gau=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(2*Math.PI*rnd());
function body(a,e,incDeg){const inc=incDeg*DEG,O=rnd()*2*Math.PI,w=rnd()*2*Math.PI,cO=Math.cos(O),sO=Math.sin(O),cw=Math.cos(w),sw=Math.sin(w),ci=Math.cos(inc),si=Math.sin(inc);
  return {a,e,b:a*Math.sqrt(1-e*e),n:2*Math.PI/(365.256*a**1.5),M0:rnd()*2*Math.PI,m:[cO*cw-sO*sw*ci,-cO*sw-sO*cw*ci,sO*cw+cO*sw*ci,-sO*sw+cO*cw*ci,sw*si,cw*si],s:.8+rnd()*.9};}
const BELT=[];seed=4242;
while(BELT.length<2400){const a=2.1+1.2*Math.pow(rnd(),1.15);if(GAPS.some(([c,w])=>Math.abs(a-c)<w)&&rnd()<.9)continue;
  BELT.push(body(a,Math.min(.3,Math.abs(gau())*.09),Math.min(30,ray(7))));}
// Kuiper belt: 2,000 samples. Plutinos locked at 39.4 AU (3:2 with Neptune), the classical belt 42-48 AU
// (a thin "cold" disc plus a puffed-up "hot" group), twotinos at 47.7 AU (2:1), and a sparse scattered disc out to ~100 AU.
const KUIPER=[];seed=777;
for(let k=0;k<2000;k++){const u=rnd();let b;
  if(u<.2)b=body(39.2+rnd()*.5,.05+rnd()*.25,Math.min(35,ray(10)));
  else if(u<.47)b=body(42.5+rnd()*4.5,Math.abs(gau())*.04,Math.min(8,ray(2)));
  else if(u<.75)b=body(40.5+rnd()*7,Math.min(.25,Math.abs(gau())*.1),Math.min(35,ray(13)));
  else if(u<.83)b=body(47.5+rnd()*.5,.1+rnd()*.25,Math.min(30,ray(9)));
  else b=body(50+Math.pow(rnd(),2)*60,.25+rnd()*.35,Math.min(45,ray(15)));
  KUIPER.push(b);}
// Oort cloud: 3,000 samples. Inner (Hills) cloud 2,000-20,000 AU, still loosely flattened toward the planets' plane;
// outer cloud 20,000-100,000 AU, a sphere with orbits tilted every which way. Numbers thin out with distance.
const OORT=[];seed=31337;
for(let k=0;k<3000;k++){const inner=rnd()<.35,a=inner?2000*Math.pow(10,rnd()):20000*Math.pow(5,Math.pow(rnd(),1.3));
  OORT.push(body(a,rnd()*.6,inner?Math.min(90,ray(25)):Math.acos(1-2*rnd())/DEG));}
let showBelt=true, showMoons=true, showKuiper=true, showOort=true;
function drawPop(g,W,H,pop,col){
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),S=baseScale(W,H)*zoom,ox=W/2+panX,oy=H/2+panY;
  g.fillStyle=col;
  for(const b of pop){const M=b.M0+b.n*t;let E=M+b.e*Math.sin(M);for(let k=0;k<5;k++)E-=(E-b.e*Math.sin(E)-M)/(1-b.e*Math.cos(E));
    const xo=b.a*(Math.cos(E)-b.e),yo=b.b*Math.sin(E),m=b.m,x=m[0]*xo+m[1]*yo,y=m[2]*xo+m[3]*yo,z=m[4]*xo+m[5]*yo;
    const r=Math.hypot(x,y,z),k=radial(r)/r*S,X=(x*cy-y*sy)*k,y1=(x*sy+y*cy)*k;
    g.fillRect(ox+X,oy-(y1*cp+z*k*sp),b.s,b.s);}
}
function drawBelt(g,W,H){
  if(trueSize)return;
  if(showOort)drawPop(g,W,H,OORT,'rgba(190,200,225,.45)');
  if(showKuiper)drawPop(g,W,H,KUIPER,'rgba(170,185,210,.5)');
  if(!showBelt)return;
  drawPop(g,W,H,BELT,'rgba(205,205,205,.55)');
}
function moonOffset(m,rp){const par=P[m.par],ratio=m.ma/m.R,dist=trueSize?rp*ratio:rp*(1+.8*Math.sqrt(ratio)),th=2*Math.PI*t/m.mp+m.ph;
  const c=Math.cos(th),s=Math.sin(th),[a,b,d]=rot(m.u[0]*c+m.v[0]*s,m.u[1]*c+m.v[1]*s,m.u[2]*c+m.v[2]*s);return [a*dist,-b*dist,d*dist,dist];}
const cv=$('cv'); let screen=[];
function baseScale(W,H){return Math.min(W,H)/2*.86/radial(trueDist?42:50);}
function rot(x,y,z){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const x1=x*cy-y*sy,y1=x*sy+y*cy;return [x1,y1*cp+z*sp,-y1*sp+z*cp];}
function proj(x,y,z,W,H,nopan){const r=Math.hypot(x,y,z),k=r?radial(r)/r*baseScale(W,H)*zoom:0,[a,b,d]=rot(x*k,y*k,z*k);
  return [W/2+(nopan?0:panX)+a,H/2+(nopan?0:panY)-b,d];}
function toScreen(x,y,W,H){return proj(x,y,0,W,H);}
function drawRadius(p,W,H){
  if(trueSize){ const s=baseScale(W,H)*zoom; const km=p.d/2/AU; return Math.max(p.kind==='sun'?1.5:1,(trueDist?km:km/Math.sqrt(p.a||1)*.5)*s); }
  const sc=Math.max(.6,Math.min(1,Math.min(W,H)/620));
  return (p.kind==='sun'?16:2.6+Math.sqrt(p.d/12756)*4.6)*sc;
}
function shade(g,x,y,r,col,lx,ly){
  const gr=g.createRadialGradient(x+lx*r*.45,y+ly*r*.45,r*.1,x,y,r*1.05);
  gr.addColorStop(0,'#fff');gr.addColorStop(.18,col);gr.addColorStop(.75,col);gr.addColorStop(1,'#05070d');
  g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();
}
function ringPts(p,X,Y,r){const n=p.pole,ref=Math.abs(n[2])<.9?[0,0,1]:[1,0,0];
  let u=[n[1]*ref[2]-n[2]*ref[1],n[2]*ref[0]-n[0]*ref[2],n[0]*ref[1]-n[1]*ref[0]];const ul=Math.hypot(...u);u=u.map(c=>c/ul);
  const v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],out=[];
  for(let j=0;j<=64;j++){const a=j/64*2*Math.PI,c=Math.cos(a),s=Math.sin(a),[sx,sy,d]=rot(u[0]*c+v[0]*s,u[1]*c+v[1]*s,u[2]*c+v[2]*s);out.push([X+sx*r,Y-sy*r,d]);}
  return out;}
function drawRing(g,pts,r,front){g.lineWidth=r*.42;g.lineCap='round';g.strokeStyle='rgba(230,205,150,.75)';
  for(let j=0;j<64;j++){const a=pts[j],b=pts[j+1];if((a[2]+b[2]>0)!==front)continue;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();}g.lineCap='butt';}
function drawMap(){
  const {g,W,H}=setup(cv);
  g.fillStyle='#05070d';g.fillRect(0,0,W,H);
  for(const s of stars){g.globalAlpha=s.a;g.fillStyle='#cfd8ff';g.fillRect(s.x*W,s.y*H,s.s,s.s);} g.globalAlpha=1;
  // ecliptic reference rings (z = 0)
  g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=1;
  for(const R of [1,5,10,20,30]){g.beginPath();for(let j=0;j<=96;j++){const a=j/96*2*Math.PI,[X,Y]=proj(R*Math.cos(a),R*Math.sin(a),0,W,H);j?g.lineTo(X,Y):g.moveTo(X,Y);}g.stroke();}
  // distance scale rings for the far reaches, labelled once they are big enough to read
  g.font='500 12px Inter,sans-serif';
  for(const R of [100,1000,10000,100000]){const [cx0,cy0]=proj(0,0,0,W,H),[px]=proj(R,0,0,W,H),[,qy]=proj(0,R,0,W,H),rr=Math.max(Math.abs(px-cx0),Math.abs(qy-cy0));
    if(rr<40||rr>3*Math.max(W,H))continue;
    g.strokeStyle='rgba(255,255,255,.12)';g.setLineDash([2,5]);g.beginPath();
    for(let j=0;j<=128;j++){const a=j/128*2*Math.PI,[X,Y]=proj(R*Math.cos(a),R*Math.sin(a),0,W,H);j?g.lineTo(X,Y):g.moveTo(X,Y);}g.stroke();g.setLineDash([]);
    const [lx0,ly0]=proj(0,-R,0,W,H);g.fillStyle='rgba(220,220,220,.7)';g.fillText(fmt(R)+' AU',lx0+4,ly0-4);}
  drawBelt(g,W,H);
  // orbits
  // each orbit: solid above Earth's orbital plane, dashed below; dots mark where it crosses the plane (the nodes)
  for(let i=1;i<P.length;i++){const p=P[i],on=i===sel||(ALL[sel].moon&&ALL[sel].par===i),ref=p.n==='Earth',pts=[];
    for(let j=0;j<=240;j++){const [x,y,z]=orbitXYZ(p,j/240*2*Math.PI),[X,Y]=proj(x,y,z,W,H);pts.push([X,Y,z]);}
    g.lineWidth=on?1.8:1.1;
    for(const above of [false,true]){g.beginPath();g.setLineDash(above||ref?[]:[3,4]);
      g.strokeStyle=on?(above||ref?'rgba(255,255,255,.95)':'rgba(255,255,255,.5)'):(above||ref?'rgba(200,200,200,.5)':'rgba(200,200,200,.22)');
      for(let j=0;j<240;j++){const a=pts[j],b=pts[j+1];if(!ref&&((a[2]+b[2])>0)!==above)continue;if(ref&&!above)continue;g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);}
      g.stroke();}
    g.setLineDash([]);
    if(!ref)for(let j=0;j<240;j++){const a=pts[j],b=pts[j+1];if((a[2]>0)!==(b[2]>0)){g.fillStyle=on?'#fff':'rgba(220,220,220,.6)';g.beginPath();g.arc(a[0],a[1],on?3.5:2.2,0,7);g.fill();}}}
  const [sx,sy]=proj(0,0,0,W,H),tiny=Math.abs(proj(30,0,0,W,H)[0]-sx)+Math.abs(proj(0,30,0,W,H)[1]-sy)<50;
  screen=[];
  const bodies=P.map((p,i)=>{const q=pos(p,t),[X,Y,D]=proj(q.x,q.y,q.z,W,H);return {p,i,q,X,Y,D,r:tiny?(i?1.2:2.5):drawRadius(p,W,H)};});
  const selPar=ALL[sel].moon?ALL[sel].par:sel;
  if(showMoons&&!tiny)M.forEach((m,k)=>{const pb=bodies[m.par];if(!(m.par===selPar||zoom>=3))return;
    const [ox,oy,od,dist]=moonOffset(m,pb.r);
    // faint orbit ring
    g.strokeStyle=P.length+k===sel?'rgba(255,255,255,.6)':'rgba(200,200,200,.18)';g.lineWidth=1;g.beginPath();
    for(let j=0;j<=72;j++){const a=j/72*2*Math.PI,c=Math.cos(a),s=Math.sin(a),[rx,ry]=rot(m.u[0]*c+m.v[0]*s,m.u[1]*c+m.v[1]*s,m.u[2]*c+m.v[2]*s);j?g.lineTo(pb.X+rx*dist,pb.Y-ry*dist):g.moveTo(pb.X+rx*dist,pb.Y-ry*dist);}g.stroke();
    const r=trueSize?Math.max(1,pb.r*m.d/P[m.par].d):Math.max(1.6,1.4+Math.sqrt(m.d/12756)*3.2);
    bodies.push({p:m,i:P.length+k,q:pb.q,X:pb.X+ox,Y:pb.Y+oy,D:pb.D+od,r,moon:1});});
  bodies.sort((a,b)=>a.D-b.D);
  g.font='500 13px Inter,sans-serif';
  for(const b of bodies){const {p,i,q,X,Y,r}=b;
    if(tiny&&i){g.fillStyle='rgba(230,230,230,.8)';g.fillRect(X-.6,Y-.6,1.2,1.2);screen.push({i,x:X,y:Y,r:1});continue;}
    if(i===0){const sr=r,glow=g.createRadialGradient(sx,sy,0,sx,sy,sr*4+20);glow.addColorStop(0,'rgba(255,200,90,.55)');glow.addColorStop(1,'rgba(255,160,40,0)');
      g.fillStyle=glow;g.beginPath();g.arc(sx,sy,sr*4+20,0,7);g.fill();
      const sg=g.createRadialGradient(sx,sy,0,sx,sy,sr);sg.addColorStop(0,'#fff6d8');sg.addColorStop(.6,'#ffc94a');sg.addColorStop(1,'#ff8a1c');
      g.fillStyle=sg;g.beginPath();g.arc(sx,sy,sr,0,7);g.fill();screen.push({i,x:sx,y:sy,r:sr});continue;}
    if(b.moon){shade(g,X,Y,r,p.c,(sx-X)/(Math.hypot(sx-X,sy-Y)||1),(sy-Y)/(Math.hypot(sx-X,sy-Y)||1));
      if(i===sel){g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.arc(X,Y,r+5,0,7);g.stroke();}
      g.font='500 12px Inter,sans-serif';g.fillStyle=i===sel?'#fff':'#aab3c6';g.lineWidth=3;g.strokeStyle='#05070d';g.strokeText(p.n,X+r+4,Y+4);g.fillText(p.n,X+r+4,Y+4);g.font='500 13px Inter,sans-serif';
      screen.push({i,x:X,y:Y,r});continue;}
    // comet tail always points away from the Sun and grows near it
    if(p.kind==='comet'&&q.r<6){const L=.06+.7*(6-q.r)/6,f=1+L/q.r,[tx,ty]=proj(q.x*f,q.y*f,q.z*f,W,H),tg=g.createLinearGradient(X,Y,tx,ty);
      tg.addColorStop(0,'rgba(255,255,255,.8)');tg.addColorStop(1,'rgba(255,255,255,0)');g.strokeStyle=tg;g.lineCap='round';
      for(const [lw,sp] of [[4,0],[2,.12]]){g.lineWidth=lw;g.beginPath();g.moveTo(X,Y);g.lineTo(tx+(ty-Y)*sp,ty-(tx-X)*sp);g.stroke();}g.lineCap='butt';
      const coma=g.createRadialGradient(X,Y,0,X,Y,10);coma.addColorStop(0,'rgba(255,255,255,.7)');coma.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=coma;g.beginPath();g.arc(X,Y,10,0,7);g.fill();}
    // drop line to the ecliptic plane shows height above / below it
    const [ex,ey]=proj(q.x,q.y,0,W,H);
    if(Math.hypot(ex-X,ey-Y)>2){g.strokeStyle='rgba(255,255,255,.35)';g.setLineDash([2,3]);g.lineWidth=1;g.beginPath();g.moveTo(X,Y);g.lineTo(ex,ey);g.stroke();g.setLineDash([]);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(ex-1.5,ey-1.5,3,3);}
    const dx=sx-X,dy=sy-Y,dl=Math.hypot(dx,dy)||1,lx=dx/dl,ly=dy/dl;
    // spin axis (real pole direction)
    const [ax,ay,ad]=p.pole?rot(...p.pole):[0,0,0],al=r+Math.max(6,r*.7);
    const axis=(front)=>{g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.2;g.beginPath();
      const s=front===(ad>0)?1:-1;g.moveTo(X,Y);g.lineTo(X+ax*al*s,Y-ay*al*s);g.stroke();
      if(s===1){g.fillStyle='#fff';g.beginPath();g.arc(X+ax*al,Y-ay*al,1.8,0,7);g.fill();}};
    let rp=null;if(p.rings&&r>2){rp=ringPts(p,X,Y,r*1.9);drawRing(g,rp,r,false);}
    if(r>2&&p.pole)axis(false);
    r>1.6?shade(g,X,Y,r,p.c,lx,ly):(g.fillStyle=p.c,g.fillRect(X-1,Y-1,2,2));
    if(rp)drawRing(g,rp,r,true);
    if(r>2&&p.pole)axis(true);
    if(i===sel){g.strokeStyle='#ffb43a';g.lineWidth=1.5;g.beginPath();g.arc(X,Y,r+6,0,7);g.stroke();}
    g.fillStyle=i===sel?'#ffb43a':'#c9d3ea';g.lineWidth=4;g.strokeStyle='#05070d';
    const lb=p.kind==='comet'?'Halley':p.n,tw=g.measureText(lb).width,lx2=X+r+9+tw>W-8?X-r-9-tw:X+r+9;g.strokeText(lb,lx2,Y+4);g.fillText(lb,lx2,Y+4);
    screen.push({i,x:X,y:Y,r});}
  if(tiny){g.font='500 13px Inter,sans-serif';g.fillStyle='#e8e8e8';g.lineWidth=4;g.strokeStyle='#05070d';const tx='Sun, planets and Kuiper belt: all inside this speck';g.strokeText(tx,sx+12,sy-12);g.fillText(tx,sx+12,sy-12);}
  if(follow){const f=screen.find(s=>s.i===sel);if(f){panX+=W/2-f.x;panY+=H/2-f.y;}}
  $('hint').textContent=trueSize?'True size: planets are far smaller than their orbits, and every asteroid and Kuiper belt object is far below a pixel, so the belts and the Oort cloud look empty. Zoom in a lot with Follow on.':'Drag to rotate · Shift-drag or two fingers to pan · scroll or pinch to zoom';
}

// ---- globe (rotation + tilt)
const gl=$('gl'); let phase=0;
function drawGlobe(){
  const {g,W,H}=setup(gl),p=ALL[sel],R=Math.min(H/2-14,W/2-30)*(p.rings?.62:1),cx=W/2,cy=H/2;
  g.clearRect(0,0,W,H);
  const tl=p.tilt||0,tilt=(tl>90?180-tl:tl)*DEG*(tl>90?-1:1);
  g.save();g.translate(cx,cy);g.rotate(tilt);
  // axis
  g.strokeStyle='rgba(232,236,244,.5)';g.setLineDash([4,4]);g.lineWidth=1;g.beginPath();g.moveTo(0,-R-14);g.lineTo(0,R+14);g.stroke();g.setLineDash([]);
  if(p.rings){g.save();g.scale(1,.28);for(const [rr,a] of [[1.35,.35],[1.6,.75],[1.95,.6],[2.15,.3]]){g.strokeStyle=`rgba(230,205,150,${a})`;g.lineWidth=R*.18;g.beginPath();g.arc(0,0,R*rr,Math.PI,2*Math.PI);g.stroke();}g.restore();}
  g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();
  if(p.kind==='sun'){const sg=g.createRadialGradient(0,0,0,0,0,R);sg.addColorStop(0,'#fff3c4');sg.addColorStop(.7,'#ffb43a');sg.addColorStop(1,'#e2650f');g.fillStyle=sg;g.fillRect(-R,-R,2*R,2*R);}
  else if(p.kind==='gas'){const n=p.bands.length*3;for(let k=0;k<n;k++){g.fillStyle=p.bands[k%p.bands.length];const y0=-R+k*2*R/n;g.fillRect(-R,y0,2*R,2*R/n+1);}}
  else{g.fillStyle=p.c;g.fillRect(-R,-R,2*R,2*R);}
  // longitude features
  seed=sel*977+3; const feats=p.kind==='rock'||p.kind==='moon'||p.kind==='comet'?14:p.kind==='sun'?10:(p.spot?1:0);
  for(let k=0;k<feats;k++){
    const lon=rnd()*2*Math.PI+phase, lat=p.spot?(p.n==='Jupiter'?.38:-.35):(rnd()-.5)*1.5, sz=p.spot?.22:.12+rnd()*.22;
    const c=Math.cos(lon); if(c<-.15) continue;
    const x=R*Math.sin(lon)*Math.cos(lat), y=R*Math.sin(lat);
    g.fillStyle=p.kind==='sun'?'rgba(120,40,0,.55)':p.spot||p.spots[k%p.spots.length];
    g.beginPath();g.ellipse(x,y,R*sz*Math.max(.15,c),R*sz*.7,0,0,7);g.fill();}
  if(p.ice){g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.ellipse(0,-R,R*.5,R*.16,0,0,7);g.ellipse(0,R,R*.45,R*.14,0,0,7);g.fill();}
  // terminator shading (sun lit from left)
  g.restore();g.restore();
  g.save();g.translate(cx,cy);g.beginPath();g.arc(0,0,R,0,7);
  if(p.kind!=='sun'){const sh=g.createLinearGradient(-R,0,R,0);sh.addColorStop(0,'rgba(255,255,255,.12)');sh.addColorStop(.55,'rgba(5,7,13,0)');sh.addColorStop(1,'rgba(5,7,13,.82)');g.fillStyle=sh;g.fill();}
  if(p.rings){g.rotate(tilt);g.scale(1,.28);for(const [rr,a] of [[1.35,.35],[1.6,.75],[1.95,.6],[2.15,.3]]){g.strokeStyle=`rgba(230,205,150,${a})`;g.lineWidth=R*.18;g.beginPath();g.arc(0,0,R*rr,0,Math.PI);g.stroke();}}
  g.restore();
  g.fillStyle='#9aa6bf';g.font='13px Inter,sans-serif';g.fillText(p.moon?'Tidally locked':p.tilt==null?'Axial tilt unknown':`Axial tilt ${p.tilt}°`,8,H-8);
}

// ---- size strip
const st=$('st');
function drawStrip(){
  const {g,W,H}=setup(st);g.clearRect(0,0,W,H);
  const pl=P.slice(1,9),sunW=Math.min(60,W*.08),gap=Math.max(6,W*.012);
  const total=pl.reduce((s,p)=>s+p.d*(p.rings?1.5:1),0);
  const k=Math.min((W-sunW-gap*(pl.length+1))/total,(H-50)/142984);const want=Math.round(Math.min(340,Math.max(170,142984*(W-sunW-gap*9)/total+60)));if(Math.abs(st.parentElement.clientHeight-want)>4){st.parentElement.style.height=want+'px';}
  const cy=(H-24)/2+4, sunR=P[0].d/2*k;
  const sg=g.createRadialGradient(sunW-sunR,cy,sunR*.9,sunW-sunR,cy,sunR);sg.addColorStop(0,'#ffc94a');sg.addColorStop(1,'#ff8a1c');
  g.fillStyle=sg;g.beginPath();g.arc(sunW-sunR,cy,sunR,0,7);g.fill();
  let x=sunW+gap;g.font='500 13px Inter,sans-serif';g.textAlign='center';
  pl.forEach((p,j)=>{const w=p.d*k*(p.rings?1.5:1),r=p.d/2*k,X=x+w/2;
    if(p.rings){g.save();g.translate(X,cy);g.rotate(-.3);g.scale(1,.25);g.strokeStyle='rgba(230,205,150,.7)';g.lineWidth=r*.4;g.beginPath();g.arc(0,0,r*1.7,0,7);g.stroke();g.restore();}
    shade(g,X,cy,Math.max(r,1),p.c,-1,-.3);
    g.fillStyle=j+1===sel?'#ffb43a':'#c9d3ea';
    if(r<14){g.save();g.translate(X,cy+r+8);g.rotate(Math.PI/3);g.textAlign='left';g.fillText(p.n,0,4);g.restore();g.textAlign='center';}else g.fillText(p.n,X,H-10);
    x+=w+gap;});
  g.textAlign='left';
}

// ---- panel & table
function fact(l,v,s=''){return `<div><dt>${l}</dt><dd>${v}${s?` <small>${s}</small>`:''}</dd></div>`;}
function rotText(p){const h=Math.abs(p.rot);return (h>72?fmt(h/24,1)+' days':fmt(h,1)+' h')+(p.rot<0?' (retrograde)':'');}
function perText(d){return d>730?fmt(d/365.256,1)+' years':fmt(d,0)+' days';}
function massTxt(m){const r=m/5.97;return r>=1000?fmt(r):r>=.01?fmt(r,r<1?3:2):r.toExponential(1).replace('e','×10^');}
function moonPanel(p){const par=P[p.par];
  $('facts').innerHTML=[fact('Diameter',fmt(p.d)+' km',`${fmt(p.d/3475,2)}× our Moon`),fact('Orbits',par.n),fact('Density',fmt(p.dens,2)+' g/cm³'),fact('Mean temp',fmt(p.temp)+' °C'),
    fact('Orbital period',fmt(Math.abs(p.mp),Math.abs(p.mp)<2?2:1)+' days',p.mp<0?'retrograde':''),fact('Rotation','Same as its orbit','tidally locked'),
    fact('Distance from '+par.n,fmt(p.ma)+' km',fmt(p.ma/p.R,1)+' '+par.n+' radii'),fact('Orbital speed',fmt(2*Math.PI*p.ma/(Math.abs(p.mp)*86400),2)+' km/s','around '+par.n)].join('');}
function panel(){
  const p=ALL[sel];$('pname').textContent=p.n;$('pname').style.color=gray(p.c);$('pblurb').textContent=p.blurb;
  [...document.querySelectorAll('tbody tr')].forEach(r=>r.classList.toggle('sel',+r.dataset.i===sel));
  if(p.moon){$('rotnote').textContent=`Shown at demo speed (one Earth day = 4 s): one turn = one orbit = ${fmt(Math.abs(p.mp)*4,1)} s here.`;moonPanel(p);return;}
  $('rotnote').textContent=p.kind==='sun'?'Shown spinning at demo speed: one Earth day = 4 seconds.':`Spin shown at demo speed (one Earth day = 4 s). One ${p.n} turn = ${fmt(Math.abs(p.rot)/24*4,1)} s here${p.rot<0?', backwards':''}.`;
  $('facts').innerHTML=[
    fact('Diameter',fmt(p.d)+' km',p.n==='Earth'?'':`${fmt(p.d/12756,2)}× Earth`),
    fact('Mass',massTxt(p.mass)+'×','Earth'),
    fact('Density',fmt(p.dens,2)+' g/cm³',p.dens<1?'floats on water':''),
    fact('Surface gravity',(p.g<.1?p.g.toPrecision(1):fmt(p.g,p.g<1?2:1))+' m/s²'),
    fact(p.kind==='sun'?'Surface temp':p.tempTxt?'Surface temp':'Mean temp',(p.tempTxt||fmt(p.temp))+' °C',p.tempTxt?'far out vs. near the Sun':''),
    fact('Rotation',rotText(p)),
    fact('Axial tilt',p.tilt==null?'Unknown':p.tilt+'°'),
    ...(p.a?[fact('Orbit inclination',p.n==='Earth'?'0° (reference)':fmt(p.i,2)+'°',p.i>90?'retrograde orbit':'to Earth\u2019s orbit')]:[]),
    fact(p.kind==='sun'?'Orbits':'Moons',String(p.moons)),
    ...(p.a?[fact('Year',perText(p.per)),fact('Eccentricity',fmt(p.e,3))]:[])
  ].join('');
}
function livePanel(){
  let p=ALL[sel];
  if(p.moon){const q=pos(P[p.par],t);$('live').innerHTML=fact('Distance from Sun now',fmt(q.r,3)+' AU','with '+P[p.par].n)+fact('Speed around the Sun',fmt(q.v,2)+' km/s','carried by '+P[p.par].n);return;}
  if(!p.a){$('live').innerHTML=fact('Speed around the galaxy','≈ 230 km/s')+fact('Light to Neptune','≈ 4.2 hours');return;}
  const q=pos(p,t),vmin=29.7847*Math.sqrt((1-p.e)/(p.a*(1+p.e))),vmax=29.7847*Math.sqrt((1+p.e)/(p.a*(1-p.e)));
  $('live').innerHTML=fact('Distance from Sun now',fmt(q.r,3)+' AU',fmt(q.r*AU/1e6,1)+' M km')+fact('Orbital speed now',fmt(q.v,2)+' km/s',`range ${fmt(vmin,1)}–${fmt(vmax,1)}`);
}
function tcol(c){const f=Math.max(0,Math.min(1,(c+200)/665));return `hsl(0 0% ${38+f*52}%)`;}
$('tb').innerHTML=P.map((p,i)=>(i===9?'<tr class="grp-h"><td colspan="11">Dwarf planets and comets</td></tr>':'')+`<tr data-i="${i}"><td><span class="dot" style="background:${gray(p.c)}"></span>${p.n}</td><td>${fmt(p.d)}</td><td>${p.a?fmt(p.a,2):'—'}</td><td>${fmt(p.dens,2)}</td><td><span class="t" style="background:${p.tempTxt?'#888':tcol(p.temp)}">${p.tempTxt||fmt(p.temp)}</span></td><td>${p.vTxt||(p.v?fmt(p.v,1):'≈230')}</td><td>${fmt(p.rot,1)}</td><td>${p.per?fmt(p.per,p.per<1000?1:0):'—'}</td><td>${p.tilt==null?'?':p.tilt}</td><td>${p.a?fmt(p.n==='Earth'?0:p.i,2):'—'}</td><td>${typeof p.moons==='number'?p.moons:'—'}</td></tr>`).join('');
$('tm').innerHTML=M.map((m,k)=>`<tr data-i="${P.length+k}"><td><span class="dot" style="background:${gray(m.c)}"></span>${m.n}</td><td style="text-align:left">${P[m.par].n}</td><td>${fmt(m.d)}</td><td>${fmt(m.ma)}</td><td>${fmt(m.dens,2)}</td><td><span class="t" style="background:${tcol(m.temp)}">${fmt(m.temp)}</span></td><td>${fmt(m.mp,m.mp<2&&m.mp>-2?2:1)}</td><td>${fmt(2*Math.PI*m.ma/(Math.abs(m.mp)*86400),2)}</td></tr>`).join('');
for(const id of ['tb','tm'])$(id).onclick=e=>{const r=e.target.closest('tr[data-i]');if(r){select(+r.dataset.i);if(ALL[sel].moon&&zoom<3&&!follow){}}};
function select(i){sel=i;panel();livePanel();drawStrip();}

// ---- controls
function pressed(a,b,on){$(a).setAttribute('aria-pressed',on);$(b).setAttribute('aria-pressed',!on);}
function speedLabel(){const s=speedOf(speedIdx),sec=s*86400;$('rt').setAttribute('aria-pressed',speedIdx===0);if(speedIdx===0){$('spdv').textContent='Real time (1 s / s)';return;}$('spdv').textContent=(sec<60?fmt(sec,sec<10?1:0)+' seconds':sec<3600?fmt(sec/60,sec<600?1:0)+' minutes':s<1?fmt(s*24,1)+' hours':s<365?fmt(s,s<10?1:0)+' days':fmt(s/365.256,1)+' years')+' / second';}
$('speed').oninput=e=>{speedIdx=+e.target.value;speedLabel();};
$('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'❚❚ Pause':'▶ Play';$('play').setAttribute('aria-label',playing?'Pause':'Play');};
$('rev').onclick=()=>{dir=-dir;$('rev').setAttribute('aria-pressed',dir<0);};
$('now').onclick=()=>{t=t0=(Date.now()-J2000)/864e5;};
$('rt').onclick=()=>{speedIdx=0;$('speed').value=0;dir=1;$('rev').setAttribute('aria-pressed',false);t=t0=(Date.now()-J2000)/864e5;if(!playing)$('play').click();speedLabel();};
$('dC').onclick=()=>{trueDist=false;pressed('dC','dT',true);};
$('dT').onclick=()=>{trueDist=true;pressed('dC','dT',false);};
$('sE').onclick=()=>{trueSize=false;pressed('sE','sT',true);};
$('sT').onclick=()=>{trueSize=true;pressed('sE','sT',false);};
$('follow').onclick=()=>{follow=!follow;$('follow').setAttribute('aria-pressed',follow);if(!follow){}};
function zoomAt(f,mx,my){const {W,H}={W:cv.clientWidth,H:cv.clientHeight};const nz=Math.max(1e-4,Math.min(1e6,zoom*f));f=nz/zoom;zoom=nz;if(!follow){panX=(panX+W/2-mx)*f-W/2+mx;panY=(panY+H/2-my)*f-H/2+my;}}
$('zin').onclick=()=>zoomAt(1.6,cv.clientWidth/2,cv.clientHeight/2);
$('zout').onclick=()=>zoomAt(1/1.6,cv.clientWidth/2,cv.clientHeight/2);
$('zfit').onclick=()=>{zoom=1;panX=panY=0;panX=panY=0;follow=false;$('follow').setAttribute('aria-pressed',false);};
const map=$('map'),pts=new Map();let moved=0,pinch=0,mid=null,panMode=false;
map.addEventListener('contextmenu',e=>e.preventDefault());
map.addEventListener('wheel',e=>{e.preventDefault();const b=cv.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*.0015),e.clientX-b.left,e.clientY-b.top);},{passive:false});
map.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;map.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;panMode=e.shiftKey||e.button===2;
  if(pts.size===2){const [a,b]=[...pts.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y);mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};}});
map.addEventListener('pointermove',e=>{const pp=pts.get(e.pointerId);if(!pp)return;const dx=e.clientX-pp.x,dy=e.clientY-pp.y;moved+=Math.abs(dx)+Math.abs(dy);
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===1){if(panMode){if(!follow){panX+=dx;panY+=dy;}}else{yaw+=dx*.008;pitch=Math.max(0,Math.min(Math.PI/2,pitch-dy*.008));setView(null);}}
  if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2},r=cv.getBoundingClientRect();
    if(mid&&!follow){panX+=m.x-mid.x;panY+=m.y-mid.y;}mid=m;if(pinch)zoomAt(d/pinch,m.x-r.left,m.y-r.top);pinch=d;}});
const up=e=>{if(pts.has(e.pointerId)&&pts.size===1&&moved<6){const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
  let best=-1,bd=1e9;for(const s of screen){const d=Math.hypot(s.x-mx,s.y-my)-s.r;if(d<bd){bd=d;best=s.i;}} if(bd<18)select(best);}
  pts.delete(e.pointerId);if(pts.size<2){pinch=0;mid=null;}};
map.addEventListener('pointerup',up);map.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);pinch=0;mid=null;});
const VIEWS={vTop:[-Math.PI/2,0],vTilt:[-.5,1.05],vEdge:[-.5,Math.PI/2-.02]};
function setView(id){for(const k in VIEWS)$(k).setAttribute('aria-pressed',k===id);if(id){[yaw,pitch]=VIEWS[id];}}
for(const k in VIEWS)$(k).onclick=()=>setView(k);
$('iT').onclick=()=>{incX=1;pressed('iT','i5',true);};
$('i5').onclick=()=>{incX=5;pressed('iT','i5',false);};
setView('vTilt');
$('tMoons').onclick=()=>{showMoons=!showMoons;$('tMoons').setAttribute('aria-pressed',showMoons);};
$('tOort').onclick=()=>{showOort=!showOort;$('tOort').setAttribute('aria-pressed',showOort);};
$('oortView').onclick=()=>{follow=false;$('follow').setAttribute('aria-pressed',false);panX=panY=0;if(!showOort)$('tOort').click();
  const target=radial(trueDist?42:50)/radial(115000),z0=zoom,t1=performance.now();
  (function step(now){const k=Math.min(1,(now-t1)/1200),e=k<.5?2*k*k:1-(-2*k+2)**2/2;zoom=Math.exp(Math.log(z0)+(Math.log(target)-Math.log(z0))*e);if(k<1)requestAnimationFrame(step);})(t1);};
$('tKuiper').onclick=()=>{showKuiper=!showKuiper;$('tKuiper').setAttribute('aria-pressed',showKuiper);};
$('tBelt').onclick=()=>{showBelt=!showBelt;$('tBelt').setAttribute('aria-pressed',showBelt);};

// ---- loop
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function dateText(){const d=new Date(J2000+t*864e5);$('date').firstChild.textContent=d.toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})+(speedOf(speedIdx)<1?' '+d.toLocaleTimeString('en-GB',{timeZone:'UTC'})+' UTC':'');
  const dd=t-t0,yy=dd/365.256;$('elapsed').textContent=Math.abs(dd)<1/1440?'now':Math.abs(dd)<1?(Math.abs(dd)<1/24?fmt(Math.abs(dd)*1440)+' min':fmt(Math.abs(dd)*24,1)+' h')+(dd>0?' from now':' ago'):(Math.abs(yy)>=1?`${fmt(Math.abs(yy),1)} years`:`${fmt(Math.abs(dd))} days`)+(dd>0?' from now':' ago');}
let last=performance.now(),acc=0;
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;
  if(playing)t+=dir*speedOf(speedIdx)*dt;
  if(!reduce||!playing)phase+=dt*2*Math.PI/(Math.abs(ALL[sel].rot)/24*4)*Math.sign(ALL[sel].rot)*(reduce?0:1);
  drawMap();drawGlobe();acc+=dt;if(acc>.15){acc=0;dateText();livePanel();}
  requestAnimationFrame(frame);}
const ro=new ResizeObserver(()=>drawStrip());ro.observe(st);
speedLabel();panel();livePanel();dateText();requestAnimationFrame(frame);
}
