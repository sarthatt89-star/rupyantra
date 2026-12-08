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
// tools
const T={depr:{f:[['cost','Cost of asset',100000],['scrap','Scrap value',10000],['life','Useful life (years)',5],['rate','WDV rate (%)',20]],sel:['method','Method',['Straight Line (SLM)','Written Down Value (WDV)']],
run(v,m){const{cost,scrap,life,rate}=v;if(!(cost>0))return'Enter a cost greater than 0.';if(scrap<0||scrap>=cost)return'Scrap value must be 0 or more, and less than cost.';if(!Number.isInteger(life)||life<1||life>50)return'Life must be a whole number from 1 to 50.';if(m==1&&!(rate>0&&rate<=100))return'WDV rate must be between 1 and 100.';
let bv=cost,rows=[];for(let y=1;y<=life;y++){const d=m==0?(cost-scrap)/life:bv*rate/100;rows.push([y,bv,d,bv-d]);bv-=d}return{head:['Year','Opening value','Depreciation','Closing value'],rows,note:m==0?`Yearly depreciation = (${n(cost)} − ${n(scrap)}) ÷ ${life} = ${n(rows[0][2])}`:`Each year = opening book value × ${rate}%.`}}}};
const n=v=>Math.round(v*100)/100===Math.round(v)?Math.round(v).toLocaleString('en-IN'):v.toLocaleString('en-IN',{maximumFractionDigits:2});
const box=$('#tool');if(box&&T[box.dataset.tool]){const t=T[box.dataset.tool];
box.innerHTML='<div class="inp">'+t.f.map(x=>`<label>${x[1]}<input id="t_${x[0]}" type="number" step="any" value="${x[2]}"></label>`).join('')+`<label>${t.sel[1]}<select id="t_m">${t.sel[2].map((o,i)=>`<option value="${i}">${o}</option>`).join('')}</select></label></div><div class="tb"><button class="btn" id="t_go">Calculate</button><button class="btn o" id="t_rs">Reset</button><button class="btn o" id="t_pr">Print</button></div><div id="t_out" aria-live="polite"></div>`;
const run=()=>{const v={};t.f.forEach(x=>v[x[0]]=parseFloat($('#t_'+x[0]).value));const r=t.run(v,+$('#t_m').value),o=$('#t_out');
if(typeof r=='string'||Object.values(v).some(Number.isNaN)){o.innerHTML=`<div class="box err">${typeof r=='string'?r:'Please fill every field with a number.'}</div>`;return}
const tot=r.rows.reduce((a,x)=>a+x[2],0);o.innerHTML=`<div class="tw"><table><thead><tr>${r.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${r.rows.map(x=>`<tr><td>${x[0]}</td><td class="r">${n(x[1])}</td><td class="r">${n(x[2])}</td><td class="r">${n(x[3])}</td></tr>`).join('')}<tr class="tot"><td colspan="2">Total depreciation</td><td class="r">${n(tot)}</td><td></td></tr></tbody></table></div><div class="box"><b>How this was calculated:</b> ${r.note}</div>`};
$('#t_go').onclick=run;$('#t_rs').onclick=()=>{t.f.forEach(x=>$('#t_'+x[0]).value=x[2]);$('#t_m').value=0;$('#t_out').innerHTML=''};$('#t_pr').onclick=()=>print();box.querySelectorAll('input').forEach(i=>i.onkeydown=e=>e.key=='Enter'&&run());run()}
})();
