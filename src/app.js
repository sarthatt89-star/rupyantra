(()=>{const $=s=>document.querySelector(s),B=document.body.dataset.base;
document.addEventListener('click',e=>{const b=e.target.closest('[data-back]');if(b){e.preventDefault();history.length>1&&document.referrer.startsWith(location.origin)?history.back():location.href=b.dataset.parent}});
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
})();
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.ib,.az button');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height)*2;s.className='rp';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650)});
