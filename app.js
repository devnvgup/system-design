// Điều hướng, menu, trang chủ, bài học, từ điển.
{
const $=s=>document.querySelector(s),done=new Set(store.get('done',[]));
const tick=id=>`<span class="tick ${done.has(id)?'y':''}"></span>`;
const PAGES={projects:['Dự án nhỏ sắp tới','Upcoming mini projects'],glossary:['Từ điển thuật ngữ','Glossary']};
const by=id=>LESSONS.find(l=>l.id===id);
function chrome(cur){document.documentElement.lang=LANG?'en':'vi';
  $('#menu').textContent=T(['Bài học','Lessons']);
  const dark=matchMedia('(prefers-color-scheme:dark)').matches,r=document.documentElement.dataset,isD=r.mode?r.mode==='dark':r.theme?r.theme==='dark':dark;
  $('#mode').textContent=isD?T(['Chế độ sáng','Light mode']):T(['Chế độ tối','Dark mode']);
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.lang===LANG));
  $('#nav').setAttribute('aria-label',T(['Bài học','Lessons']));
  const a=(id,t,k)=>`<a href="#${id}" ${id===cur?'aria-current="page"':''}>${k}<span>${T(t)}</span></a>`;
  $('#nav').innerHTML=PARTS.map((p,i)=>`<h2>${T(p[0])}</h2>`+LESSONS.filter(l=>l.part===i).map(l=>a(l.id,l.title,tick(l.id))).join('')).join('')+`<h2>${T(['Thêm','More'])}</h2>`+Object.entries(PAGES).map(([k,t])=>a(k,t,'<span></span>')).join('')}
const table=t=>`<table class="stack"><thead><tr>${t[0].map(h=>`<th>${T(h)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r=>`<tr>${r.map((c,i)=>`<td data-l="${T(t[0][i])}">${T(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const quizHTML=(id,q,i)=>{const a=quizState[id+i];return`<fieldset class="quiz" data-q="${id}|${i}"><legend>${T(q.q)}</legend>${q.o.map((o,j)=>`<button data-o="${j}" class="${a===undefined?'':j===q.a?'ok':j===a?'no':''}">${T(o)}</button>`).join('')}<div aria-live="polite">${a===undefined?'':say([(a===q.a?'<b>Đúng.</b> ':'<b>Chưa đúng.</b> ')+q.why[0],(a===q.a?'<b>Correct.</b> ':'<b>Not quite.</b> ')+q.why[1]],a!==q.a)}</div></fieldset>`};
const B={p:v=>`<p>${T(v)}</p>`,h:v=>`<h2>${T(v)}</h2>`,h3:v=>`<h3>${T(v)}</h3>`,ul:v=>`<ul>${v.map(x=>`<li>${T(x)}</li>`).join('')}</ul>`,
  ana:v=>`<div class="ana"><b>${T(['Ví dụ đời thường','Everyday picture'])}</b><p>${T(v)}</p></div>`,
  key:v=>`<div class="key"><b>${T(['Nhớ một điều','Remember one thing'])}</b><p>${T(v)}</p></div>`,
  sim:v=>`<figure data-sim="${v}"></figure>`,flow:v=>`<figure data-flow="${v}"></figure>`,table,
  nums:v=>stats(v),src:v=>`<h2>${T(['Đọc thêm từ nguồn gốc','Original sources'])}</h2><ul>${v.map(([u,t])=>`<li><a href="${u}">${T(t)}</a></li>`).join('')}</ul>`};
function lessonHTML(l){const i=LESSONS.indexOf(l),n=LESSONS[i+1],p=LESSONS[i-1];
  return`<article class="wrap lesson-head"><p class="meta">${T(PARTS[l.part][0])}, ${l.min} ${T(['phút','min'])}${l.ref?`, ${T(['sổ tay PDF mục','PDF handbook section'])} ${l.ref}`:''}</p><h1>${T(l.title)}</h1><p class="lead">${T(l.sum)}</p>
  ${l.blocks.map(b=>{const[k,v]=Object.entries(b)[0];return k==='quiz'?`<h2>${T(['Tự kiểm tra','Check yourself'])}</h2>`+v.map((q,j)=>quizHTML(l.id,q,j)).join(''):B[k](v)}).join('')}
  <div class="end">${p?`<a class="btn" href="#${p.id}">${T(['Bài trước','Previous'])}</a>`:''}<button class="btn" id="done">${done.has(l.id)?T(['Đã học xong (bỏ đánh dấu)','Completed (undo)']):T(['Đánh dấu đã học','Mark as done'])}</button>${n?`<a class="btn main next" href="#${n.id}">${T(['Bài tiếp','Next'])}: ${T(n.title)}</a>`:`<a class="btn main next" href="#projects">${T(PAGES.projects)}</a>`}</div></article>`}
function homeHTML(){const nx=LESSONS.find(l=>!done.has(l.id))||LESSONS[0];
  return`<section class="hero"><div class="wrap"><h1>${T(['Hệ thống lớn hoạt động như thế nào','How large systems work'])}</h1><p>${T([`${LESSONS.length} bài ngắn, từ một server đến kiến trúc của Facebook, YouTube, Uber. Hầu hết đều có hình để bạn bấm thử.`,`${LESSONS.length} short lessons, from a single server to the architecture of Facebook, YouTube and Uber. Nearly all have a picture you can operate.`])}</p>
  <a class="btn main" href="#${nx.id}">${done.size?T(['Học tiếp','Continue']):T(['Bắt đầu','Start'])}: ${T(nx.title)}</a> <span style="margin-left:10px;display:inline-block;padding-top:8px">${done.size}/${LESSONS.length} ${T(['bài đã học','lessons done'])}</span>
  <figure data-flow="home"></figure></div></section>
  <div class="wrap" style="padding-top:26px">${PARTS.map((p,i)=>`<section class="part"><div><h2>${T(p[0])}</h2><p>${T(p[1])}</p></div><ul>${LESSONS.filter(l=>l.part===i).map(l=>`<li><a href="#${l.id}">${tick(l.id)}<span><b>${T(l.title)}</b><span>${T(l.sum)}</span></span></a></li>`).join('')}</ul></section>`).join('')}
  <section class="part"><div><h2>${T(['Sau lý thuyết','After the theory'])}</h2></div><ul><li><a href="#projects"><span></span><span><b>${T(PAGES.projects)}</b><span>${T(['Mỗi dự án chỉ chứng minh một ý, chạy được trong một buổi.','Each project proves one idea and runs in one sitting.'])}</span></span></a></li><li><a href="#glossary"><span></span><span><b>${T(PAGES.glossary)}</b><span>${T(['Tra nhanh thuật ngữ Anh, giải thích Việt.','Quick lookup of the terms.'])}</span></span></a></li></ul></section></div>`}
const projHTML=()=>`<article class="wrap lesson-head"><h1>${T(PAGES.projects)}</h1><p class="lead">${T(['Chưa code vội. Học xong phần lý thuyết tương ứng, ta làm từng dự án một, mỗi dự án chỉ đủ lớn để thấy đúng một cơ chế.','No code yet. After the matching theory we build these one at a time, each just big enough to show one mechanism.'])}</p>${table(PROJECTS)}</article>`;
const glossRows=q=>GLOSSARY.filter(g=>(g[0]+' '+g[1].join(' ')).toLowerCase().includes(q.toLowerCase())).map(g=>`<tr><td>${g[0]}</td><td data-l="${T(['Nghĩa','Meaning'])}">${T(g[1])}</td></tr>`).join('')||`<tr><td colspan="2">${T(['Không có thuật ngữ này. Thử từ ngắn hơn.','No such term. Try a shorter word.'])}</td></tr>`;
const glossHTML=()=>`<article class="wrap lesson-head"><h1>${T(PAGES.glossary)}</h1><p class="lead">${T(['Thuật ngữ giữ nguyên tiếng Anh vì tài liệu và phỏng vấn đều dùng như vậy.','The words used throughout the lessons.'])}</p><label for="q">${T(['Tìm thuật ngữ','Find a term'])}</label><br><input id="q" type="search" autocomplete="off"><table class="stack"><tbody id="gl">${glossRows('')}</tbody></table></article>`;
function render(move){const id=location.hash.slice(1)||'home',l=by(id),cur=l||PAGES[id]?id:'home';
  Object.keys(flowTimers).forEach(stopFlow);chrome(cur);const m=$('#main');
  m.innerHTML=l?lessonHTML(l):cur==='projects'?projHTML():cur==='glossary'?glossHTML():homeHTML();
  m.querySelectorAll('[data-sim]').forEach(mountSim);m.querySelectorAll('[data-flow]').forEach(mountFlow);
  if(move){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false);scrollTo(0,0);m.focus({preventScroll:true});$('#nav [aria-current]')?.scrollIntoView({block:'nearest'})}}
addEventListener('hashchange',()=>render(1));
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{const y=scrollY/document.documentElement.scrollHeight;LANG=+b.dataset.lang;store.set('lang',LANG);render();scrollTo(0,y*document.documentElement.scrollHeight)});
$('#mode').onclick=()=>{const r=document.documentElement.dataset;
  const isD=r.mode?r.mode==='dark':r.theme?r.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.mode=isD?'light':'dark';try{localStorage.setItem('sd-mode',r.mode)}catch(e){}chrome(location.hash.slice(1)||'home')};
$('#menu').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o);if(o)scrollTo(0,0)};
$('#main').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='done'){const id=location.hash.slice(1);done.has(id)?done.delete(id):done.add(id);store.set('done',[...done]);chrome(id);b.textContent=done.has(id)?T(['Đã học xong (bỏ đánh dấu)','Completed (undo)']):T(['Đánh dấu đã học','Mark as done'])}
  const f=b.closest('[data-q]');if(f){const[id,i]=f.dataset.q.split('|');quizState[id+i]=+b.dataset.o;const q=by(id).blocks.find(x=>x.quiz).quiz[i];f.outerHTML=quizHTML(id,q,i);document.querySelector(`[data-q="${id}|${i}"] [data-o="${b.dataset.o}"]`).focus({preventScroll:true})}});
$('#main').addEventListener('input',e=>{if(e.target.id==='q')$('#gl').innerHTML=glossRows(e.target.value)});
new MutationObserver(()=>chrome(location.hash.slice(1)||'home')).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
render()}
