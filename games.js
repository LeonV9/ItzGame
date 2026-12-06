const cv=(b,w,h)=>{b.innerHTML='';const c=document.createElement('canvas');c.width=w;c.height=h;b.appendChild(c);return[c,c.getContext('2d')]};
const rnd=n=>Math.floor(Math.random()*n);
function snake(b){const N=20,[c,x]=cv(b,400,400);let s,d,nd,f,sc,dead,t0;
const R=()=>{s=[[10,10]];d=nd=[1,0];f=[5,5];sc=0;dead=0};R();
const key=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();if(m[0]+d[0]||m[1]+d[1])nd=m}else if(e.key==' '&&dead)R()};
c.ontouchstart=e=>{t0=e.touches[0]};
c.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-t0.clientX,dy=t.clientY-t0.clientY;if(Math.abs(dx)+Math.abs(dy)<20)return;const m=Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)];if(m[0]+d[0]||m[1]+d[1])nd=m};
c.onclick=()=>dead&&R();addEventListener('keydown',key);
const iv=setInterval(()=>{if(!dead){d=nd;const h=[s[0][0]+d[0],s[0][1]+d[1]];if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||s.some(p=>p[0]==h[0]&&p[1]==h[1]))dead=1;else{s.unshift(h);if(h[0]==f[0]&&h[1]==f[1]){sc++;f=[rnd(N),rnd(N)]}else s.pop()}}
x.fillStyle='#120c26';x.fillRect(0,0,400,400);x.fillStyle='#f43f5e';x.fillRect(f[0]*20+2,f[1]*20+2,16,16);x.fillStyle='#a78bfa';s.forEach(p=>x.fillRect(p[0]*20+1,p[1]*20+1,18,18));
x.fillStyle='#fff';x.font='20px sans-serif';x.textAlign='left';x.fillText('Punkte: '+sc,8,22);if(dead){x.textAlign='center';x.fillText('Game Over – tippen zum Neustart',200,200)}},120);
return()=>{clearInterval(iv);removeEventListener('keydown',key)}}
function flap(b){const[c,x]=cv(b,360,520);let y,v,p,sc,dead,fr;
const R=()=>{y=260;v=0;p=[];sc=0;dead=0;fr=0};R();
const up=e=>{if(e.cancelable)e.preventDefault();if(dead)R();else v=-6.5};
const key=e=>{if(e.key==' '||e.key=='ArrowUp')up(e)};
c.onpointerdown=up;addEventListener('keydown',key);
const iv=setInterval(()=>{if(!dead){v+=.35;y+=v;if(fr++%90==0)p.push({x:360,g:120+Math.random()*280});p.forEach(q=>{q.x-=2.5;if(!q.s&&q.x+50<80){q.s=1;sc++}if(92>q.x&&68<q.x+50&&(y-12<q.g-70||y+12>q.g+70))dead=1});p=p.filter(q=>q.x>-60);if(y<0||y>520)dead=1}
x.fillStyle='#120c26';x.fillRect(0,0,360,520);x.fillStyle='#22c55e';p.forEach(q=>{x.fillRect(q.x,0,50,q.g-70);x.fillRect(q.x,q.g+70,50,520)});
x.fillStyle='#facc15';x.beginPath();x.arc(80,y,12,0,7);x.fill();x.fillStyle='#fff';x.font='24px sans-serif';x.textAlign='center';x.fillText(sc,180,40);if(dead)x.fillText('Game Over – tippen',180,260)},16);
return()=>{clearInterval(iv);removeEventListener('keydown',key)}}
function pong(b){const[c,x]=cv(b,480,320);let P=[130,130],bx=240,by=160,vx=3,vy=2,S=[0,0];const k={};
const kd=e=>{k[e.key]=1;if(e.key.startsWith('Arrow'))e.preventDefault()},ku=e=>k[e.key]=0;
const tm=e=>{e.preventDefault();const r=c.getBoundingClientRect(),sc=Math.min(r.width/480,r.height/320),oy=(r.height-320*sc)/2;for(const t of e.touches){const i=t.clientX-r.left<r.width/2?0:1;P[i]=Math.max(0,Math.min(260,(t.clientY-r.top-oy)/sc-30))}};
c.addEventListener('touchstart',tm,{passive:false});c.addEventListener('touchmove',tm,{passive:false});addEventListener('keydown',kd);addEventListener('keyup',ku);
const rs=()=>{bx=240;by=160;vx=(Math.random()<.5?-3:3);vy=2};
const iv=setInterval(()=>{if(k.w)P[0]-=5;if(k.s)P[0]+=5;if(k.ArrowUp)P[1]-=5;if(k.ArrowDown)P[1]+=5;P=P.map(v=>Math.max(0,Math.min(260,v)));
bx+=vx;by+=vy;if(by<0||by>320)vy=-vy;const cl=v=>Math.max(-8,Math.min(8,v));
if(bx<20&&vx<0&&by>P[0]&&by<P[0]+60){vx=cl(-vx*1.05);vy=cl(vy+(by-P[0]-30)/15)}
if(bx>460&&vx>0&&by>P[1]&&by<P[1]+60){vx=cl(-vx*1.05);vy=cl(vy+(by-P[1]-30)/15)}
if(bx<0){S[1]++;rs()}if(bx>480){S[0]++;rs()}
x.fillStyle='#120c26';x.fillRect(0,0,480,320);x.fillStyle='#a78bfa';x.fillRect(10,P[0],10,60);x.fillRect(460,P[1],10,60);x.beginPath();x.arc(bx,by,7,0,7);x.fill();
x.fillStyle='#fff';x.font='24px sans-serif';x.textAlign='center';x.fillText(S[0]+' : '+S[1],240,30)},16);
return()=>{clearInterval(iv);removeEventListener('keydown',kd);removeEventListener('keyup',ku)}}
function mem(b){const E=['🐱','🐶','🦊','🐸','🐼','🦁','🐵','🐰'];let a,up,mt,mv,lock;
const dr=()=>{b.innerHTML=`<div class="mem">${a.map((e,i)=>{const s=up.includes(i)||mt.includes(i);return`<button data-i="${i}"${s?' class="o"':''}>${s?e:'?'}</button>`}).join('')}<p>Züge: ${mv}${mt.length==16?' – Geschafft! <u data-r>Neu starten</u>':''}</p></div>`};
const go=()=>{a=[...E,...E].sort(()=>Math.random()-.5);up=[];mt=[];mv=0;lock=0;dr()};
b.onclick=e=>{const t=e.target;if(t.dataset.r!==undefined)return go();const i=+t.dataset.i;if(lock||isNaN(i)||up.includes(i)||mt.includes(i))return;up.push(i);
if(up.length==2){mv++;lock=1;const[p,q]=up;if(a[p]==a[q]){mt.push(p,q);up=[];lock=0}else setTimeout(()=>{up=[];lock=0;dr()},700)}dr()};
go();return()=>{b.onclick=null}}
const GAMES=[
{id:'snake',name:'Snake',icon:'🐍',bg:'linear-gradient(135deg,#7c3aed,#2563eb)',cat:['Arcade','Casual Games'],touch:1,desc:'Der Klassiker: Sammle Futter, werde länger und stoße nirgends an.',how:'Wischen oder Pfeiltasten',run:snake},
{id:'flap',name:'Flappy Hüpfer',icon:'🐤',bg:'linear-gradient(135deg,#f59e0b,#ef4444)',cat:['Geschicklichkeit','Arcade','Casual Games'],touch:1,desc:'Tippe im richtigen Moment und flattere durch die Lücken.',how:'Tippen, Klick oder Leertaste',run:flap,new:1},
{id:'pong',name:'Pong für Zwei',icon:'🏓',bg:'linear-gradient(135deg,#059669,#7c3aed)',cat:['2 Player Games','Sport','Arcade','Multiplayer'],touch:1,desc:'Zwei Spieler an einem Gerät: links und rechts mit je einem Finger steuern.',how:'Touch: linke/rechte Hälfte · Tastatur: W/S und Pfeil hoch/runter',run:pong,new:1},
{id:'memory',name:'Tier-Memory',icon:'🧠',bg:'linear-gradient(135deg,#db2777,#7c3aed)',cat:['Puzzle','Casual Games'],touch:1,desc:'Finde alle Tierpaare mit möglichst wenigen Zügen.',how:'Karten antippen',run:mem}
];
function g2048(b){const[c,x]=cv(b,400,440);let g,sc,t0;
const add=()=>{const e=g.map((v,i)=>v?-1:i).filter(i=>i>=0);if(e.length)g[e[rnd(e.length)]]=Math.random()<.9?2:4};
const over=()=>!g.includes(0)&&!g.some((v,i)=>(i%4<3&&v==g[i+1])||(i<12&&v==g[i+4]));
const dr=()=>{x.fillStyle='#120c26';x.fillRect(0,0,400,440);g.forEach((v,i)=>{const X=i%4*100+5,Y=(i>>2)*100+45;x.fillStyle=v?`hsl(${280-Math.log2(v)*18},65%,${60-Math.min(v,512)/20}%)`:'#2c2350';x.fillRect(X,Y,90,90);if(v){x.fillStyle='#fff';x.font=(v>999?28:36)+'px sans-serif';x.textAlign='center';x.fillText(v,X+45,Y+58)}});
x.fillStyle='#fff';x.font='22px sans-serif';x.textAlign='left';x.fillText('Punkte: '+sc,10,28);if(over()){x.fillStyle='#000a';x.fillRect(0,0,400,440);x.fillStyle='#fff';x.textAlign='center';x.fillText('Game Over – tippen zum Neustart',200,225)}};
const R=()=>{g=Array(16).fill(0);sc=0;add();add();dr()};R();
const mv=(dx,dy)=>{let ch=0;for(let i=0;i<4;i++){const idx=[0,1,2,3].map(j=>dx?(dx>0?i*4+3-j:i*4+j):(dy>0?(3-j)*4+i:j*4+i));const v=idx.map(k=>g[k]).filter(Boolean);
for(let j=0;j<v.length-1;j++)if(v[j]==v[j+1]){v[j]*=2;sc+=v[j];v.splice(j+1,1)}while(v.length<4)v.push(0);idx.forEach((k,j)=>{if(g[k]!=v[j]){ch=1;g[k]=v[j]}})}if(ch)add();dr()};
const key=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();mv(...m)}};
c.ontouchstart=e=>{t0=e.touches[0]};c.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-t0.clientX,dy=t.clientY-t0.clientY;if(Math.abs(dx)+Math.abs(dy)<20)return;Math.abs(dx)>Math.abs(dy)?mv(Math.sign(dx),0):mv(0,Math.sign(dy))};
c.onclick=()=>over()&&R();addEventListener('keydown',key);return()=>removeEventListener('keydown',key)}
GAMES.push({id:'2048',name:'2048',icon:'🔢',bg:'linear-gradient(135deg,#6d28d9,#db2777)',cat:['Puzzle','Casual Games'],touch:1,desc:'Schiebe Zahlenkacheln, verbinde gleiche Zahlen und erreiche die 2048.',how:'Wischen oder Pfeiltasten',run:g2048,new:1});
const X=(id,name,icon,cat,desc,slug)=>GAMES.push({id,name,icon,cat,desc,how:'Siehe Spieleseite beim Anbieter',ext:'https://poki.com/de/g/'+slug,bg:'linear-gradient(135deg,#312e81,#7c3aed)'});
X('moto-x3m','Moto X3M','🏍️',['Racing','Action','Geschicklichkeit'],'Stunt-Motorrad über 50 Level voller Hindernisse (von MadPuffers). Läuft laut Anbieter auf Desktop, Handy und Tablet.','moto-x3m');
X('drive-mad','Drive Mad','🚙',['Racing','Driving','Geschicklichkeit'],'Schwere Fahrzeuge über unwegsames Gelände steuern und sauber landen.','drive-mad');
X('stickman-hook','Stickman Hook','🪢',['Arcade','Geschicklichkeit','Action'],'Schwinge mit gutem Timing von Haken zu Haken.','stickman-hook');
X('hill-climb-racing-lite','Hill Climb Racing Lite','⛰️',['Racing','Driving','Casual Games'],'Fahre über Hügel und halte das Gleichgewicht.','hill-climb-racing-lite');
X('polytrack','PolyTrack','🏁',['Racing','Driving'],'Rennspiel mit Low-Poly-Strecken.','polytrack');
X('extreme-car-parking','Extreme Car Parking!','🅿️',['Driving','Simulation'],'Parke das Auto präzise ein.','extreme-car-parking');
X('stunt-bike-extreme','Stunt Bike Extreme','🤸',['Racing','Action','Geschicklichkeit'],'Motorrad-Stunts auf Hindernisstrecken.','stunt-bike-extreme');
X('hole-io','Hole.io','🕳️',['IO Games','Multiplayer'],'Ein wachsendes Loch verschlingt Objekte, im Wettbewerb mit anderen.','hole-io');
X('aquapark-io','Aquapark.io','🌊',['IO Games','Multiplayer','Casual Games'],'Wasserrutschen-Rennen gegen andere Spieler.','aquaparkio');
X('level-devil','Level Devil','😈',['Action','Geschicklichkeit','Abenteuer'],'Plattformer mit fiesen Fallen.','level-devil');
X('red-ball-4','Red Ball 4','🔴',['Abenteuer','Action','Casual Games'],'Rolle als roter Ball durch Plattform-Abenteuer.','red-ball-4');
X('chess-pro','Chess Pro','♟️',['Strategie','Puzzle'],'Schach im Browser.','chess-pro');
X('monkey-mart','Monkey Mart','🐵',['Simulation','Casual Games'],'Betreibe und erweitere deinen eigenen Supermarkt.','monkey-mart');
X('retro-bowl','Retro Bowl','🏈',['Sport','Strategie'],'American Football im Retro-Stil.','retro-bowl');
X('basketball-stars','Basketball Stars','🏀',['Sport','2 Player Games'],'Basketball-Duelle.','basketball-stars');
X('blocky-blast-puzzle','Blocky Blast Puzzle','🧱',['Puzzle','Casual Games'],'Platziere Blöcke und räume Reihen ab.','blocky-blast-puzzle');
