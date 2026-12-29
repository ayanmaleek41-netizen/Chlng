// name,kcal,protein,carb,fat per 100g,serving g. ESTIMATES: check against the Bangladesh FCT (FCTB)
const FOODS=`Rice (cooked),130,2.7,28,0.3,150
Brown rice (cooked),120,2.6,25,1,150
Khichuri,140,4.5,21,4,250
Polao,180,3.5,28,6,200
Chicken biryani,190,8,23,7,300
Roti,265,8,50,3,40
Paratha (oil fried),320,7,45,13,70
Chira (dry),355,7,77,1,50
Muri,380,7,85,1,30
Bread,265,9,49,3,30
Dal (thin),60,3.5,8,1.5,150
Mixed vegetable curry,80,2,9,4,100
Leafy shak bhaji,75,3,6,4.5,80
Potato bhorta,120,2,17,5,80
Begun bhaji,140,1.5,8,12,80
Lau (boiled),17,0.6,4,0.1,100
Potol (boiled),22,2,3,0.3,100
Rui curry,140,15,3,8,100
Ilish curry,240,17,2,18,100
Tilapia curry,130,17,3,6,100
Pangas curry,170,13,3,12,100
Small fish curry,140,14,4,8,80
Chingri curry,130,16,4,6,100
Chicken curry,180,18,3,11,100
Beef curry,250,22,4,16,100
Mutton curry,260,20,3,19,100
Egg (boiled),150,12.5,1,10.5,50
Egg (fried),200,13,1,16,55
Marie biscuit,440,8,76,11,18
Chanachur,540,15,45,33,30
Singara,310,6,35,16,60
Samosa,300,7,30,17,40
Puri,370,7,45,18,30
Beguni,250,5,22,16,40
Milk tea with sugar,50,1.2,8,1.4,150
Black tea (no sugar),1,0,0.2,0,150
Milk (whole),63,3.2,4.8,3.4,200
Soft drink,42,0,10.6,0,250
Banana,90,1.1,23,0.3,100
Mango,60,0.8,15,0.4,150
Guava,68,2.6,14,1,120
Jackfruit,95,1.7,23,0.6,100
Cooking oil,884,0,0,100,5`.split('\n').map(l=>{let[n,k,p,c,f,s]=l.split(',');return{name:n,k:+k,p:+p,c:+c,f:+f,s:+s}});
const MEALS=['Breakfast','Morning Nasta','Lunch','Evening Nasta','Dinner','Other'];
const day=(d=new Date)=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const add=(s,n)=>new Date(Date.parse(s)+n*864e5).toISOString().slice(0,10);
const $=id=>document.getElementById(id),V=id=>$(id).value,esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let DB={},tab='Home',sel=day(),ing=[],token,msg='Not connected',idb;
const save=()=>idb.transaction('k','readwrite').objectStore('k').put(DB,'db');
function put(id,t,o){DB[id]={...o,id,t,u:Date.now()};save();render();later()}
function rm(id){if(confirm('Delete this record?'))put(id,DB[id].t,{del:1})}
const all=t=>Object.values(DB).filter(r=>r.t===t&&!r.del).sort((a,b)=>String(a.date).localeCompare(b.date));
const nid=p=>p+'-'+crypto.randomUUID();
const prof=()=>DB.profile||{sex:'m',act:1.375,goal:0,sleep:8};
const sum=(a,k)=>a.reduce((s,x)=>s+(+x[k]||0),0);
const mins=r=>(((t=>t[0]*60+ +t[1])(r.wake.split(':'))-(t=>t[0]*60+ +t[1])(r.bed.split(':')))+1440)%1440;
const hm=m=>`${Math.floor(m/60)}h ${Math.round(m%60)}m`;
const foods=()=>FOODS.concat(all('rc'));
const lastW=(d=day())=>all('w').filter(w=>w.date<=d).pop();
function target(){let p=prof(),w=lastW()?.kg;if(!w||!p.h||!p.age)return 0;
 let bmr=10*w+6.25*p.h-5*p.age+(p.sex==='m'?5:-161),goal=p.age<18?Math.max(0,+p.goal):+p.goal;
 return Math.round(Math.max(bmr*p.act+goal,bmr,p.sex==='m'?1500:1200))}
function streaks(){let ok=new Set(all('st').filter(x=>x.ok).map(x=>x.date)),long=0,cur=0;
 for(let d of ok){if(ok.has(add(d,-1)))continue;let n=1;while(ok.has(add(d,n)))n++;long=Math.max(long,n)}
 let d=DB['st-'+day()]?day():add(day(),-1),start=all('ch').find(c=>!c.end)?.date;
 while(ok.has(d)&&(!start||d>=start)){cur++;d=add(d,-1)}return{cur,long,total:ok.size}}
const card=h=>`<div class="c">${h}</div>`,bar=(v,m)=>`<progress max="${m||1}" value="${m?v:0}"></progress>`;
const field=(id,label,type,v='')=>`<label class="m">${label}<input id="${id}" type="${type}" value="${esc(v)}" step="any"></label>`;
const opts=(a,v)=>a.map(x=>{let[k,l]=Array.isArray(x)?x:[x,x];return`<option value="${esc(k)}" ${k==v?'selected':''}>${esc(l)}</option>`}).join('');
const row=(text,id)=>`<div class="r"><span>${text}</span><button class="s" onclick="rm('${id}')">Delete</button></div>`;
const graph=a=>{if(a.length<2)return'<p class="m">Add 2+ entries to see a graph.</p>';let lo=Math.min(...a),r=Math.max(...a)-lo||1;return`<svg viewBox="0 0 300 70"><polyline fill="none" stroke="#5BC0BE" stroke-width="2" points="${a.map((v,i)=>i*300/(a.length-1)+','+(65-(v-lo)/r*60))}"/></svg>`};
function calendar(){let first=sel.slice(0,8)+'01',pad=new Date(first).getUTCDay(),h='';
 for(let i=0;i<pad;i++)h+='<div></div>';
 for(let d=first;d.slice(0,7)===sel.slice(0,7);d=add(d,1)){let s=DB['st-'+d],marks=(DB['s-'+d]&&!DB['s-'+d].del?'☾':'')+(all('f').some(f=>f.date===d)?'●':'')+(DB['w-'+d]&&!DB['w-'+d].del?'▲':'');
  h+=`<div class="d ${s&&!s.del?(s.ok?'ok':'no'):''} ${d===day()?'td':''} ${d===sel?'sel':''}" onclick="sel='${d}';render()">${+d.slice(8)}${s&&!s.del?(s.ok?' ✓':' ✗'):''}<br>${marks}</div>`}
 return card(`<h2>${sel.slice(0,7)}</h2><div class="cal">${h}</div><p class="m">✓ success ✗ failed ☾ sleep ● food ▲ weight</p>`)}
function report(n){let from=add(day(),1-n),inr=r=>r.date>=from&&r.date<=day(),S=all('s').filter(inr),F=all('f').filter(inr),W=all('w').filter(inr),H=all('st').filter(inr),m=S.map(mins),days=new Set(F.map(f=>f.date)).size||1,c={};
 F.forEach(f=>c[f.name]=(c[f.name]||0)+1);
 let avg=m.length?m.reduce((a,b)=>a+b)/m.length:0,sd=m.length?Math.sqrt(m.reduce((a,b)=>a+(b-avg)**2,0)/m.length):0,goal=prof().sleep*60;
 return card(`<h2>Last ${n} days</h2>Habit: ${H.filter(x=>x.ok).length} success, ${H.filter(x=>!x.ok).length} failed<br>Sleep: ${m.length?`average ${hm(avg)}, longest ${hm(Math.max(...m))}, shortest ${hm(Math.min(...m))}, varies ±${hm(sd)}, target met ${m.filter(x=>x>=goal).length}/${m.length}, average shortfall ${hm(Math.max(0,goal-avg))}`:'no records'}${graph(m)}Nutrition (logged days): ${Math.round(sum(F,'k')/days)} kcal, ${Math.round(sum(F,'p')/days)} g protein a day<br><span class="m">Most eaten: ${esc(Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,3).join(', ')||'none')}</span><br>Weight: ${W.length?`${W[0].kg} → ${W.at(-1).kg} kg, average ${(sum(W,'kg')/W.length).toFixed(1)}`:'no records'}${graph(W.map(w=>+w.kg))}`)}
const ring=(r,v,col)=>{let L=2*Math.PI*r,x=Math.max(0,Math.min(1,v||0));return`<circle cx="100" cy="100" r="${r}" fill="none" stroke="#252e29" stroke-width="16"/>`+(x?`<circle cx="100" cy="100" r="${r}" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${x*L} ${L}" transform="rotate(-90 100 100)"/>`:'')};
const rings=(a,mid='')=>`<svg class="ring" style="height:220px" viewBox="0 0 200 200">${a.map(([v,c],i)=>ring(88-i*22,v,c)).join('')}<text x="100" y="108" text-anchor="middle" fill="#f1f5ee" font-size="22" font-weight="700">${mid}</text></svg>`;
function week(){let start=add(sel,-new Date(sel).getUTCDay());return'<div class="wk">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((n,i)=>{let d=add(start,i),s=DB['st-'+d];return`<div class="${d===sel?'sel':''}" onclick="sel='${d}';render()">${n}<b>${+d.slice(8)}</b>${s&&!s.del?(s.ok?'✓':'✗'):'·'}</div>`}).join('')+'</div>'}
const views={
Home(){let s=DB['s-'+sel],F=all('f').filter(f=>f.date===sel),k=Math.round(sum(F,'k')),t=target(),w=lastW(sel),p=prof(),sm=s&&!s.del?mins(s):0,n=streaks().cur;
 return week()+card(`<h2>Today's rings</h2>${rings([[sm/(p.sleep*60),'#b9e3da'],[t?k/t:0,'#e6e39b'],[n/30,'#dcc4f2']])}<div class="tri"><div><b>${sm?hm(sm):'—'}</b><span style="color:#b9e3da">● Sleep</span></div><div><b>${k}</b><span style="color:#e6e39b">● Calories</span></div><div><b>${n}</b><span style="color:#dcc4f2">● Streak (of 30)</span></div></div>`)+`<div class="two">${card(`<span class="m">Weight</span><div class="big" style="font-size:30px">${w?w.kg:'—'}</div><span class="m">${p.tw?'Target '+p.tw+' kg':'kg'}</span>`)}${card(`<span class="m">Calorie target</span><div class="big" style="font-size:30px">${t||'—'}</div><span class="m">${t?t-k+' left':'Set up Profile'}</span>`)}</div>`+calendar()+report(7)+report(30)},
Days(){let c=all('ch').find(x=>!x.end),x=streaks();
 return card(`<h2>${esc(c?.name||'Start a challenge')}</h2>${c?`<div class="big">${Math.max(0,(Date.parse(day())-Date.parse(c.date))/864e5+1)}</div><span class="m">elapsed days since ${c.date}</span>`:''}<p>Current ${x.cur}, longest ${x.long}, total successful ${x.total}</p>${field('cn','Name','text',c?.name||'My challenge')}${field('cd','Start date','date',c?.date||day())}<button onclick="put('${c?.id||nid('ch')}','ch',{name:V('cn'),date:V('cd')})">Save challenge</button>${c?`<button class="s" onclick="if(confirm('Reset? History is kept.'))put('${c.id}','ch',{...DB['${c.id}'],end:day()})">Reset challenge</button>`:''}`)+(sel<=day()?card(`<h2>How was ${sel}?</h2><button onclick="put('st-${sel}','st',{date:sel,ok:1})">✓ Successful</button><button class="s" onclick="put('st-${sel}','st',{date:sel,ok:0})">✗ Failed</button>`):'')+card('<h2>Past challenges</h2>'+all('ch').filter(x=>x.end).map(x=>`<p>${esc(x.name)}: ${x.date} to ${x.end}</p>`).join(''))},
Sleep(){let s=DB['s-'+sel];s=s&&!s.del?s:{};
 let m=s.bed?mins(s):0,g=prof().sleep*60;
 return week()+card(`<h2>Sleep overview</h2>${rings([[m/g,'#b9e3da']],m?Math.round(m/g*100)+'% of goal':'No record')}<div class="tri"><div><b>${m?hm(m):'—'}</b><span>Slept</span></div><div><b>${s.bed||'—'}</b><span>Bedtime</span></div><div><b>${s.wake||'—'}</b><span>Woke</span></div></div>`)+card(`<h2>Sleep on ${sel}</h2>${field('bed','Slept at','time',s.bed)}${field('wake','Woke at','time',s.wake)}<label class="m">Quality<select id="q">${opts([['','Not rated'],'Good','Okay','Poor'],s.q)}</select></label>${field('note','Notes','text',s.note)}<button onclick="V('bed')&&V('wake')&&put('s-'+sel,'s',{date:sel,bed:V('bed'),wake:V('wake'),q:V('q'),note:V('note')})">Save sleep</button>${s.bed?row(hm(mins(s)),s.id):''}`)+report(7)},
Food(){let F=all('f').filter(f=>f.date===sel),t=target(),k=Math.round(sum(F,'k')),o=foods().map((f,i)=>[i,f.name]);
 return card(`<h2>${k} kcal${t?`, ${t-k} left`:''}</h2><span class="m">Protein ${Math.round(sum(F,'p'))} g, carbs ${Math.round(sum(F,'c'))} g, fat ${Math.round(sum(F,'f'))} g</span>`)+card(`<select id="meal">${opts(MEALS)}</select><select id="fd" onchange="$('g').value=foods()[this.value].s">${opts(o)}</select>${field('g','Grams','number',150)}<button onclick="eat()">Add food</button><p class="m">Food values are unverified estimates.</p>`)+MEALS.map(m=>{let a=F.filter(f=>f.meal===m);return a.length?card(`<h2>${m}: ${Math.round(sum(a,'k'))} kcal</h2>`+a.map(f=>row(`${esc(f.name)}, <u onclick="edit('${f.id}')">${f.g} g</u>, ${Math.round(f.k)} kcal`,f.id)).join('')):''}).join('')
 +card(`<h2>Homemade recipe</h2><select id="ri">${opts(o)}</select>${field('rg','Raw or ingredient grams','number')}<button class="s" onclick="let f=foods()[V('ri')],g=+V('rg');if(g>0){ing.push({...f,g});render()}">Add ingredient</button><p>${ing.map(i=>esc(i.name)+' '+i.g+' g').join('<br>')}</p>${field('rn','Recipe name','text')}${field('rs','Servings','number',4)}${field('rw','Cooked weight in grams (optional)','number')}<button onclick="recipe()">Save recipe</button><p class="m">Rice and curry entries are already cooked. Use them in recipes only if that matches what you add.</p>`+all('rc').map(r=>row(`${esc(r.name)}: ${Math.round(r.k*r.s/100)} kcal a serving`,r.id)).join(''))},
Profile(){let p=prof(),w=lastW(),bmi=w&&p.h?(w.kg/(p.h/100)**2).toFixed(1):'—';
 return card(`<h2>Weight on ${sel}</h2>${field('kg','kg','number',DB['w-'+sel]?.kg)}<button onclick="+V('kg')>0&&put('w-'+sel,'w',{date:sel,kg:+V('kg')})">Save weight</button><p>BMI ${bmi}${w&&p.tw?`, ${(w.kg-p.tw).toFixed(1)} kg from target`:''}</p>${all('w').slice(-10).reverse().map(x=>row(`${x.date}: ${x.kg} kg`,x.id)).join('')}`)
 +card(`<h2>Profile</h2>${field('age','Age','number',p.age)}<select id="sex">${opts([['m','Male'],['f','Female']],p.sex)}</select>${field('h','Height (cm)','number',p.h)}${field('tw','Target weight (kg)','number',p.tw)}<select id="act">${opts([[1.2,'Sedentary'],[1.375,'Lightly active'],[1.55,'Moderately active'],[1.725,'Very active']],p.act)}</select><select id="goal">${opts([[-400,'Lose slowly'],[0,'Maintain'],[300,'Gain slowly']],p.goal)}</select>${field('sl','Sleep target (hours)','number',p.sleep)}<button onclick="put('profile','p',{age:+V('age'),sex:V('sex'),h:+V('h'),tw:+V('tw'),act:+V('act'),goal:+V('goal'),sleep:+V('sl')||8})">Save profile</button><p class="m">BMI and calories are estimates, not medical advice.</p>`)
 +card(`<h2>Google Drive</h2><p class="m">${esc(msg)}<br>Last sync: ${localStorage.last||'never'}</p>${field('cid','OAuth client ID','text',localStorage.cid)}<button onclick="connect()">Connect Google Drive</button><button class="s" onclick="sync()">Sync now</button> <button class="s" onclick="disconnect()">Disconnect</button> <button class="s" onclick="history_()">Restore from Drive</button><div id="hist"></div>`)
 +card(`<h2>Backup</h2><button onclick="backup()">Download full backup</button><label class="m">Restore from file<input type="file" accept=".json" onchange="this.files[0].text().then(restore)"></label><button class="s" onclick="csv('f')">Food CSV</button> <button class="s" onclick="csv('s')">Sleep CSV</button> <button class="s" onclick="csv('w')">Weight CSV</button> <button class="s" onclick="clearAll()">Clear all data</button>`)}};
function eat(){let f=foods()[V('fd')],g=+V('g');if(g>0)put(nid('f'),'f',{date:sel,meal:V('meal'),name:f.name,g,k:f.k*g/100,p:f.p*g/100,c:f.c*g/100,f:f.f*g/100})}
function edit(id){let r=DB[id],g=+prompt('Grams',r.g);if(g>0){let x=g/r.g;put(id,'f',{...r,g,k:r.k*x,p:r.p*x,c:r.c*x,f:r.f*x})}}
function recipe(){let n=+V('rs'),name=V('rn'),W=+V('rw')||sum(ing,'g');if(!ing.length||!name||!(n>0))return alert('Add ingredients, name and servings.');let per=k=>ing.reduce((s,i)=>s+i[k]*i.g,0)/W,o={name,k:per('k'),p:per('p'),c:per('c'),f:per('f'),s:Math.round(W/n)};ing=[];put(nid('rc'),'rc',o)}
function file(name,text){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text]));a.download=name;a.click()}
const backup=()=>file(`chlng-backup-${day()}.json`,JSON.stringify({app:'CHLNG',records:DB}));
function csv(t){let a=all(t),keys=[...new Set(a.flatMap(Object.keys))];file(`chlng-${t}.csv`,[keys.join()].concat(a.map(r=>keys.map(k=>`"${String(r[k]??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')}"`).join())).join('\n'))}
function restore(text){let d;try{d=JSON.parse(text)}catch{}if(d?.app!=='CHLNG'||!d.records)return alert('Not a CHLNG backup.');if(!confirm('Replace current records? A safety copy downloads first.'))return;backup();let now=Date.now();for(let id in DB)if(!d.records[id])DB[id]={...DB[id],del:1,u:now};for(let id in d.records)DB[id]={...d.records[id],u:now};save();render();later()}
function clearAll(){if(prompt('Type DELETE to erase all records. Drive backups stay.')==='DELETE'){for(let id in DB)DB[id]={id,t:DB[id].t,del:1,u:Date.now()};save();render();later()}}
// Google Drive (drive.file scope: only files this app made)
const API='https://www.googleapis.com/';
async function api(path,o={}){let r=await fetch(API+path,{...o,headers:{Authorization:'Bearer '+token,...o.headers}});if(!r.ok){if(r.status===401)token=0;throw Error('Drive error '+r.status)}return r.json()}
const find=q=>api('drive/v3/files?orderBy=name desc&fields=files(id,name)&q='+encodeURIComponent(q+' and trashed=false')).then(r=>r.files);
const make=(name,parent,mimeType)=>api('drive/v3/files',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,mimeType,parents:parent?[parent]:undefined})});
const folder=async(n,p='root')=>((await find(`name='${n}' and '${p}' in parents`))[0]||await make(n,p,'application/vnd.google-apps.folder')).id;
async function write(name,parent,data){let f=(await find(`name='${name}' and '${parent}' in parents`))[0]||await make(name,parent,'application/json');await api(`upload/drive/v3/files/${f.id}?uploadType=media`,{method:'PATCH',body:JSON.stringify({app:'CHLNG',records:data})})}
function connect(){let id=V('cid').trim();if(!id)return alert('Paste your OAuth client ID first.');if(!window.google)return alert('Google sign-in did not load. Go online and reopen.');localStorage.cid=id;
 google.accounts.oauth2.initTokenClient({client_id:id,scope:'https://www.googleapis.com/auth/drive.file',callback:async r=>{if(!r.access_token)return say('Authorization failed');token=r.access_token;try{let a=await api('drive/v3/about?fields=user');localStorage.email=a.user.emailAddress;await sync()}catch(e){say(e.message)}}}).requestAccessToken()}
function disconnect(){if(token&&window.google)google.accounts.oauth2.revoke(token);token=0;delete localStorage.email;say('Disconnected')}
function say(t){msg=t;if(tab==='Profile')render()}
let busy,timer;const later=()=>{clearTimeout(timer);timer=setTimeout(sync,3000)};
async function sync(){if(!token)return say(localStorage.email?'Changes saved on phone. Tap Connect to sync.':'Not connected');if(busy||!navigator.onLine)return later();busy=1;say('Syncing…');
 try{let root=await folder('CHLNG'),bk=await folder('Backups',root),f=(await find(`name='chlng-data.json' and '${root}' in parents`))[0],since=+localStorage.ts||0,lost=[];
  if(f){let R=(await api(`drive/v3/files/${f.id}?alt=media`)).records||{};for(let id in R){let l=DB[id],r=R[id];if(l&&l.u!==r.u&&l.u>since&&r.u>since)lost.push(l.u>r.u?r:l);if(!l||r.u>l.u)DB[id]=r}save()}
  if(lost.length)await write(`conflict-${Date.now()}.json`,bk,lost);
  const started=Date.now();await write('chlng-data.json',root,DB);await write(`backup-${day()}.json`,bk,DB);
  localStorage.ts=started;localStorage.last=new Date().toLocaleString();say('Synced: '+localStorage.email)}catch(e){say('Sync failed: '+e.message)}busy=0;if(document.activeElement?.tagName!=="INPUT")render()}
async function history_(){if(!token)return alert('Connect first.');try{let root=await folder('CHLNG'),a=await find(`'${await folder('Backups',root)}' in parents and name contains 'backup-'`);$('hist').innerHTML=a.map(f=>`<button class="s" onclick="api('drive/v3/files/${f.id}?alt=media').then(d=>restore(JSON.stringify(d)))">${esc(f.name)}</button>`).join('')||'No backups yet.'}catch(e){alert(e.message)}}
function render(){$('app').innerHTML=`<h1>CHLNG</h1><div class="m">Track your days. Understand your body. Improve yourself.</div><input type="date" value="${sel}" onchange="sel=this.value||day();render()">`+views[tab]();
 $('nav').innerHTML=[['Home','Home'],['Days','Day Count'],['Sleep','Sleep'],['Food','Nutrition'],['Profile','Profile']].map(([k,l])=>`<button class="${k===tab?'on':''}" onclick="tab='${k}';render()">${l}</button>`).join('')}
const open_=indexedDB.open('chlng',1);open_.onupgradeneeded=()=>open_.result.createObjectStore('k');
open_.onsuccess=()=>{idb=open_.result;let g=idb.transaction('k').objectStore('k').get('db');g.onsuccess=()=>{DB=g.result||{};render()}};
addEventListener('online',sync);setInterval(()=>token&&sync(),3e5);
navigator.serviceWorker?.register('sw.js');navigator.storage?.persist?.();
let s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';document.head.append(s);
