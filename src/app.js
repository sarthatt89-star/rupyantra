(()=>{const $=s=>document.querySelector(s),B=document.body.dataset.base;
const track=(n,p)=>{try{window.gtag&&gtag('event',n,p||{});window.va&&window.va('event',{name:n,data:p||{}})}catch(e){}};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nav=(fn,back)=>{try{sessionStorage.setItem('ll',back?'back':'')}catch(e){}if(RM){fn();return}document.body.classList.add(back?'outb':'out');setTimeout(fn,210)};
document.addEventListener('click',e=>{const pl=e.target.closest('.pn a');if(pl)track('lesson_nav',{dir:pl.textContent.trim().startsWith('←')?'prev':'next'});const ol=e.target.closest('a[href^="http"]');if(ol&&new URL(ol.href).origin!=location.origin)track('outbound_click',{host:new URL(ol.href).hostname});const b=e.target.closest('[data-back]');if(b){e.preventDefault();history.length>1&&document.referrer.startsWith(location.origin)?nav(()=>history.back(),true):nav(()=>location.href=b.dataset.parent,true);return}
if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const l=e.target.closest('a[href]');if(!l||l.target=='_blank'||l.hasAttribute('download'))return;const u=new URL(l.href,location.href);if(u.origin!=location.origin||(u.pathname==location.pathname&&u.search==location.search))return;e.preventDefault();nav(()=>location.href=u.href,location.pathname.startsWith(u.pathname)&&u.pathname!=location.pathname)});
addEventListener('pageshow',()=>document.body.classList.remove('out','outb'));
const load=f=>fetch(B+'assets/'+f).then(r=>r.json());
// menu drawer
const pnl=$('#pnl'),sh=$('#sh');let st=[],menu;
const close=()=>pnl.classList.remove('on');
async function openMenu(){menu=menu||await load('menu.json');st=[];drawM();pnl.classList.add('on');const fb=sh.querySelector('button');fb&&fb.focus()}
function drawM(){let n=menu;st.forEach(k=>n=n[k]);let h='<div class="mh"><h3>Menu</h3><button class="ib x" id="mx" aria-label="Close">✕</button></div>';
if(st.length)h+=`<button class="btn o" id="mbk">← Back</button><h3>${st.join(' / ')}</h3>`;
h+=Array.isArray(n)?n.map(x=>x[1]?`<a class="mi" href="${x[1]}">${x[0]}</a>`:`<span class="mi off">${x[0]}<small>Coming soon</small></span>`).join(''):Object.keys(n).map(k=>`<button class="mi" data-k="${k}">${k}<span>›</span></button>`).join('');
sh.innerHTML=h;$('#mx').onclick=close;const bk=$('#mbk');if(bk)bk.onclick=()=>{st.pop();drawM()};sh.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{st.push(b.dataset.k);drawM()})}
$('#mb').onclick=openMenu;$('#bm').onclick=openMenu;pnl.onclick=e=>{if(e.target===pnl)close()};
// search overlay
let idx;async function openS(){idx=idx||await load('search.json');pnl.classList.add('on');sh.innerHTML='<div class="mh"><h3>Search</h3><button class="ib x" id="mx" aria-label="Close">✕</button></div><input id="qi" class="qi" type="search" placeholder="Try: depreciation, debit, संपत्ति" aria-label="Search"><div id="qr"></div>';$('#mx').onclick=close;
let st;const qi=$('#qi');qi.focus();qi.oninput=()=>{const q=qi.value.trim().toLowerCase();clearTimeout(st);if(q.length>2)st=setTimeout(()=>track('search',{len:q.length}),900);if(!q){$('#qr').innerHTML='';return}const r=idx.filter(x=>(x[1]+' '+x[2]).toLowerCase().includes(q));$('#qr').innerHTML=r.length?['Lessons','Concepts','Glossary','Calculators','Tables'].map(t=>{const g=r.filter(x=>x[0]==t);return g.length?`<h4>${t}</h4>`+g.map(x=>`<a class="mi" href="${x[3]}">${x[1]}<small>${x[2]}</small></a>`).join(''):''}).join(''):'<p>No page matches that search. Try a simpler word, or a Hindi term.</p>'}}
['#sb','#sb2'].forEach(s=>$(s)&&($(s).onclick=openS));document.addEventListener('keydown',e=>{if(e.key=='Escape')close()});
// glossary filter
const gg=$('#gg');if(gg){let l='';const f=()=>{const q=$('#gq').value.trim().toLowerCase();let n=0;gg.querySelectorAll('[data-s]').forEach(c=>{const s=(!l||c.dataset.l==l)&&(!q||c.dataset.s.includes(q));c.hidden=!s;if(s)n++});$('#gnr').hidden=n>0};$('#gq').oninput=()=>{f();clearTimeout(window._gs);const l=$('#gq').value.trim().length;if(l>2)window._gs=setTimeout(()=>track('glossary_search',{len:l}),900)};document.querySelectorAll('.az button').forEach(b=>b.onclick=()=>{l=l==b.dataset.l?'':b.dataset.l;document.querySelectorAll('.az button').forEach(x=>x.classList.toggle('on',x.dataset.l==l));f()})}
// lazy-load tools on click
const tb=$('#tool');if(tb&&tb.dataset.src){const go=()=>{if(tb.dataset.ld)return;tb.dataset.ld=1;track('tool_open',{tool:tb.dataset.tool});tb.classList.add('loading');const s=document.createElement('script');s.src=B+'assets/'+tb.dataset.src;s.onload=()=>{tb.classList.remove('loading');const u=()=>{if(!tb.dataset.u){tb.dataset.u=1;track('tool_used',{tool:tb.dataset.tool})}};tb.addEventListener('input',u);tb.addEventListener('click',e=>{if(e.target.closest('.btn,.qo'))u()})};s.onerror=()=>{tb.dataset.ld='';tb.classList.remove('loading');tb.insertAdjacentHTML('beforeend','<div class="box err" style="margin:12px">Could not load the tool. Check your connection and try again.</div>')};document.body.appendChild(s)};tb.addEventListener('click',e=>{if(e.target.closest('[data-open]'))go()})}
document.querySelectorAll('[data-filter]').forEach(i=>{const t=$(i.dataset.filter);i.oninput=()=>{const v=i.value.trim().toLowerCase();t.querySelectorAll('tbody tr').forEach(r=>r.hidden=!!v&&!r.textContent.toLowerCase().includes(v))}});
// scroll reveal and counters
const fmt=v=>Math.round(v).toLocaleString('en-IN');
const count=el=>{const v=+el.dataset.v;if(!isFinite(v))return;const t0=performance.now(),tick=t=>{const p=Math.min(1,(t-t0)/1200);el.textContent=fmt(v*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
const initRv=()=>{if(RM||!('IntersectionObserver' in window))return;const sel='section h2,section>.w>.lead,section>.w>.n,.g>*,.tw.mini,.fig,.cyc-card,.tv-in>div,.pipe,.ar article>h2,.ar article>p,.ar article>ul,.ar article>.box,.ar article>details,.ar article>.tw,.pn,.ar aside,.sbig';
const els=[...document.querySelectorAll(sel)].filter(e=>!e.closest('#tool')&&e.getBoundingClientRect().top>innerHeight*.9);
els.forEach(e=>{if(e.parentElement.classList.contains('g')){const i=[...e.parentElement.children].indexOf(e);e.style.setProperty('--d',(i%6)*.07+'s')}e.classList.add('rv')});
const io=new IntersectionObserver(en=>en.forEach(x=>{if(!x.isIntersecting)return;const t=x.target;t.classList.add('in');t.querySelectorAll('.cu2').forEach(count);io.unobserve(t);setTimeout(()=>{t.classList.remove('rv');t.style.removeProperty('--d')},1500)}),{threshold:.1,rootMargin:'0px 0px -5% 0px'});
els.forEach(e=>io.observe(e))};
(window.requestIdleCallback?requestIdleCallback(initRv,{timeout:400}):setTimeout(initRv,150));
})();
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.back,.btn,.ib,.az button,a.cd,.mi,.bn a,.bn button,.seg button,.qo,.stp button,summary,nav.top a,.chip,.sbig,.x');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height)*2;s.className='rp';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650)});
