(()=>{const h=document.createElement('div');h.id='home';$('#hero').prepend(h);
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
function draw(){const now=new Date(),T=dk(now),log=store.get('hlog',{}),f=store.get('focus',{}),done=log[T]||[],
 left=Math.max(0,Math.ceil((new Date(store.get('exam','2027-08-02'))-now)/864e5)),
 wk=[...Array(7)].map((_,i)=>add(now,i-(now.getDay()+6)%7)),mins=wk.map(d=>(f[dk(d)]||{}).m||0),max=Math.max(360,...mins),
 n=habits.filter(x=>done.includes(x.id)).length;
 h.innerHTML=`<div class="hi"><img src="mascot.webp" alt=""><div><b>Hello, ${esc(store.get('name2','OSHAN dev'))}</b>${now.toDateString()}</div></div>
<div class="ch">Comeback challenge<b>දවස් ${left}</b>අද ${n}/${habits.length} ඉවරයි</div>
<div class="wk">${wk.map(d=>`<span class="${dk(d)==T?'on':''}">${d.toDateString().slice(0,3)}<br>${d.getDate()}</span>`).join('')}</div>
<div class="tl">${[['study','📚 Study log'],['marks','📈 Marks'],['focus','⏱ Focus timer'],['papers','📝 Papers']].map(([i,t])=>`<button data-go="${i}">${t}</button>`).join('')}</div>
<div class="card" style="padding:18px"><h3>මේ සතියේ පැය ${(mins.reduce((a,b)=>a+b)/60).toFixed(1)}</h3><br><div class="br">${mins.map((m,i)=>`<span><i><u style="height:${m/max*100}%"></u></i>${'MTWTFSS'[i]}<br>${(m/60).toFixed(1)}</span>`).join('')}</div></div>
<div><h3>අද වැඩ</h3><br>${habits.map(x=>`<button class="rw" data-t="${esc(x.id)}">${done.includes(x.id)?'✅':'⬜'} <span>${esc(x.t)}</span></button>`).join('')}</div>`}
h.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){tog(dk(new Date()),b.dataset.t);draw()}});
draw();document.addEventListener('click',()=>setTimeout(draw,50));
if(!store.get('_wel',0)){const w=document.createElement('div');w.id='wel';w.innerHTML='<img src="mascot.webp" alt=""><h1>ඔයාගේ comeback journey එක පටන් ගමු</h1><p>දවසින් දවස, paper එකෙන් paper එක.</p><button>පටන් ගමු</button>';document.body.append(w);w.querySelector('button').onclick=()=>{store.set('_wel',1);w.remove()}}})();
