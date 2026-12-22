(()=>{const SKIP=['gkey','heroPic'],cfg=()=>store.get('_cfg',null),meta=()=>store.get('_t',{}),raw=store.set.bind(store);
store.set=(k,v)=>{raw(k,v);if(k[0]!='_'){const m=meta();m[k]=Date.now();raw('_t',m)}};
async function sync(){const c=cfg();if(!c)return;const m=meta(),ch={};
 const keys=new Set([...Object.keys(localStorage),'habits']);
 for(const k of keys){if(k[0]=='_'||SKIP.includes(k))continue;let v=localStorage.getItem(k);if(v==null&&k=='habits')v=JSON.stringify(habits);try{JSON.parse(v)}catch(e){continue}ch[k]=[v,m[k]||1]}
 try{const r=await fetch(c.u+'/sync',{method:'POST',headers:{'x-key':c.k},body:JSON.stringify(ch)});if(!r.ok)throw 0;
  const now=meta();let changed=0;for(const {k,v,t} of await r.json()){if(k.startsWith('tg_')||(now[k]||1)>t)continue;if(localStorage.getItem(k)!==v){localStorage.setItem(k,v);changed=1}now[k]=t}
  raw('_t',now);b.textContent='🔄 ✓';if(changed&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))location.reload()}catch(e){b.textContent='🔄 !'}}
const b=document.createElement('button');b.textContent='🔄';b.style.cssText='position:fixed;right:12px;bottom:110px;z-index:99;padding:10px 14px;border:0;background:#2457e6;color:#fff';document.body.append(b);
b.onclick=()=>{const c=cfg();if(c&&!confirm('Settings වෙනස් කරන්නද? (Cancel = දැන් sync)'))return sync();const u=prompt('Worker URL',c?.u||''),k=u&&prompt('APP_KEY');if(k){raw('_cfg',{u:u.replace(/\/$/,''),k});sync()}};
sync();setInterval(sync,30000);document.addEventListener('visibilitychange',sync)})();
