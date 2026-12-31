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
const day=(d=new Date)=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const add=(s,n)=>new Date(Date.parse(s)+n*864e5).toISOString().slice(0,10);
const $=id=>document.getElementById(id),V=id=>$(id).value,esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let DB={},tab='Home',sel=day(),ing=[],idb,shown,qCat='All';
const save=()=>idb.transaction('k','readwrite').objectStore('k').put(DB,'db');
function put(id,t,o){DB[id]={...o,id,t,u:Date.now()};save();render()}
function rm(id){if(confirm('Delete this record?'))put(id,DB[id].t,{del:1})}
const all=t=>Object.values(DB).filter(r=>r.t===t&&!r.del).sort((a,b)=>String(a.date).localeCompare(b.date));
const nid=p=>p+'-'+crypto.randomUUID();
const prof=()=>DB.profile||{sex:'m',act:1.375,goal:0,sleep:8};
const sum=(a,k)=>a.reduce((s,x)=>s+(+x[k]||0),0);
const mins=r=>(((t=>t[0]*60+ +t[1])(r.wake.split(':'))-(t=>t[0]*60+ +t[1])(r.bed.split(':')))+1440)%1440;
const hm=m=>`${Math.floor(m/60)}h ${Math.round(m%60)}m`;
const foods=()=>FOODS.concat(all('rc'));
const lastW=(d=day())=>all('w').filter(w=>w.date<=d).pop();
function target(){let p=prof(),w=lastW()?.kg;if(!w||!(p.h>=50)||!p.age)return 0;
 let bmr=10*w+6.25*p.h-5*p.age+(p.sex==='m'?5:-161),goal=p.age<18?Math.max(0,+p.goal):+p.goal;
 return Math.round(Math.max(bmr*p.act+goal,bmr,p.sex==='m'?1500:1200))}
function streaks(){let ok=new Set(all('st').filter(x=>x.ok).map(x=>x.date)),long=0,cur=0;
 for(let d of ok){if(ok.has(add(d,-1)))continue;let n=1;while(ok.has(add(d,n)))n++;long=Math.max(long,n)}
 let d=DB['st-'+day()]?day():add(day(),-1),start=all('ch').find(c=>!c.end)?.date;
 while(ok.has(d)&&(!start||d>=start)){cur++;d=add(d,-1)}return{cur,long,total:ok.size}}
const card=(h,c='')=>`<div class="c ${c}">${h}</div>`;
const field=(id,label,type,v='')=>`<label class="m">${label}<input id="${id}" type="${type}" value="${esc(v)}" step="any"></label>`;
const opts=(a,v)=>a.map(x=>{let[k,l]=Array.isArray(x)?x:[x,x];return`<option value="${esc(k)}" ${k==v?'selected':''}>${esc(l)}</option>`}).join('');
const row=(text,id)=>`<div class="r"><span>${text}</span><button class="s" onclick="rm('${id}')">Delete</button></div>`;
const live=id=>DB[id]&&!DB[id].del?DB[id]:null;
const bars=(vals,labels,col)=>{let m=Math.max(...vals,1);return`<div class="bars">${vals.map((v,i)=>`<div><small>${v?Math.round(v*10)/10:''}</small><i><b style="height:${v/m*100}%;background:${col}"></b></i><small>${labels[i]}</small></div>`).join('')}</div>`};
function week(){let start=add(sel,-new Date(sel).getUTCDay());return'<div class="wk">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((n,i)=>{let d=add(start,i),s=live('st-'+d);return`<div class="${d===sel?'on':''}" onclick="sel='${d}';render()">${n}<b>${+d.slice(8)}</b>${s?(s.ok?'✓':'✗'):'·'}</div>`}).join('')+'</div>'}
function calendar(){let first=sel.slice(0,8)+'01',h='<div></div>'.repeat(new Date(first).getUTCDay());
 for(let d=first;d.slice(0,7)===sel.slice(0,7);d=add(d,1)){let s=live('st-'+d);h+=`<div class="d ${s?(s.ok?'ok':'no'):''} ${d===sel?'td':''}" onclick="sel='${d}';render()">${+d.slice(8)}${s?(s.ok?' ✓':' ✗'):''}<br><small>${live('s-'+d)?'☾':''}${all('f').some(f=>f.date===d)?'●':''}${live('w-'+d)?'▲':''}</small></div>`}
 return card(`<div class="r"><button class="s" onclick="shift(-1)">‹</button><span><h2>${sel.slice(0,7)}</h2></span><button class="s" onclick="shift(1)">›</button></div><div class="cal">${h}</div>`)}
function analysis(n){let ds=[...Array(n)].map((_,i)=>add(sel,-i)),S=ds.map(d=>live('s-'+d)).filter(Boolean).map(mins),H=ds.map(d=>live('st-'+d)).filter(Boolean),F=all('f').filter(f=>ds.includes(f.date)),W=all('w').filter(w=>ds.includes(w.date)),tot=a=>a.reduce((x,y)=>x+y,0),days=new Set(F.map(f=>f.date)).size||1,c={};F.forEach(f=>c[f.name]=(c[f.name]||0)+1);
 return`<h2>Last ${n} days</h2><p>Habit: ${H.filter(x=>x.ok).length} success, ${H.filter(x=>!x.ok).length} failed<br>Sleep: ${S.length?`avg ${hm(tot(S)/S.length)}, best ${hm(Math.max(...S))}, low ${hm(Math.min(...S))}, target ${S.filter(m=>m>=prof().sleep*60).length}/${S.length}`:'no records'}<br>Food: ${Math.round(sum(F,'k')/days)} kcal/logged day<br>Top foods: ${esc(Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,3).join(', ')||'none')}<br>Weight: ${W.length?W[0].kg+' → '+W.at(-1).kg+' kg':'no records'}</p>`}
function stats(){let ds=[...Array(7)].map((_,i)=>add(sel,i-6)),lab=ds.map(d=>+d.slice(8)),S=ds.map(d=>live('s-'+d)?mins(live('s-'+d))/60:0),C=ds.map(d=>Math.round(sum(all('f').filter(f=>f.date===d),'k'))),H=[...Array(30)].map((_,i)=>live('st-'+add(sel,i-29))),W=all('w').filter(w=>w.date<=sel).slice(-8),
 lo=W.length?Math.min(...W.map(w=>w.kg)):0,hi=W.length?Math.max(...W.map(w=>w.kg)):0,r=hi-lo||1,
 step=W.length>1?176/(W.length-1):0,
 plot=W.map((w,i)=>{let x=12+i*step,y=86-((w.kg-lo)/r)*64;return`<line x1="${x}" y1="8" x2="${x}" y2="100" stroke="#c8c2e8" stroke-dasharray="4 5"/><circle cx="${x}" cy="${y}" r="${i===W.length-1?7:4.5}" fill="${i===W.length-1?'#7a68d8':'#b9b2dd'}"/>`}).join(''),
 F=all('f').filter(f=>f.date===sel),total=sum(F,'k'),cols=['#f3b94f','#62b8d8','#9b8cf0','#f08a8a'],at=0,
 donut=MAIN.map((m,i)=>{let p=total?sum(F.filter(f=>(MAIN.includes(f.meal)?f.meal:'Other')===m),'k')/total*100:0,o=`<circle cx="60" cy="60" r="46" fill="none" stroke="${cols[i]}" stroke-width="14" pathLength="100" stroke-dasharray="${p} 100" stroke-dashoffset="${-at}" transform="rotate(-90 60 60)"/>`;at+=p;return p?o:''}).join(''),
 hOk=H.filter(x=>x&&x.ok).length;
 return`<div class="two">${card(`<h2>Habit score</h2><div class="num">${hOk}<small>/30</small></div><div class="dots">${H.map(s=>`<i class="${s?(s.ok?'ok':'no'):''}"></i>`).join('')}</div><div class="stat-meta"><span>${Math.round(hOk/30*100)}% rate</span></div>`,'tint')}${card(`<h2>Weight</h2><div class="num">${W.length?W.at(-1).kg:'—'}<small> kg</small></div><svg viewBox="0 0 200 108" width="100%">${plot||'<text x="100" y="58" text-anchor="middle" fill="#6c6880" font-size="12">No entries</text>'}</svg><div class="stat-meta"><span>${W.length?`Low ${lo}`:''}</span><span>${W.length?`High ${hi}`:''}</span></div>`)}</div>`
 +card(`<h2>Calories by meal</h2><svg class="donut" viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="none" stroke="#ebe8f7" stroke-width="14"/>${donut}<text x="60" y="66" text-anchor="middle" font-size="20" font-weight="700">${Math.round(total)}</text></svg><p class="key">${MAIN.map((m,i)=>`<span style="color:${cols[i]}">●</span> ${m}`).join(' ')}</p>`)
 +card(`<h2>Sleep hours</h2>${bars(S,lab,'#9b8cf0')}`)+card(`<h2>Calorie trend</h2>${bars(C,lab,'#f08a8a')}`)+`<details class="c"><summary>Details and analysis</summary>${analysis(7)}${analysis(30)}</details>`}
const QUOTES=[['Psychology','Start so small that you cannot say no.','A tiny first step lowers resistance. Once you begin, continuing is easier. Try two minutes of the task you are avoiding.'],
['Emotional','A hard day is one page, not the whole book.','One bad day does not erase your progress. Note what happened, rest, and begin again tomorrow.'],
['Islamic','“Verily, with hardship [will be] ease.” (Quran 94:6)','Hardship and ease are paired in life. Stay patient, do your part, and keep supplicating.'],
['Psychology','Change your surroundings before blaming your willpower.','Environment beats motivation. Put good habits in sight and friction in front of distractions.'],
['Islamic','“Allah does not burden a soul beyond that it can bear.” (Quran 2:286)','Your duty is honest effort within your limits, not perfection.'],
['Emotional','Speak to yourself as you would to a friend.','Shame stalls action. Name the slip calmly and pick the next small step.'],
['Islamic','“Verily in the remembrance of Allah do hearts find rest.” (Quran 13:28)','Pause for a brief dhikr when thoughts race.'],
['Psychology','Track what you do, not only what you wish.','Visible logs turn vague goals into clear adjustments.']];
let qi=new Date().getDate()%QUOTES.length;
function quote(n=0){
 let pool=qCat==='All'?QUOTES:QUOTES.filter(x=>x[0]===qCat);
 qi=(qi+n+pool.length)%pool.length;let[t,q,d]=pool[qi];closeQ();
 let cats=['All','Psychology','Emotional','Islamic'].map(c=>`<button class="s" style="${qCat===c?'background:#232033;color:#fff':''}" onclick="qCat='${c}';qi=0;quote(0)">${c}</button>`).join('');
 document.body.insertAdjacentHTML('beforeend',`<div id="qm" onclick="if(event.target===this)closeQ()"><div class="c"><div class="r" style="flex-wrap:wrap;margin-bottom:8px">${cats}</div><span class="pill">${esc(t)}</span><h2 class="qt">${esc(q)}</h2><p class="m" style="font-size:14px;color:#3d3852">${esc(d)}</p><div class="r"><button onclick="quote(1)">Next quote</button><button class="s" onclick="closeQ()">Close</button></div></div></div>`)}
function closeQ(){document.getElementById('qm')?.remove?.()}
function shift(n){let d=new Date(sel.slice(0,8)+'01');d.setUTCMonth(d.getUTCMonth()+n);sel=d.toISOString().slice(0,10);render()}
function today(){let n=streaks().cur,done=[live('st-'+day()),live('s-'+day()),all('f').some(f=>f.date===day()),live('w-'+day())].filter(Boolean).length,h=new Date().getHours();
 return`<div class="c orbcard"><div class="orb" style="--p:${done*25}"><span>${done*25}%</span></div><div><span class="pill">Daily Pulse</span><h2>${h<12?'Good morning':h<18?'Good afternoon':'Good evening'}</h2>${done} of 4 logged today<br><span class="m">${n?'Keep your '+n+' day streak':'Start your streak today'}</span></div></div>`}
function water(){let n=live('wa-'+sel)?.n||0;return card(`<h2>💧 Water <em>${n} glasses</em></h2><div class="r"><button class="s" onclick="put('wa-${sel}','wa',{date:sel,n:${Math.max(0,n-1)}})">−</button><span class="drops">${'💧'.repeat(Math.min(n,12))}</span><button class="s" onclick="put('wa-${sel}','wa',{date:sel,n:${n+1}})">+</button></div>`)}
const badges=()=>card('<h2>Milestones</h2><div class="badges">'+[3,7,15,30,60,90].map(d=>`<div class="${streaks().long>=d?'got':''}"><b>${streaks().long>=d?'🏆':'🔒'}</b>${d} days</div>`).join('')+'</div>');
const go=t=>{tab=t;render()};
const MAIN=['Breakfast','Lunch','Dinner','Other'];
const views={
Home(){let s=live('s-'+sel),k=Math.round(sum(all('f').filter(f=>f.date===sel),'k')),w=lastW(sel),t=target(),st=streaks();
 return`<div class="hero"><span class="pill" style="background:#ffffff30;color:#fff">Momentum</span><div class="big">${st.cur} days</div>Current streak · best ${st.long}d<div class="chips"><div>Sleep<b>${s?hm(mins(s)):'—'}</b></div><div>Calories<b>${k}${t?' / '+t:''}</b></div><div>Weight<b>${w?w.kg+' kg':'—'}</b></div></div></div>`+today()+week()+stats()+calendar()},
Days(){let c=all('ch').find(x=>!x.end),x=streaks();
 return`<div class="hero">${esc(c?.name||'No challenge yet')}<div class="big">${c?Math.max(0,Math.floor((Date.parse(day())-Date.parse(c.date))/864e5)+1):0} days</div>elapsed · confirmed ${x.cur} · longest ${x.long} · total ${x.total}</div>`+week()+badges()+(sel<=day()?card(`<h2>How was ${sel}?</h2><div class="r"><button onclick="put('st-${sel}','st',{date:sel,ok:1})">✓ Success</button><button class="s" onclick="put('st-${sel}','st',{date:sel,ok:0})">✗ Failed</button></div>`):'')+card(`<h2>Challenge</h2>${field('cn','Name','text',c?.name||'My challenge')}${field('cd','Start date','date',c?.date||day())}<button class="sv" onclick="put('${c?.id||nid('ch')}','ch',{name:V('cn'),date:V('cd')})">Save challenge</button>${c?`<button class="s sv" onclick="if(confirm('Reset? History is kept.'))put('${c.id}','ch',{...DB['${c.id}'],end:day()})">Reset challenge</button>`:''}`)+card('<h2>Past challenges</h2>'+all('ch').filter(x=>x.end).map(x=>`<p>${esc(x.name)}: ${x.date} to ${x.end}</p>`).join(''))},
Sleep(){let s=live('s-'+sel)||{},m=s.bed?mins(s):0,hr=new Date().getHours(),night=hr<6||hr>=18;
 return`<div class="sky ${night?'night':''}"><i></i><span>${night?'✦　✧　　✦':'☁　　☁'}</span><div class="big">${m?Math.round(m/prof().sleep/.6)+'%':'—'}</div>${m?hm(m)+' slept':'No record yet'}<br><small>${night?'Good night':'Good day'}</small></div>`+week()+card(`<h2>Sleep on ${sel}</h2>${field('bed','Slept at','time',s.bed)}${field('wake','Woke at','time',s.wake)}<label class="m">Quality<select id="q">${opts([['','Not rated'],'Good','Okay','Poor'],s.q)}</select></label>${field('note','Notes','text',s.note)}<button class="sv" onclick="V('bed')&&V('wake')&&put('s-'+sel,'s',{date:sel,bed:V('bed'),wake:V('wake'),q:V('q'),note:V('note')})">Save sleep</button>${s.bed?row(hm(m),s.id):''}`)},
Food(){let F=all('f').filter(f=>f.date===sel),o=foods().map((f,i)=>[i,f.name]),t=target(),k=Math.round(sum(F,'k'));
 return`<div class="hero">Calories on ${sel}<div class="big">${k}</div>${t?(t-k)+' left of '+t:'Set up Profile for a target'}</div><datalist id="list">${foods().map(f=>`<option value="${esc(f.name)}">`).join('')}</datalist>`+water()
 +MAIN.map((m,i)=>{let a=F.filter(f=>(MAIN.includes(f.meal)?f.meal:'Other')===m);return card(`<h2>${['🌅','☀️','🌙','🍵'][i]} ${m} <em>${Math.round(sum(a,'k'))} kcal</em></h2>${a.map(f=>row(`${esc(f.name)}, <u onclick="edit('${f.id}')">${Math.round(f.k)} kcal</u>`,f.id)).join('')}<input id="n${i}" list="list" placeholder="Food name"><div class="r"><input id="k${i}" type="number" placeholder="Calories"><input id="g${i}" type="number" placeholder="Grams (optional)"></div><button class="sv" onclick="eat(${i})">Save to ${m}</button>`)}).join('')
 +`<details class="c" ${ing.length?'open':''}><summary>Homemade recipe</summary><select id="ri">${opts(o)}</select>${field('rg','Ingredient grams','number')}<button class="s sv" onclick="let f=foods()[V('ri')],g=+V('rg');if(g>0){ing.push({...f,g});render()}">Add ingredient</button><p>${ing.map(i=>esc(i.name)+' '+i.g+' g').join('<br>')}</p>${field('rn','Recipe name','text')}${field('rs','Servings','number',4)}<button class="sv" onclick="recipe()">Save recipe</button>${all('rc').map(r=>row(`${esc(r.name)}: ${Math.round(r.k*r.s/100)} kcal a serving`,r.id)).join('')}</details>`},
Profile(){let p=prof(),w=lastW(),cm=p.h>=50?p.h:0,inch=cm?Math.round(cm/2.54):65,d=w&&p.tw?+(p.tw-w.kg).toFixed(1):null,sec=(t,h)=>`<details class="c"><summary>${t}</summary>${h}</details>`;
 return card(`<h2>👤 My profile</h2><p>BMI ${w&&cm?(w.kg/(cm/100)**2).toFixed(1):'— (save height and weight)'}${d?`<br>${Math.abs(d)} kg to ${d>0?'gain':'lose'}`:''}</p><p class="m">Estimates, not medical advice.</p>`)
 +sec('Weight',`${field('kg','Weight on '+sel+' (kg)','number',live('w-'+sel)?.kg)}<button class="sv" onclick="+V('kg')>0&&put('w-'+sel,'w',{date:sel,kg:+V('kg')})">Save weight</button>${all('w').slice(-10).reverse().map(x=>row(`${x.date}: ${x.kg} kg`,x.id)).join('')}`)
 +sec('Body and goals',`${field('age','Age','number',p.age)}<select id="sex">${opts([['m','Male'],['f','Female']],p.sex)}</select><label class="m">Height (feet & inches)<select id="ht">${opts([...Array(37)].map((_,i)=>[48+i,Math.floor((48+i)/12)+' feet '+(48+i)%12+' inch']),inch)}</select></label>${field('tw','Target weight (kg)','number',p.tw)}<select id="act">${opts([[1.2,'Sedentary'],[1.375,'Lightly active'],[1.55,'Moderately active'],[1.725,'Very active']],p.act)}</select><select id="goal">${opts([[-400,'Lose slowly'],[0,'Maintain'],[300,'Gain slowly']],p.goal)}</select>${field('sl','Sleep target (hours)','number',p.sleep)}<button class="sv" onclick="put('profile','p',{age:+V('age'),sex:V('sex'),h:Math.round(+V('ht')*2.54),tw:+V('tw'),act:+V('act'),goal:+V('goal'),sleep:+V('sl')||8})">Save profile</button>`)
 +card(`<h2>Google Drive</h2><p class="m">Tap Save, choose Drive, pick or create a folder. Last shared: ${localStorage.last||'never'}</p><button onclick="toDrive()">Save to Drive</button><label class="m">Restore: pick a saved file<input type="file" accept=".txt,.json" onchange="this.files[0].text().then(restore)"></label>`)
 +sec('More',`<button class="s" onclick="clearAll()">Clear all data</button>`)}};
function eat(i){let name=V('n'+i).trim(),k=+V('k'+i),g=+V('g'+i)||0;if(!name||!V('k'+i)||k<0)return alert('Enter food name and calories.');let f=foods().find(x=>x.name===name)||{};put(nid('f'),'f',{date:sel,meal:MAIN[i],name,g,k,p:(f.p||0)*g/100,c:(f.c||0)*g/100,f:(f.f||0)*g/100})}
function edit(id){let v=prompt('Calories',Math.round(DB[id].k));if(v!==null&&v!==''&&+v>=0)put(id,'f',{...DB[id],k:+v})}
function recipe(){let n=+V('rs'),name=V('rn'),W=sum(ing,'g');if(!ing.length||!name||!(n>0))return alert('Add ingredients, name and servings.');let per=k=>ing.reduce((s,i)=>s+i[k]*i.g,0)/W,o={name,k:per('k'),p:per('p'),c:per('c'),f:per('f'),s:Math.round(W/n)};ing=[];put(nid('rc'),'rc',o)}
async function toDrive(){let f=new File([JSON.stringify({app:'CHLNG',records:DB})],`chlng-backup-${day()}.txt`,{type:'text/plain'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});localStorage.last=day();render()}catch(e){if(e.name!=='AbortError')backup()}}else backup()}
function file(name,text){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text]));a.download=name;a.click()}
const backup=()=>file(`chlng-backup-${day()}.json`,JSON.stringify({app:'CHLNG',records:DB}));
function restore(text){let d;try{d=JSON.parse(text)}catch{}if(d?.app!=='CHLNG'||!d.records)return alert('Not a CHLNG backup.');if(!confirm('Replace current records? A safety copy downloads first.'))return;backup();let now=Date.now();for(let id in DB)if(!d.records[id])DB[id]={...DB[id],del:1,u:now};for(let id in d.records)DB[id]={...d.records[id],u:now};save();render()}
function clearAll(){if(prompt('Type DELETE to erase all records. Drive backups stay.')==='DELETE'){for(let id in DB)DB[id]={id,t:DB[id].t,del:1,u:Date.now()};save();render()}}
function render(){let m=$('app');m.className=shown===tab?'':'in';shown=tab;
 m.innerHTML=`<header><h1>${tab==='Home'?'CHLNG':{Days:'Day Count',Sleep:'Sleep',Food:'Nutrition',Profile:'Profile'}[tab]}</h1><div class="r">${sel!==day()?`<button class="s" onclick="sel=day();render()">Today</button>`:''}<button class="qbtn" aria-label="Quotes" onclick="quote()">❝</button></div></header>`+views[tab]();
 $('nav').innerHTML=[['Home','🏠','Home'],['Days','🔥','Days'],['Sleep','🌙','Sleep'],['Food','🍛','Food'],['Profile','👤','Profile']].map(([k,i,l])=>`<button class="${k===tab?'on':''}" onclick="go('${k}')"><b>${i}</b>${l}</button>`).join('')}
for(let e of['input','change'])document.addEventListener?.(e,x=>x.target.closest('.c')?.classList.add('dirty'));
const open_=indexedDB.open('chlng',1);open_.onupgradeneeded=()=>open_.result.createObjectStore('k');
open_.onsuccess=()=>{idb=open_.result;let g=idb.transaction('k').objectStore('k').get('db');g.onsuccess=()=>{DB=g.result||{};render()}};
navigator.serviceWorker?.register('sw.js');navigator.storage?.persist?.();
