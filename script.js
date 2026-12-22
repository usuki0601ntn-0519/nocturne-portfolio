{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- data ---------- */
const works=[
 {t:'Tidal Archive',k:'インディーレーベル',y:2026,d:'アーティストの全ディスコグラフィーを、潮の満ち引きで辿るリリースアーカイブ。',g:['WebGL','Sound','Next.js'],h:172,s:3},
 {t:'Hollow Bloom',k:'アパレル 27SS',y:2026,d:'花弁が散るように切り替わる、スクロール駆動のルックブック。',g:['Scroll','Lookbook'],h:40,s:11},
 {t:'Night Index',k:'音楽フェス',y:2025,d:'3ステージ・48組のタイムテーブルを片手で辿れるモバイルUI。',g:['App UI','Motion'],h:190,s:7},
 {t:'Orbit Sound',k:'ライブ配信',y:2025,d:'楽曲の波形に合わせて呼吸するプレイヤーとコメントUI。',g:['Audio','Realtime'],h:160,s:19},
 {t:'Ember Script',k:'フレグランス',y:2025,d:'香りの立ち上がりを、揺らめく火の粉で表現したティザー。',g:['Teaser','Shader'],h:30,s:23},
 {t:'Field Notes',k:'写真家',y:2024,d:'余白と速度だけで構成した、静かなフォトアーカイブ。',g:['Portfolio','Type'],h:175,s:31}
];
const tick=['Interactive','✦','Motion UI','✦','WebGL','✦','Art Direction','✦','Creative Code','✦'];
document.getElementById('tick').innerHTML=[...tick,...tick,...tick,...tick].map(w=>w==='✦'?'<b>✦</b>':'<span>'+w+'</span>').join('');
const rail=document.getElementById('rail');
rail.innerHTML=works.map((w,i)=>`<a class="card" href="#contact" data-big><div class="art"><canvas data-i="${i}"></canvas><em>${String(i+1).padStart(2,'0')}</em></div><div class="meta"><h3>${w.t}</h3><span>${w.k} · ${w.y}</span></div><p>${w.d}</p><div class="tags">${w.g.map(x=>'<small>'+x+'</small>').join('')}</div></a>`).join('');

/* ---------- generative card art: flow-field strokes ---------- */
function paint(c){
  const w=works[c.dataset.i],r=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  if(!r.width)return;
  c.width=r.width*dpr;c.height=r.height*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);
  const W=r.width,H=r.height;let s=w.s*99991%2147483647;const rnd=()=>(s=s*16807%2147483647)/2147483647;
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,`hsl(${w.h} 55% 14%)`);g.addColorStop(1,`hsl(${w.h+20} 60% 6%)`);x.fillStyle=g;x.fillRect(0,0,W,H);
  const cx=W*(.3+rnd()*.4),cy=H*(.3+rnd()*.4),f=.004+rnd()*.004;
  x.globalCompositeOperation='lighter';x.lineCap='round';
  for(let n=0;n<520;n++){
    let px=rnd()*W,py=rnd()*H;const gold=rnd()<.09;
    x.strokeStyle=gold?`hsla(44 80% 65% / .55)`:`hsla(${w.h+rnd()*30-15} ${40+rnd()*30}% ${35+rnd()*35}% / .16)`;
    x.lineWidth=gold?1:1+rnd()*3;x.beginPath();x.moveTo(px,py);
    for(let k=0;k<40;k++){const dx=px-cx,dy=py-cy,d=Math.hypot(dx,dy)+1;
      const a=Math.atan2(dy,dx)+Math.PI/2+Math.sin(px*f*3+py*f*2)*.8*Math.min(1,d/160);
      px+=Math.cos(a)*4;py+=Math.sin(a)*4;x.lineTo(px,py)}
    x.stroke()}
  for(let n=0;n<26;n++){const px=rnd()*W,py=rnd()*H,rr=1+rnd()*2.5;const gg=x.createRadialGradient(px,py,0,px,py,rr*6);gg.addColorStop(0,'rgba(255,226,140,.9)');gg.addColorStop(1,'rgba(255,226,140,0)');x.fillStyle=gg;x.fillRect(px-rr*6,py-rr*6,rr*12,rr*12)}
  x.globalCompositeOperation='source-over';
}
const cards=[...rail.querySelectorAll('canvas')];
const roC=new ResizeObserver(es=>es.forEach(e=>paint(e.target)));cards.forEach(c=>roC.observe(c));

/* rail controls */
const step=d=>{const c=rail.querySelector('.card');rail.scrollBy({left:d*(c.offsetWidth+20),behavior:reduce?'auto':'smooth'})};
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});

/* falling fade-in on large text */
if(!reduce&&'IntersectionObserver' in window){
  const tg=[...document.querySelectorAll('#works h2,#about h2,#services h2,#about .big,.svc h3,.facts b,.cta')];
  const split=el=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){fr.append(' ');return}const wd=document.createElement('span');wd.className='wd';for(const ch of w){const sp=document.createElement('span');sp.className='ch';sp.style.setProperty('--i',i++);sp.textContent=ch;wd.append(sp)}fr.append(wd)});c.replaceWith(fr)}else walk(c)})};el.setAttribute('aria-label',el.textContent.trim());walk(el)};
  const ord=new Map();
  tg.forEach(el=>{const sec=el.closest('section');const k=ord.get(sec)||0;ord.set(sec,k+1);el.style.setProperty('--d',(k*.18)+'s');split(el);el.classList.add('fall')});
  const ioF=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ioF.unobserve(e.target)}}),{threshold:.15});
  tg.forEach(el=>ioF.observe(el));
}

/* glass particles shared by both breaks: tiny glints of dust that burst, drift down and twinkle out */
const glint=(arr,x,y,n,sp,dl=0,dir=null)=>{for(let i=0;i<n;i++){const a=dir===null?Math.random()*Math.PI*2:dir+(Math.random()-.5)*1.6,v=sp*(.2+Math.random());arr.push({dl,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.35,s:.8+Math.random()*2.4,a:1,fd:.45+Math.random()*.9,r:Math.random()*3,vr:(Math.random()-.5)*8,tw:Math.random()*6,c:Math.random()<.75?'255,255,255':'190,235,232'})}};
const stepGlints=(ctx,arr,dt,t)=>{let n=0;ctx.save();ctx.globalCompositeOperation='lighter';
  for(const p of arr){if(p.a<=0)continue;if(t<p.dl){n++;continue}p.vy+=380*dt;p.vx*=.97;p.vy*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.a-=dt*p.fd;if(p.a<=0)continue;n++;
    const tw=.55+.45*Math.sin(t*.02+p.tw),al=Math.max(0,p.a)*tw;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);
    ctx.fillStyle=`rgba(${p.c},${al*.18})`;ctx.fillRect(-p.s*2,-p.s*2,p.s*4,p.s*4);
    ctx.fillStyle=`rgba(${p.c},${al})`;ctx.beginPath();ctx.moveTo(0,-p.s*1.4);ctx.lineTo(p.s*.7,0);ctx.lineTo(0,p.s*1.4);ctx.lineTo(-p.s*.7,0);ctx.closePath();ctx.fill();
    ctx.restore()}
  ctx.restore();return n};

/* fine cracked glass across the first screen, centred top right; the first scroll snaps it into shards and dust */
{
  const hc=document.createElement('canvas');hc.id='hglass';hc.setAttribute('aria-hidden','true');document.body.append(hc);
  const hx=hc.getContext('2d');let W=0,H=0,sh=[],dust=[],state='intact',raf=0,t0=0,last=0,cx=0,cy=0,C=hx,verts=[],base=document.createElement('canvas'),bx2=base.getContext('2d');
  const textRects=()=>[...document.querySelectorAll('nav .logo,.links a,.clock,.hero .status,.hero .side p,.hero .btns a,.hint,.hero .name,.role')].map(e=>e.getBoundingClientRect()).filter(r=>r.width).map(r=>[r.left-12,r.top-12+scrollY,r.right+12,r.bottom+12+scrollY]);
  const build=()=>{
    const dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;hc.width=W*dpr;hc.height=H*dpr;hx.setTransform(dpr,0,0,dpr,0,0);
    let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
    cx=W*(W<700?.68:.74);cy=H*(W<700?.3:.08);
    const far=Math.hypot(W,H)*1.3,N=16,R=[0,30,90,190,330,520,760,far];
    const ang=[...Array(N)].map((_,i)=>(i+rnd()*.7)/N*Math.PI*2);
    const pts=ang.map(a=>R.map((r,j)=>{const rr=j===0?0:j===R.length-1?far:r*(.75+rnd()*.5);return[cx+Math.cos(a)*rr,cy+Math.sin(a)*rr]}));
    const at=(i,j)=>pts[i%N][j],TR=textRects();sh=[];
    verts=[];pts.forEach(row=>row.forEach((v,j)=>{if(j>0&&j<R.length-1&&v[0]>-20&&v[0]<W+20&&v[1]>-20&&v[1]<H+20&&rnd()<(j<4?.22:.06))verts.push({x:v[0],y:v[1],ph:rnd()*6.3,sp:.4+rnd()*.8,s:2+rnd()*(j<3?3:2)})}));
    for(let i=0;i<N;i++)for(let j=0;j<R.length-1;j++){
      const q=[at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)];
      const parts=j===0?[[q[0],q[2],q[3]]]:rnd()<.5?[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]:[[q[0],q[1],q[3]],[q[1],q[2],q[3]]];
      for(const p of parts){
        const xs=p.map(v=>v[0]),ys=p.map(v=>v[1]),bx=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
        const mx=xs.reduce((a,v)=>a+v,0)/p.length,my=ys.reduce((a,v)=>a+v,0)/p.length,dx=mx-cx,dy=my-cy,d=Math.hypot(dx,dy)||1;
        sh.push({p:p.map(v=>[v[0]-mx,v[1]-my]),ox:mx,oy:my,x:mx,y:my,vx:0,vy:0,r:0,vr:0,a:1,dl:0,dx:dx/d,dy:dy/d,d,edge:1,hi:.05+rnd()*.16});
      }
    }
  };
  const drawShard=(o,still)=>{
    C.save();C.translate(o.x,o.y);C.rotate(o.r);C.globalAlpha=o.a*(still?o.edge:1);
    C.beginPath();o.p.forEach((v,k)=>k?C.lineTo(v[0],v[1]):C.moveTo(v[0],v[1]));C.closePath();
    const g=C.createLinearGradient(o.p[0][0],o.p[0][1],o.p[1][0],o.p[1][1]);
    g.addColorStop(0,`rgba(255,255,255,${o.hi})`);g.addColorStop(1,'rgba(190,230,225,.02)');
    C.fillStyle=g;C.fill();C.shadowColor='rgba(0,18,22,.7)';C.shadowBlur=2;C.shadowOffsetY=.6;C.strokeStyle='rgba(240,252,255,.34)';C.lineWidth=.065;C.stroke();
    C.shadowColor='transparent';
    for(let k=0;k<o.p.length;k++){const A=o.p[k],B=o.p[(k+1)%o.p.length],m=(o.hi*7.3+k*.37)%1*.7+.15;
      const gr=C.createLinearGradient(A[0],A[1],B[0],B[1]);gr.addColorStop(0,'rgba(255,255,255,.16)');gr.addColorStop(Math.max(0,m-.2),'rgba(255,255,255,.3)');gr.addColorStop(m,'rgba(255,255,255,1)');gr.addColorStop(Math.min(1,m+.2),'rgba(255,255,255,.3)');gr.addColorStop(1,'rgba(255,255,255,.16)');
      C.beginPath();C.moveTo(A[0],A[1]);C.lineTo(B[0],B[1]);C.strokeStyle=gr;C.lineWidth=.12;C.stroke();
      const L=Math.hypot(B[0]-A[0],B[1]-A[1]),h=Math.min(.12,18/(L||1)),u0=Math.max(0,m-h),u1=Math.min(1,m+h);
      C.beginPath();C.moveTo(A[0]+(B[0]-A[0])*u0,A[1]+(B[1]-A[1])*u0);C.lineTo(A[0]+(B[0]-A[0])*u1,A[1]+(B[1]-A[1])*u1);
      C.shadowColor='rgba(255,255,255,.95)';C.shadowBlur=4;C.strokeStyle='rgba(255,255,255,.95)';C.lineWidth=.15;C.stroke();C.shadowColor='transparent';C.shadowBlur=0}
    C.restore();
  };
  const drawStill=()=>{
    base.width=hc.width;base.height=hc.height;bx2.setTransform(hc.width/W,0,0,hc.height/H,0,0);
    C=bx2;for(const o of sh)drawShard(o,true);C=hx;
    if(reduce){hx.clearRect(0,0,W,H);hx.drawImage(base,0,0,W,H);light(0);return}
    cancelAnimationFrame(raf);raf=requestAnimationFrame(shine);
  };
  /* light on the glass: a glow at the impact point, glints twinkling at the crack joints, and a slow sheen sweeping across the panes */
  const light=now=>{
    hx.save();hx.globalCompositeOperation='lighter';
    const pu=.85+.15*Math.sin(now*.0016),g=hx.createRadialGradient(cx,cy,0,cx,cy,220);
    g.addColorStop(0,`rgba(255,255,255,${.32*pu})`);g.addColorStop(.25,`rgba(220,245,248,${.1*pu})`);g.addColorStop(1,'rgba(220,245,248,0)');
    hx.fillStyle=g;hx.fillRect(cx-220,cy-220,440,440);
    const sw=((now/7000)%1)*1.8-.4,L=W+H*.7;
    for(const o of sh){const pr=(o.x+(H-o.y)*.7)/L,k=Math.max(0,1-Math.abs(pr-sw)/.09)**2;if(k<=0)continue;
      hx.beginPath();o.p.forEach((v,q)=>q?hx.lineTo(o.x+v[0],o.y+v[1]):hx.moveTo(o.x+v[0],o.y+v[1]));hx.closePath();
      hx.shadowColor=`rgba(255,255,255,${k})`;hx.shadowBlur=6;hx.strokeStyle=`rgba(255,255,255,${.95*k})`;hx.lineWidth=.12;hx.stroke();hx.shadowBlur=0}
    for(const v of verts){const tw=Math.max(0,Math.sin(now*.0012*v.sp+v.ph));if(tw<.05)continue;const L2=v.s*(1+tw*.9),al=.42*tw*tw;
      const gg=hx.createRadialGradient(v.x,v.y,0,v.x,v.y,L2*.9);gg.addColorStop(0,`rgba(255,255,255,${al*.45})`);gg.addColorStop(1,'rgba(255,255,255,0)');hx.fillStyle=gg;hx.fillRect(v.x-L2,v.y-L2,L2*2,L2*2);
      hx.strokeStyle=`rgba(255,255,255,${al})`;hx.lineWidth=.4;hx.beginPath();hx.moveTo(v.x-L2*1.4,v.y);hx.lineTo(v.x+L2*1.4,v.y);hx.moveTo(v.x,v.y-L2*1.4);hx.lineTo(v.x,v.y+L2*1.4);hx.stroke()}
    hx.restore();
  };
  const shine=now=>{if(state!=='intact')return;hx.clearRect(0,0,W,H);hx.drawImage(base,0,0,W,H);light(now);raf=requestAnimationFrame(shine)};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state==='intact'&&!reduce){cancelAnimationFrame(raf);raf=requestAnimationFrame(shine)}});
  const loop=now=>{
    const dt=Math.min(.033,(now-last)/1000),t=now-t0;last=now;
    hx.clearRect(0,0,W,H);let alive=0;
    if(t<180){const g=hx.createRadialGradient(cx,cy,0,cx,cy,260);g.addColorStop(0,`rgba(255,255,255,${.75*(1-t/180)})`);g.addColorStop(1,'rgba(255,255,255,0)');hx.fillStyle=g;hx.fillRect(cx-260,cy-260,520,520);alive++}
    for(const o of sh){
      if(t<o.dl){if(!o.late)drawShard(o,true);alive++;continue}
      o.vy+=560*dt;o.vx*=.975;o.vy*=.99;o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.vr*dt;if(t>200)o.a=Math.max(0,o.a-dt*o.fd*(.6+o.a));
      if(o.a>0&&o.y<H+200&&o.x>-300&&o.x<W+300){drawShard(o,false);alive++}
    }
    alive+=stepGlints(hx,dust,dt,t);
    if(alive)raf=requestAnimationFrame(loop);else{state='gone';hx.clearRect(0,0,W,H)}
  };
  const fall=()=>{
    state='falling';cancelAnimationFrame(raf);
    if(reduce){hx.clearRect(0,0,W,H);state='gone';return}
    dust=[];
    for(const o of sh){const f=Math.max(.2,1-o.d/900);o.x=o.ox;o.y=o.oy;o.a=1;o.r=0;o.vx=o.dx*(70+320*f)*(.6+Math.random()*.8);o.vy=o.dy*(70+320*f)*(.6+Math.random()*.8)-100*f;o.vr=(Math.random()-.5)*5*f;o.dl=Math.random()*50;o.fd=.4+Math.random()*.45;
      if(o.d<700||Math.random()<.4)glint(dust,o.ox+(Math.random()-.5)*14,o.oy+(Math.random()-.5)*14,2,120+180*f)}
    glint(dust,cx,cy,90,520);
    /* the break travels across the whole screen: a wave of small shards and dust from the corner outward */
    const D=Math.hypot(W,H),M=W<700?38:80,G=W<700?120:240;
    for(let i=0;i<M;i++){
      const x=Math.random()*W,y=Math.random()*H,dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,z=6+Math.random()*(W<700?16:26);
      const p=[0,1,2].map(k=>{const a=k*2.1+Math.random()*1.2,r=z*(.5+Math.random()*.7);return[Math.cos(a)*r,Math.sin(a)*r]});
      const v=90+Math.random()*240;
      sh.push({p,ox:x,oy:y,x,y,vx:dx/d*v,vy:dy/d*v-60,r:Math.random()*6,vr:(Math.random()-.5)*6,a:1,dl:d/D*520+Math.random()*80,late:1,fd:.45+Math.random()*.5,d,edge:1,hi:.08+Math.random()*.2,dx:dx/d,dy:dy/d});
    }
    for(let i=0;i<G;i++){const x=Math.random()*W,y=Math.random()*H,dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1;glint(dust,x,y,1,60+Math.random()*160,d/D*520+Math.random()*120,Math.atan2(dy,dx))}
    t0=last=performance.now();raf=requestAnimationFrame(loop);
  };
  /* on load the shards fly in from around the screen and lock together into the cracked pane */
  const assemble=()=>{
    state='assembling';cancelAnimationFrame(raf);dust=[];
    for(const o of sh){const a=Math.random()*Math.PI*2,dist=300+Math.random()*800;o.sx=o.ox+Math.cos(a)*dist;o.sy=o.oy+Math.sin(a)*dist;o.sr=(Math.random()-.5)*6;o.sd=Math.random()*500+Math.min(600,o.d*.4);o.lk=0}
    let t=0,lt=0;
    const step=now=>{
      if(state!=='assembling')return;
      const dt=lt?Math.min(33,now-lt):16;lt=now;t+=dt;   /* time counts only frames actually shown, so it plays in full once visible */
      let done=true;hx.clearRect(0,0,W,H);
      for(const o of sh){const k=Math.min(1,Math.max(0,(t-o.sd)/1100));if(k<1)done=false;if(k<=0)continue;const e=1-(1-k)**3;
        o.x=o.sx+(o.ox-o.sx)*e;o.y=o.sy+(o.oy-o.sy)*e;o.r=o.sr*(1-e);o.a=Math.min(1,k*1.4);drawShard(o,true);
        if(e<1){hx.save();hx.translate(o.x,o.y);hx.rotate(o.r);hx.beginPath();o.p.forEach((v,q)=>q?hx.lineTo(v[0],v[1]):hx.moveTo(v[0],v[1]));hx.closePath();
          hx.fillStyle=`rgba(230,248,250,${.10*(1-e)})`;hx.fill();hx.strokeStyle=`rgba(255,255,255,${.85*(1-e)*o.a})`;hx.lineWidth=.8;hx.shadowColor='rgba(255,255,255,.8)';hx.shadowBlur=6*(1-e);hx.stroke();hx.restore()}
        if(k>=1&&!o.lk){o.lk=1;if(Math.random()<.35)glint(dust,o.ox,o.oy,1,40)}}
      stepGlints(hx,dust,dt/1000,t);
      if(done){for(const o of sh){o.x=o.ox;o.y=o.oy;o.r=0;o.a=1}state='intact';drawStill()}else raf=requestAnimationFrame(step)};
    raf=requestAnimationFrame(step);
  };
  const go=()=>{if(state!=='intact')return;if(document.hidden){document.addEventListener('visibilitychange',go,{once:true});return}if(reduce)drawStill();else assemble()};
  setTimeout(()=>{build();go()},250);
  const first=()=>{if(state==='intact'||state==='assembling')fall()};
  addEventListener('scroll',()=>{if(scrollY>2)first()},{passive:true});
  addEventListener('wheel',e=>{if(e.deltaY>0)first()},{passive:true});
  addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' ','End'].includes(e.key))first()});
  addEventListener('resize',()=>{if(state==='intact'||state==='assembling'){build();state='intact';drawStill()}});
  if(scrollY>12)state='gone';
}

/* glass shatter on nav tap */
{
  const gc=document.createElement('canvas');gc.id='glass';gc.setAttribute('aria-hidden','true');document.body.append(gc);
  const gx=gc.getContext('2d');let raf=0;
  const shatter=(x,y)=>{
    const dpr=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;
    gc.width=W*dpr;gc.height=H*dpr;gx.setTransform(dpr,0,0,dpr,0,0);
    const far=Math.hypot(W,H)*1.2,N=15,R=[0,26,80,170,300,470,far];
    const ang=[...Array(N)].map((_,i)=>(i+Math.random()*.7)/N*Math.PI*2);
    const P=(i,j)=>{const a=ang[i%N],r=j===0?0:j===R.length-1?far:R[j]*(.75+Math.random()*.5);return[x+Math.cos(a)*r,y+Math.sin(a)*r]};
    const pts=ang.map((_,i)=>R.map((_,j)=>P(i,j)));const at=(i,j)=>pts[i%N][j];
    const sh=[];
    for(let i=0;i<N;i++)for(let j=0;j<R.length-1;j++){
      const q=[at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1)];
      const parts=j===0?[[q[0],q[2],q[3]]]:Math.random()<.5?[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]:[[q[0],q[1],q[3]],[q[1],q[2],q[3]]];
      for(const p of parts){
        const cx=p.reduce((a,v)=>a+v[0],0)/p.length,cy=p.reduce((a,v)=>a+v[1],0)/p.length;
        const dx=cx-x,dy=cy-y,d=Math.hypot(dx,dy)||1,f=Math.max(.25,1-d/700);
        sh.push({p:p.map(v=>[v[0]-cx,v[1]-cy]),x:cx,y:cy,vx:dx/d*(80+340*f)*(.6+Math.random()*.8),vy:dy/d*(80+340*f)*(.6+Math.random()*.8)-120*f,r:0,vr:(Math.random()-.5)*6*f,s:1,hi:.05+Math.random()*.16,d})
      }
    }
    const dust=[];glint(dust,x,y,140,620);for(const o of sh)if(o.d<500&&Math.random()<.5)glint(dust,o.x,o.y,2,200);
    const t0=performance.now();let last=t0;cancelAnimationFrame(raf);
    const frame=now=>{
      const t=now-t0,dt=Math.min(.033,(now-last)/1000);last=now;
      gx.clearRect(0,0,W,H);
      if(t<140){gx.fillStyle=`rgba(235,248,250,${.22*(1-t/140)})`;gx.fillRect(0,0,W,H)}
      const crack=Math.min(1,t/200)*far,fly=t>320;
      for(const o of sh){
        if(o.d-60>crack)continue;
        if(fly){const k=(t-320)/1000;o.vy+=1500*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.vr*dt;o.s=Math.max(0,1-k*.9)}
        if(o.s<=0||o.y>H+400)continue;
        gx.save();gx.translate(o.x,o.y);gx.rotate(o.r);gx.globalAlpha=o.s;
        gx.beginPath();o.p.forEach((v,k)=>k?gx.lineTo(v[0],v[1]):gx.moveTo(v[0],v[1]));gx.closePath();
        const g=gx.createLinearGradient(o.p[0][0],o.p[0][1],o.p[1][0],o.p[1][1]);
        g.addColorStop(0,`rgba(255,255,255,${o.hi})`);g.addColorStop(1,'rgba(190,230,225,.03)');
        gx.fillStyle=g;gx.fill();
        gx.shadowColor='rgba(0,18,22,.7)';gx.shadowBlur=2;gx.shadowOffsetY=.6;gx.strokeStyle='rgba(240,252,255,.34)';gx.lineWidth=fly?.09:.065;gx.stroke();
        gx.beginPath();gx.moveTo(o.p[0][0],o.p[0][1]);gx.lineTo(o.p[1][0],o.p[1][1]);gx.strokeStyle='rgba(255,255,255,.58)';gx.lineWidth=.1;gx.stroke();
        gx.restore();
      }
      if(t>40)stepGlints(gx,dust,dt,t);
      if(t<320){gx.beginPath();gx.arc(x,y,6+t/20,0,Math.PI*2);gx.fillStyle=`rgba(255,255,255,${.6*(1-t/320)})`;gx.fill()}
      if(t<1700)raf=requestAnimationFrame(frame);else gx.clearRect(0,0,W,H);
    };
    raf=requestAnimationFrame(frame);
  };
  document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',e=>{
    const tgt=document.querySelector(a.getAttribute('href'));if(!tgt)return;
    if(reduce){return}
    e.preventDefault();
    let x=e.clientX,y=e.clientY;if(!x&&!y){const r=a.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2}
    shatter(x,y);
    const sk=[document.querySelector('header.hero'),document.querySelector('main')];
    sk.forEach(el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')});
    setTimeout(()=>tgt.scrollIntoView({behavior:'smooth'}),340);
  }));
}

/* clock */
const clk=document.getElementById('clock');
const tk=()=>{clk.textContent='Tokyo '+new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit'}).format(new Date())};tk();setInterval(tk,15000);

/* copy */
const cp=document.getElementById('copy');
cp.onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById('mail').textContent);cp.textContent='コピーしました ✓'}catch(e){cp.textContent='選択してコピーしてください'}setTimeout(()=>cp.textContent='アドレスをコピー',2200)};

/* text scramble on nav */
const glyph='✦☾*+·ABCDEFGHJKLMNOPRSTUVWXYZ';
document.querySelectorAll('[data-s]').forEach(a=>{const o=a.textContent;a.addEventListener('mouseenter',()=>{if(reduce)return;let f=0;const id=setInterval(()=>{a.textContent=o.split('').map((ch,i)=>i<f/2?ch:glyph[(Math.random()*glyph.length)|0]).join('');if(++f>o.length*2){clearInterval(id);a.textContent=o}},28)})});

/* cursor + magnetic buttons */
const cur=document.getElementById('cur');const M={x:.5,y:.5,tx:.5,ty:.5,v:0,px:0,py:0};
addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){cur.classList.add('on');cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`}
  M.tx=e.clientX/innerWidth;M.ty=1-e.clientY/innerHeight;
  M.v=Math.min(1.6,M.v+Math.hypot(e.clientX-M.px,e.clientY-M.py)/260);M.px=e.clientX;M.py=e.clientY;
},{passive:true});
document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('big'));el.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
document.querySelectorAll('.btn').forEach(b=>{
  b.addEventListener('mousemove',e=>{if(reduce)return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
  b.addEventListener('mouseleave',()=>b.style.transform='')});

/* ---------- WebGL night sky ---------- */
const cv=document.getElementById('sky');const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(gl){
const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const fs=`precision highp float;uniform vec2 R;uniform float T,S,V;uniform vec2 Mo;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec2 sw(vec2 p,vec2 c,float s,float k){vec2 d=p-c;float a=s*exp(-length(d)*k);float cs=cos(a),sn=sin(a);return c+mat2(cs,-sn,sn,cs)*d;}
void main(){
 vec2 uv=gl_FragCoord.xy/R;float ar=R.x/R.y;vec2 p=vec2(uv.x*ar,uv.y);float t=T*.06;
 vec2 m=vec2(Mo.x*ar,Mo.y);
 vec2 q=p;
 q=sw(q,vec2(.48*ar,.52),5.5+sin(T*.15)*.6+S*2.,3.2);
 q=sw(q,vec2(.2*ar,.25),-3.5,5.);
 q=sw(q,vec2(.82*ar,.3),3.,5.5);
 q=sw(q,m,2.2+V*3.,7.);
 q+=.08*vec2(fbm(q*3.+t),fbm(q*3.-t+4.));
 float st=fbm(vec2(q.x*1.6+t,q.y*16.));
 float gr=sin(q.y*90.+fbm(q*8.)*8.)*.5+.5;
 float br=fbm(q*2.5-t*.5);
 vec3 deep=vec3(.02,.1,.11),teal=vec3(.17,.45,.44),mist=vec3(.62,.84,.8);
 vec3 c=mix(deep,teal,smoothstep(.25,.75,st*.7+br*.6));
 c=mix(c,mist,smoothstep(.62,.9,st+gr*.12)*.55);
 c*=.82+gr*.22;
 float fl=fbm(q*7.+vec2(t*2.,0.));float fil=pow(1.-abs(fl-.5)*2.,26.)*smoothstep(.4,.7,fbm(q*2.+9.));
 vec3 gold=vec3(.95,.76,.33);c+=gold*fil*1.2;
 vec2 g=p*vec2(26.,26.);vec2 id=floor(g);float r=h(id);
 if(r>.93){vec2 o=vec2(h(id+3.),h(id+7.))*.6+.2;float d=length(fract(g)-o);float tw=.55+.45*sin(T*(1.+r*3.)+r*40.);c+=gold*(smoothstep(.12,0.,d)*1.4+smoothstep(.45,0.,d)*.25)*tw;}
 c*=1.-.35*smoothstep(.4,1.2,length(uv-.5)*1.4);
 gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
const U={};['R','T','S','V','Mo'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
const size=()=>{const q=Math.min(devicePixelRatio||1,1.5)*(innerWidth<700?.7:.6);cv.width=innerWidth*q|0;cv.height=innerHeight*q|0;gl.viewport(0,0,cv.width,cv.height)};
size();addEventListener('resize',size);
let run=true,t0=performance.now();document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)requestAnimationFrame(f)});
function f(now){
  const T=reduce?8:(now-t0)/1000;M.x+=(M.tx-M.x)*.06;M.y+=(M.ty-M.y)*.06;M.v*=.96;
  const S=Math.min(1,scrollY/Math.max(1,innerHeight*2));
  gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,T);gl.uniform1f(U.S,S);gl.uniform1f(U.V,M.v);gl.uniform2f(U.Mo,M.x,M.y);
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(run&&!reduce)requestAnimationFrame(f)}
requestAnimationFrame(f);
if(reduce)addEventListener('resize',()=>requestAnimationFrame(f));
}}
}
