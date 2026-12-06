const $=s=>document.querySelector(s),app=$('#app');
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const CATS=['IO Games','Racing','Driving','Action','Arcade','Multiplayer','Puzzle','Sport','Geschicklichkeit','Abenteuer','Strategie','Simulation','2 Player Games','Casual Games'];
let stop;const fav=()=>LS.get('fav',[]),rec=()=>LS.get('rec',[]),by=id=>GAMES.find(g=>g.id==id);
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const card=g=>`<a class="card" href="#/game/${g.id}"><div class="th" style="background:${g.bg}">${g.icon}</div><div class="ci"><b>${g.name}</b><small>${g.cat[0]} · ${g.ext?'🔗 Extern':g.touch?'📱 Touch':'⌨️ Tastatur/Maus'}</small></div></a>`;
const grid=l=>`<div class="grid">${l.map(card).join('')}</div>`;
const sec=(t,l)=>l.length?`<h2>${t}</h2>${grid(l)}`:'';
const nav=cur=>{$('#nav').innerHTML=[['','🏠 Start'],['fav','❤️ Favoriten'],...CATS.map(c=>['cat/'+c,c])].map(([h,t])=>`<a href="#/${h}"${cur==h?' class="on"':''}>${t}</a>`).join('')};
function gamePage(g){const sim=GAMES.filter(x=>x!=g&&x.cat.some(c=>g.cat.includes(c)));let f=fav().includes(g.id);
app.innerHTML=`<p><a href="#/">← Zurück zum Katalog</a></p><h2>${g.icon} ${g.name}</h2>${g.ext?`<div class="ext"><p>Dieses Spiel läuft beim offiziellen Anbieter Poki. Eine Einbettung in ItzGames ist nicht vorgesehen.</p><a class="btn" id="eg" href="${g.ext}" target="_blank" rel="noopener">↗ Extern spielen</a></div><p><button id="fv"></button></p>`:`<div id="stage"><div class="ov"><button id="play">▶ Spielen</button></div></div><p><button id="fs">⛶ Vollbild</button> <button id="fv"></button></p>`}<p>${g.desc}</p><p><b>Steuerung:</b> ${g.how}</p><p><b>Kategorie:</b> ${g.cat.map(c=>`<a href="#/cat/${c}">${c}</a>`).join(', ')}</p>${sec('Ähnliche Spiele',sim)}${sec('Weitere Spiele',GAMES.filter(x=>x!=g&&!sim.includes(x)))}`;
const lb=()=>$('#fv').textContent=f?'♥ Aus Favoriten entfernen':'♡ Zu Favoriten';lb();
$('#fv').onclick=()=>{f=!f;LS.set('fav',f?[g.id,...fav()]:fav().filter(x=>x!=g.id));lb()};
if(g.ext)$('#eg').onclick=()=>LS.set('rec',[g.id,...rec().filter(x=>x!=g.id)].slice(0,12));else{$('#fs').onclick=()=>{const s=$('#stage'),r=s.requestFullscreen||s.webkitRequestFullscreen;if(r&&!/iPhone/.test(navigator.userAgent))r.call(s);else s.classList.toggle('pfs')};
$('#play').onclick=()=>{$('.ov').remove();LS.set('rec',[g.id,...rec().filter(x=>x!=g.id)].slice(0,12));try{stop=g.run($('#stage'))}catch(e){$('#stage').textContent='Das Spiel konnte nicht gestartet werden.'}}}}
function render(){stop&&stop();stop=0;let h='';try{h=decodeURIComponent(location.hash.slice(2))}catch{}
const i=h.indexOf('/'),p=i<0?h:h.slice(0,i),a=i<0?'':h.slice(i+1);nav(h);window.scrollTo(0,0);
if(p=='game'&&by(a))return gamePage(by(a));let t;
if(p=='cat'&&CATS.includes(a)){const l=GAMES.filter(g=>g.cat.includes(a));t=`<h2>${a}</h2>`+(l.length?grid(l):'<p>In dieser Kategorie gibt es noch keine Spiele – sie folgen bald.</p>')}
else if(p=='fav'){const l=fav().map(by).filter(Boolean);t='<h2>❤️ Favoriten</h2>'+(l.length?grid(l):'<p>Noch keine Favoriten. Tippe auf einer Spieleseite auf ♡.</p>')}
else if(p=='search'){const q=a.toLowerCase(),l=GAMES.filter(g=>(g.name+' '+g.cat.join(' ')+' '+g.desc).toLowerCase().includes(q));t=`<h2>Suche: „${esc(a)}“</h2>`+(l.length?grid(l):`<p>Keine Ergebnisse für „${esc(a)}“. Versuche einen anderen Begriff.</p>`)}
else t=sec('🕒 Zuletzt gespielt',rec().map(by).filter(Boolean))+sec('❤️ Favoriten',fav().map(by).filter(Boolean))+sec('🔥 Alle Spiele',GAMES)+sec('✨ Neue Spiele',GAMES.filter(g=>g.new))+`<h2>Kategorien</h2><div class="chips">${CATS.map(c=>`<a href="#/cat/${c}">${c} (${GAMES.filter(g=>g.cat.includes(c)).length})</a>`).join('')}</div>`;
app.innerHTML=t}
$('#q').oninput=e=>{const v=e.target.value.trim();history.replaceState(null,'',v?'#/search/'+encodeURIComponent(v):'#/');render()};
const setTh=t=>{document.documentElement.dataset.theme=t;LS.set('theme',t);$('#th').textContent=t=='dark'?'☀️':'🌙'};
setTh(LS.get('theme',matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
$('#th').onclick=()=>setTh(document.documentElement.dataset.theme=='dark'?'light':'dark');
addEventListener('hashchange',render);render();
