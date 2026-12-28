// Khung dùng chung: ngôn ngữ, vẽ sơ đồ, trình phát luồng, điều khiển mô phỏng.
// Mọi chuỗi song ngữ viết dạng [tiếng Việt, English].
const store={get(k,d){try{return JSON.parse(localStorage.getItem('sd-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('sd-'+k,JSON.stringify(v))}catch(e){}}};
let LANG=store.get('lang',0);
const T=a=>Array.isArray(a)?a[LANG]:a;
const fmt=(n,d=0)=>n.toLocaleString(LANG?'en-US':'vi-VN',{maximumFractionDigits:d});
const big=n=>{const u=LANG?[[1e12,' trillion'],[1e9,' billion'],[1e6,' million'],[1e3,'k']]:[[1e9,' tỷ'],[1e6,' triệu'],[1e3,' nghìn']];
  for(const[v,s]of u)if(n>=v)return fmt(n/v,n/v<10?1:0)+s;return fmt(n,n<10?1:0)};
const LESSONS=[],SIMS={},FLOWS={},simState={},flowState={},quizState={};
const lesson=(id,part,title,sum,min,ref,blocks)=>LESSONS.push({id,part,title,sum,min,ref,blocks});

const CW=150,CH=90,BW=122,BH=50;
const DEFS=`<defs><marker id="a0" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="ah" d="M0 0L8 4L0 8z"/></marker><marker id="a1" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="ah on" d="M0 0L8 4L0 8z"/></marker></defs>`;
const center=n=>[n[0]*CW+CW/2,n[1]*CH+CH/2];
function seg(a,b){const[x1,y1]=center(a),[x2,y2]=center(b),dx=x2-x1,dy=y2-y1,
  t=Math.min(dx?(BW/2+3)/Math.abs(dx):9,dy?(BH/2+3)/Math.abs(dy):9);
  return[x1+dx*t,y1+dy*t,x2-dx*t,y2-dy*t]}
function box(n,cls=''){const[cx,cy]=center(n),x=cx-BW/2,y=cy-BH/2,L=T(n[2]).split('|'),k=n[3];
  const shape=k==='db'?`<path d="M${x} ${y+7}v${BH-14}a${BW/2} 7 0 0 0 ${BW} 0v${14-BH}a${BW/2} 7 0 0 0 ${-BW} 0z"/><path class="lid" style="fill:none" d="M${x} ${y+7}a${BW/2} 7 0 0 0 ${BW} 0"/>`
    :`<rect x="${x}" y="${y}" width="${BW}" height="${BH}" rx="${k==='user'?25:4}"/>`;
  return`<g class="n ${k==='db'?'dbx':''} ${cls}">${shape}${L.map((s,i)=>`<text x="${cx}" y="${cy+5+(k==='db'?6:0)+(i-(L.length-1)/2)*15}">${s}</text>`).join('')}</g>`}
// nodes:{id:[cột,hàng,nhãn,loại]}, active: các cạnh 'a>b' đang chạy
function diagram(nodes,edges,active=[],label='',hotNodes,dim){
  const N=Object.values(nodes);let W=(Math.max(...N.map(n=>n[0]))+1)*CW,H=(Math.max(...N.map(n=>n[1]))+1)*CH;if(dim){W=dim[0]*CW;H=dim[1]*CH}
  const on=hotNodes||new Set(active.flatMap(e=>e.split('>')));
  const line=(e,c)=>{const[a,b]=e.split('>'),s=seg(nodes[a],nodes[b]).map(v=>+v.toFixed(1));
    return`<path class="e ${c?'on':''}" d="M${s[0]} ${s[1]}L${s[2]} ${s[3]}" marker-end="url(#a${c?1:0})"/>`+(c?`<circle class="dot" r="5.5"><animateMotion dur="1.3s" repeatCount="indefinite" path="M${s[0]} ${s[1]}L${s[2]} ${s[3]}"/></circle>`:'')};
  const same=e=>e.split('>').reverse().join('>');
  return`<div class="scroll"><svg class="d" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label.replace(/<[^>]*>|"/g,'')}">${DEFS}${edges.filter(e=>!active.includes(e)&&!active.includes(same(e))).map(e=>line(e)).join('')}${Object.entries(nodes).map(([k,n])=>box(n,on.has(k)?'on':'')).join('')}${active.map(e=>line(e,1)).join('')}</svg></div>`}

// Trình phát luồng: FLOWS[id]={cap,nodes,paths:[{name,steps:[['a>b b>c',[vi,en]]]}]}
const flowTimers={};
const stopFlow=id=>{clearInterval(flowTimers[id]);delete flowTimers[id]};
function flowHTML(id){const f=FLOWS[id],s=flowState[id]??={p:0,i:0},path=f.paths[s.p],st=path.steps[s.i];
  const edges=[...new Set(path.steps.flatMap(x=>x[0].split(' ')))].filter((e,i,a)=>{const r=a.indexOf(e.split('>').reverse().join('>'));return r<0||r>i});
  return`<figcaption>${T(f.cap)}</figcaption>${f.paths.length>1?`<div class="ctl"><div class="seg">${f.paths.map((p,i)=>`<button data-fp="${i}" aria-pressed="${i===s.p}">${T(p.name)}</button>`).join('')}</div></div>`:''}
  <div class="flow"><div>${diagram(f.nodes,edges,st[0].split(' '),T(f.cap))}<div class="bar-ctl"><button class="btn" data-fd="-1" ${s.i?'':'disabled'}>${T(['Lùi','Back'])}</button><button class="btn main" data-fd="1">${s.i<path.steps.length-1?T(['Bước tiếp','Next step']):T(['Xem lại','Replay'])}</button><button class="btn" data-fplay>${flowTimers[id]?T(['Dừng','Pause']):T(['Tự chạy','Play'])}</button></div></div>
  <ol>${path.steps.map((x,i)=>`<li><button data-fi="${i}" ${i===s.i?'aria-current="step"':''}><b>${i+1}</b><span>${T(x[1])}</span></button></li>`).join('')}</ol></div>`}
function mountFlow(el){const id=el.dataset.flow,s=()=>flowState[id];
  const draw=foc=>{const sx=el.querySelector('.scroll')?.scrollLeft||0;el.innerHTML=flowHTML(id);el.querySelector('.scroll').scrollLeft=sx;if(foc)(el.querySelector(foc+':not(:disabled)')||el.querySelector('[data-fd="1"]')).focus({preventScroll:true})};
  const fwd=()=>{const n=FLOWS[id].paths[s().p].steps.length;s().i=(s().i+1)%n};
  el.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
    if('fplay'in d){if(flowTimers[id])stopFlow(id);else flowTimers[id]=setInterval(()=>{if(!el.isConnected)return stopFlow(id);fwd();const a=document.activeElement;draw(el.contains(a)&&'fplay'in a.dataset?'[data-fplay]':'')},3200);return draw('[data-fplay]')}
    stopFlow(id);
    if(d.fp){flowState[id]={p:+d.fp,i:0};draw(`[data-fp="${d.fp}"]`)}
    if(d.fi){s().i=+d.fi;draw(`[data-fi="${d.fi}"]`)}
    if(d.fd){d.fd>0?fwd():s().i--;draw(`[data-fd="${d.fd}"]`)}});
  draw()}

// Mô phỏng: SIMS[id]={cap,init,ctl(s)=>[...],out(s)=>html,act:{},fix(s)}
const R=(k,l,min,max,step,f)=>({t:'r',k,l,min,max,step,f}),SEG=(k,l,o)=>({t:'s',k,l,o}),BTN=(a,l,main)=>({t:'b',a,l,main});
function ctlHTML(id,s){return SIMS[id].ctl(s).map(c=>
  c.t==='r'?`<label for="${id}-${c.k}"><span>${T(c.l)}: <b data-o="${c.k}">${c.f(s[c.k])}</b></span><input type="range" id="${id}-${c.k}" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${s[c.k]}"></label>`
  :c.t==='s'?`<div class="grp"><span>${T(c.l)}</span><div class="seg">${c.o.map(([v,l])=>`<button id="${id}-${c.k}-${v}" data-k="${c.k}" data-v="${v}" aria-pressed="${String(s[c.k])===String(v)}">${T(l)}</button>`).join('')}</div></div>`
  :`<button class="btn ${c.main?'main':''}" id="${id}-${c.a}" data-act="${c.a}">${T(c.l)}</button>`).join('')}
function mountSim(el){const id=el.dataset.sim,m=SIMS[id],s=simState[id]??=m.init();
  el.innerHTML=`<figcaption>${T(m.cap)}</figcaption><div class="ctl"></div><div class="out" aria-live="polite"></div>`;
  const C=el.querySelector('.ctl'),O=el.querySelector('.out');
  const out=()=>{const x=O.querySelector('.scroll')?.scrollLeft||0;O.innerHTML=m.out(s);const y=O.querySelector('.scroll');if(y)y.scrollLeft=x};
  const all=()=>{const f=document.activeElement?.id;m.fix?.(s);C.innerHTML=ctlHTML(id,s);out();if(f&&el.querySelector('#'+CSS.escape(f)))el.querySelector('#'+CSS.escape(f)).focus({preventScroll:true})};
  el.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;s[k]=+e.target.value;const c=m.ctl(s).find(c=>c.k===k);C.querySelector(`[data-o="${k}"]`).textContent=c.f(s[k]);out()});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.v!==undefined&&d.k)s[d.k]=isNaN(d.v)?d.v:+d.v;else if(d.act)m.act[d.act](s,d.v);else return;all()});
  all()}
const stats=a=>`<div class="stats">${a.map(([v,l,h])=>`<div class="${h?'hot':''}"><b>${v}</b>${T(l)}</div>`).join('')}</div>`;
const bars=a=>{const m=Math.max(...a.map(x=>x[1]),1e-9);return`<div class="bars">${a.map(([l,v,t,h])=>`<div class="${h?'hot':''}"><span>${T(l)}</span><i style="width:${Math.max(.5,v/m*100)}%"></i><b>${t}</b></div>`).join('')}</div>`};
const say=(t,bad)=>`<p class="say ${bad?'bad':''}">${T(t)}</p>`;
