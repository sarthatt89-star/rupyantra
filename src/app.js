(()=>{const $=s=>document.querySelector(s),B=document.body.dataset.base;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nav=(fn,back)=>{try{sessionStorage.setItem('ll',back?'back':'')}catch(e){}if(RM){fn();return}document.body.classList.add(back?'outb':'out');setTimeout(fn,210)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-back]');if(b){e.preventDefault();history.length>1&&document.referrer.startsWith(location.origin)?nav(()=>history.back(),true):nav(()=>location.href=b.dataset.parent,true);return}
if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const l=e.target.closest('a[href]');if(!l||l.target=='_blank'||l.hasAttribute('download'))return;const u=new URL(l.href,location.href);if(u.origin!=location.origin||(u.pathname==location.pathname&&u.search==location.search))return;e.preventDefault();nav(()=>location.href=u.href,location.pathname.startsWith(u.pathname)&&u.pathname!=location.pathname)});
addEventListener('pageshow',()=>document.body.classList.remove('out','outb'));
const load=f=>fetch(B+'assets/'+f).then(r=>r.json());
// menu drawer
const pnl=$('#pnl'),sh=$('#sh');let st=[],menu;
const close=()=>pnl.classList.remove('on');
async function openMenu(){menu=menu||await load('menu.json');st=[];drawM();pnl.classList.add('on')}
function drawM(){let n=menu;st.forEach(k=>n=n[k]);let h='<div class="mh"><h3>Menu</h3><button class="ib x" id="mx" aria-label="Close">✕</button></div>';
if(st.length)h+=`<button class="btn o" id="mbk">← Back</button><h3>${st.join(' / ')}</h3>`;
h+=Array.isArray(n)?n.map(x=>x[1]?`<a class="mi" href="${x[1]}">${x[0]}</a>`:`<span class="mi off">${x[0]}<small>Coming soon</small></span>`).join(''):Object.keys(n).map(k=>`<button class="mi" data-k="${k}">${k}<span>›</span></button>`).join('');
sh.innerHTML=h;$('#mx').onclick=close;const bk=$('#mbk');if(bk)bk.onclick=()=>{st.pop();drawM()};sh.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{st.push(b.dataset.k);drawM()})}
$('#mb').onclick=openMenu;$('#bm').onclick=openMenu;pnl.onclick=e=>{if(e.target===pnl)close()};
// search overlay
let idx;async function openS(){idx=idx||await load('search.json');pnl.classList.add('on');sh.innerHTML='<div class="mh"><h3>Search</h3><button class="ib x" id="mx" aria-label="Close">✕</button></div><input id="qi" class="qi" type="search" placeholder="Try: depreciation, debit, संपत्ति" aria-label="Search"><div id="qr"></div>';$('#mx').onclick=close;
const qi=$('#qi');qi.focus();qi.oninput=()=>{const q=qi.value.trim().toLowerCase();if(!q){$('#qr').innerHTML='';return}const r=idx.filter(x=>(x[1]+' '+x[2]).toLowerCase().includes(q));$('#qr').innerHTML=r.length?['Lessons','Glossary','Calculators'].map(t=>{const g=r.filter(x=>x[0]==t);return g.length?`<h4>${t}</h4>`+g.map(x=>`<a class="mi" href="${x[3]}">${x[1]}<small>${x[2]}</small></a>`).join(''):''}).join(''):'<p>No written page matches yet. More pages are added regularly.</p>'}}
['#sb','#sb2'].forEach(s=>$(s)&&($(s).onclick=openS));document.addEventListener('keydown',e=>{if(e.key=='Escape')close()});
// glossary filter
const gg=$('#gg');if(gg){let l='';const f=()=>{const q=$('#gq').value.trim().toLowerCase();gg.querySelectorAll('[data-s]').forEach(c=>c.hidden=!((!l||c.dataset.l==l)&&(!q||c.dataset.s.includes(q))))};$('#gq').oninput=f;document.querySelectorAll('.az button').forEach(b=>b.onclick=()=>{l=l==b.dataset.l?'':b.dataset.l;document.querySelectorAll('.az button').forEach(x=>x.classList.toggle('on',x.dataset.l==l));f()})}
// lazy-load tools on click
const tb=$('#tool');if(tb&&tb.dataset.src){const go=()=>{if(tb.dataset.ld)return;tb.dataset.ld=1;tb.classList.add('loading');const s=document.createElement('script');s.src=B+'assets/'+tb.dataset.src;s.onload=()=>tb.classList.remove('loading');s.onerror=()=>{tb.dataset.ld='';tb.classList.remove('loading');tb.insertAdjacentHTML('beforeend','<div class="box err" style="margin:12px">Could not load the tool. Check your connection and try again.</div>')};document.body.appendChild(s)};tb.addEventListener('click',e=>{if(e.target.closest('[data-open]'))go()})}
document.querySelectorAll('[data-filter]').forEach(i=>{const t=$(i.dataset.filter);i.oninput=()=>{const v=i.value.trim().toLowerCase();t.querySelectorAll('tbody tr').forEach(r=>r.hidden=!!v&&!r.textContent.toLowerCase().includes(v))}});
// scroll reveal and counters
const fmt=v=>Math.round(v).toLocaleString('en-IN');
const count=el=>{const v=+el.dataset.v;if(!isFinite(v))return;const t0=performance.now(),tick=t=>{const p=Math.min(1,(t-t0)/1200);el.textContent=fmt(v*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
if(!RM&&'IntersectionObserver' in window){const sel='section h2,section>.w>.lead,section>.w>.n,.g>*,.tw.mini,.fig,.cyc-card,.tv-in>div,.pipe,.ar article>h2,.ar article>p,.ar article>ul,.ar article>.box,.ar article>details,.ar article>.tw,.pn,.ar aside,.sbig';
const els=[...document.querySelectorAll(sel)].filter(e=>!e.closest('#tool'));
els.forEach(e=>{if(e.parentElement.classList.contains('g')){const i=[...e.parentElement.children].indexOf(e);e.style.setProperty('--d',(i%6)*.07+'s')}e.classList.add('rv')});
const io=new IntersectionObserver(en=>en.forEach(x=>{if(!x.isIntersecting)return;const t=x.target;t.classList.add('in');t.querySelectorAll('.cu2').forEach(count);io.unobserve(t);setTimeout(()=>{t.classList.remove('rv');t.style.removeProperty('--d')},1500)}),{threshold:.1,rootMargin:'0px 0px -5% 0px'});
els.forEach(e=>io.observe(e))}
})();
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.ib,.az button');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height)*2;s.className='rp';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650)});
