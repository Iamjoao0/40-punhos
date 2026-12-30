/* ===== COOPERATIVO A DISTÂNCIA (2 jogadores) · o anfitrião calcula tudo =====
   Transporte: MQTT sobre WebSocket num servidor público gratuito. */
const BROKER='wss://broker.emqx.io:8084/mqtt';
let CO=null;
const enc=new TextEncoder(),dec=new TextDecoder();
const mstr=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]};
function packet(type,body){const len=[];let n=body.length;do{let d=n%128;n=n/128|0;if(n)d|=128;len.push(d)}while(n);return new Uint8Array([type,...len,...body])}
/* reconecta sozinho se a internet oscilar ou o app for para segundo plano */
function connect(code,me,onMsg,onStatus){const other=me=='h'?'g':'h';let ws,ping,dead=false,retry;
 const open=()=>{let buf=new Uint8Array(0);ws=new WebSocket(BROKER,['mqtt']);ws.binaryType='arraybuffer';
  ws.onopen=()=>ws.send(packet(0x10,[...mstr('MQTT'),4,2,0,60,...mstr('p40-'+Math.random().toString(36).slice(2,12))]));
  ws.onmessage=e=>{const a=new Uint8Array(e.data),j=new Uint8Array(buf.length+a.length);j.set(buf);j.set(a,buf.length);buf=j;
   for(;;){let i=1,m=1,len=0,d;do{if(i>=buf.length)return;d=buf[i++];len+=(d&127)*m;m*=128}while(d&128);if(buf.length<i+len)return;const t=buf[0]>>4,body=buf.slice(i,i+len);buf=buf.slice(i+len);
    if(t==2){ws.send(packet(0x82,[0,1,...mstr(`punhos40/${code}/${other}`),0]));ping=setInterval(()=>ws.send(packet(0xC0,[])),20000)}
    if(t==9)onStatus(true);
    if(t==3){const tl=body[0]<<8|body[1];try{const o=JSON.parse(dec.decode(body.slice(2+tl)));if(safe(o))onMsg(o)}catch(x){console.error(x)}}}};
  ws.onclose=()=>{clearInterval(ping);if(!dead){onStatus(false);retry=setTimeout(open,2000)}}};
 open();
 return{send:o=>{if(ws.readyState==1)ws.send(packet(0x30,[...mstr(`punhos40/${code}/${me}`),...enc.encode(JSON.stringify(o))]))},close:()=>{dead=true;clearInterval(ping);clearTimeout(retry);ws.close()}}}
/* nada vindo da rede pode conter marcação */
const safe=o=>typeof o=='string'?!/[<>"]/.test(o):o&&typeof o=='object'?Object.values(o).every(safe):true;
/* ---------- contexto de cada jogador (só no anfitrião) ---------- */
const PF=['hp','blk','str','v','w','r','spent','dodge','last','draw','hand','disc','c','n','pose','poseT','hurtT','atkd','atkN','extra','seen','tg','spin','dash','px','spinT','en'];
function use(i){if(!CO||!CO.host||i===CO.cur||!CO.P[i])return;const a=CO.P[CO.cur];a.S=S;if(B)for(const k of PF)a.B[k]=B[k];CO.cur=i;const b=CO.P[i];S=b.S;if(B)for(const k of PF)B[k]=b.B[k]}
const ids=()=>CO.P.map((p,i)=>i);
const view0=fn=>{if(!CO||!CO.host||!CO.P.length)return fn();const c=CO.cur;use(0);try{fn()}finally{use(c)}};
const baseRender=render,baseFrame=frame,baseNum=num,baseSay=say,baseEffect=effect,baseStart=startTurn,baseEnd=endTurn,baseWin=win,baseLose=lose;
num=(x,y,t,c)=>{if(CO&&CO.host)CO.ev.push(['n',x,y,t,c]);baseNum(x,y,t,c)};
say=t=>{if(CO&&CO.host)CO.ev.push(['s',t]);baseSay(t)};
effect=(card,f)=>{baseEffect(card,f);if(CO&&CO.host){const e=B.fx[B.fx.length-1];CO.ev.push(['f',card.k,e.i,e.x1,CO.cur])}};
function newPlayer(h){const hr=HEROES[h],b=h*8;return{h,curse:0,hp:hr.hp,max:hr.hp,gold:60,act:0,deck:[0,0,0,0,0,1,1,1,1,2].map(j=>({k:b+j,u:0})),relics:[],potions:[0],floor:0,pos:null,fast:false,used:0}}
const info=i=>{const p=CO.P[i],pf=i===CO.cur?B:p.B,st=i===CO.cur?S:p.S;return{i,h:st.h,hp:Math.max(0,pf&&pf.hp!==undefined?pf.hp:st.hp),max:st.max,blk:pf&&pf.blk||0,ready:!!CO.ready[i],gone:!!CO.gone[i]}};
function sync(){if(!CO||!CO.host||!CO.net)return;
 if(!CO.P.length){CO.net.send({t:'lobby',list:CO.lobby.map(l=>({id:l.id,h:l.h}))});return}
 view0(()=>{const all=ids().map(info);CO.mates=all.filter(m=>m.i);const shared=B&&{type:B.type,turn:B.turn,foes:B.foes},ev=CO.ev.splice(0);
  for(const i of ids()){if(!i)continue;const q=CO.P[i],mine={};if(B)for(const k of PF)if(!['last','seen','tg'].includes(k))mine[k]=q.B[k];
   CO.net.send({t:'state',to:CO.lobby[i].id,screen,S:q.S,B:B&&{...shared,...mine},mates:all.filter(m=>m.i!==i),offer:CO.offer[i],done:!!CO.done[i],stage:CO.stage,won:CO.won,ev})}})}
/* ---------- tela ---------- */
render=()=>{view0(()=>{if(CO&&CO.host&&CO.P.length)CO.mates=ids().slice(1).map(info);
  if(CO&&/^co[A-Z]/.test(screen))coScreen();else{baseRender();
   if(CO&&screen=='combat'){ui.insertAdjacentHTML('beforeend',`<div class="mate">${(CO.mates||[]).map(m=>`<div>🤝 ${HEROES[m.h].n} · ❤️ ${m.hp}/${m.max}${m.blk?' · 🛡 '+m.blk:''}${m.gone?' · caiu a conexão':m.ready?' · ✔ pronto':''}</div>`).join('')}</div>`);
    if(CO.ready[CO.host?0:CO.me]||B.hp<=0){const b=ui.querySelector('#end');if(b){b.disabled=true;b.textContent=B.hp<=0?'Caído':'Esperando…'}}}
   if(screen=='menu'&&!window.claude){const s=ui.querySelector('.scr');if(s)s.insertAdjacentHTML('beforeend','<button class="btn" data-a="co">🤝 Jogar em grupo (até 4)</button>')}}});sync()};
frame=now=>{view0(()=>{baseFrame(now);if(CO&&screen=='combat')(CO.mates||[]).forEach((m,k)=>{g.globalAlpha=m.hp>0&&!m.gone?1:.3;g.drawImage(sprite(HEROES[m.h],((now/450|0)+k)%2),[-8,78,36][k],[34,26,8][k],52,52);g.globalAlpha=1})})};
const KEYS='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function lobbyHTML(){const l=CO.host?CO.lobby:CO.list||[];return`<div class="row">${[0,1,2,3].map(i=>`<div class="panel" style="width:150px">${l[i]?(l[i].h!=null?HEROES[l[i].h].n:'escolhendo…'):'vaga livre'}${i==0?'<br><small>anfitrião</small>':''}</div>`).join('')}</div>`}
function coScreen(){const x=CO,me=x.host?0:x.me;let h='<div class="scr" style="background:#0a0712ee">';
 if(screen=='coMenu')h+=`<h2>Jogar em grupo</h2><div>Um cria a sala. Os outros entram com o código.</div><div class="row"><button class="btn" data-a="coHost">Criar sala</button><button class="btn" data-a="coType">Entrar numa sala</button></div>${x.msg?`<div>${x.msg}</div>`:''}`;
 else if(screen=='coCode')h+=`<h2>Digite o código</h2><div class="code">${(x.typed+'______').slice(0,6).split('').join(' ')}</div><div class="kb">${[...KEYS].map(k=>`<button data-a="coKey" data-v="${k}">${k}</button>`).join('')}<button data-a="coDel" style="grid-column:span 2">⌫</button></div><button class="btn" data-a="coJoin" ${x.typed.length<6?'disabled':''}>Entrar</button>`;
 else if(screen=='coHero'){const l=x.host?x.lobby:x.list||[],can=x.host&&l.length>1&&l.every(p=>p.h!=null);
  h+=`<h2>Sala <span class="code">${x.code}</span></h2><div>${x.msg||''}</div>${lobbyHTML()}<div class="grid" style="max-height:190px">${HEROES.map(o=>`<button class="hero" data-a="coPick" data-v="${o.id}"><img src="${sprite(o,0).toDataURL()}" alt=""><b>${o.n}</b><small>${o.style}</small></button>`).join('')}</div>${x.host?`<button class="btn" data-a="coStart" ${can?'':'disabled'}>Começar (${l.length}/4)</button>`:''}`}
 else if(screen=='coReward'){const o=x.offer[me],done=x.done[me];h+=`<h2>Vitória! Luta ${x.stage}/15</h2>`+(done||!o?'<div>Esperando o grupo…</div>':`${o.relic?`<div>Relíquia nova: ${RELICS[o.relic][0]} ${RELICS[o.relic][1]}</div>`:''}<div class="cards">${o.cards.map(k=>cardHTML({k,u:0},`data-a="coTake" data-v="${k}"`)).join('')}</div><button class="btn" data-a="coTake" data-v="-1">Pular carta</button>`)}
 else if(screen=='coEnd')h+=`<h1>${x.won?'GRUPO CAMPEÃO!':'NOCAUTE'}</h1>`;
 ui.innerHTML=h+'<button class="btn" data-a="coExit">Sair</button></div>'}
/* ---------- partida ---------- */
function stageType(n){const i=n%5;return i==4?'boss':i==3?'elite':'fight'}
function coFight(){use(0);const type=stageType(CO.stage),N=CO.P.length;for(const i of ids()){const st=i===CO.cur?S:CO.P[i].S;st.act=CO.stage/5|0;st.floor=CO.stage%5}
 const list=[rival(type)];if(type=='fight'&&CO.stage>0)list.push(rival(type));const add=ACTS[S.act].add,m=(list.length>1?.6:.9)*N;
 B={type,turn:0,en:0,fx:[],foes:list.map(e=>({...e,pat:e.pat.map(t=>t.replace(/a(\d+)/,(q,v)=>'a'+(+v+(type=='boss'?0:add>>1)))),max:Math.round(e.hp*m),hp:Math.round(e.hp*m),blk:0,str:0,v:0,w:0,p:0,i:0,phase:1,ht:0,at:0}))};
 screen='combat';CO.ready=[];
 for(const i of ids()){use(i);Object.assign(B,{hp:S.hp,blk:has('pedra')?10:0,str:has('dente')?1:0,v:0,w:0,r:0,spent:0,dodge:0,last:null,draw:shuf(S.deck.map(x=>({...x}))),hand:[],disc:[],c:{},n:0,pose:0,poseT:0,hurtT:0,atkd:false,atkN:0,extra:0,seen:new Set(),tg:null,spin:false,dash:0,px:undefined,spinT:0});
  if(has('sal'))B.foes.forEach(f=>f.v=2);if(has('figa'))B.foes.forEach(f=>f.w=2);hook('start');fire('start')}
 startTurn()}
startTurn=()=>{if(!CO)return baseStart();B.turn++;CO.ready=[];
 for(const i of ids()){use(i);if(B.hp<=0||CO.gone[i]){CO.ready[i]=true;B.hand=[];continue}if(B.turn>1)B.blk=mech().keep?mech().keep(B.blk):0;
  B.en=3+(has('coroa')?1:0)+(B.turn==1&&has('vela')?1:0)+(has('ampulheta')&&B.turn%3==0?2:0);B.last=null;B.atkd=false;B.n=0;hook('turn');fire('turn');draw(5+(has('sino')?1:0)+(B.turn==1&&has('pena')?2:0)+(B.extra||0),true);B.extra=0}
 use(0);busy=false;if(!alive().length)return win();render()};
async function enemyPhase(){busy=true;for(const i of ids()){use(i);if(B.hp<=0||CO.gone[i])continue;hook('end');fire('end');B.disc.push(...B.hand);B.hand=[];if(has('casco'))B.blk+=3}
 use(0);render();
 for(const f of B.foes){if(f.hp<=0)continue;f.blk=0;if(f.p){hurt(f,f.p,true);f.p--;await sleep(300);if(f.hp<=0)continue}
  for(const m of f.pat[f.i%f.pat.length].split(' ')){const k=m[0],[v,n]=m.slice(1).split('x').map(Number);
   if(k=='a')for(let h=0;h<(n||1)&&f.hp>0;h++){const up_=standing();if(!up_.length)return lose();f.at=performance.now()+260;await sleep(220);
     /* em grupos maiores cada golpe atinge mais de um lutador */
     for(const t of shuf(up_).slice(0,Math.ceil(CO.P.length/2))){use(t);
     if(B.dodge){B.dodge--;say(HEROES[S.h].n+' esquivou');continue}
     let d=Math.max(0,Math.floor((v+f.str)*(f.w?.75:1)*(B.v?1.5:1)));const bl=Math.min(B.blk,d);B.blk-=bl;d-=bl;B.hp-=d;B.hurtT=performance.now()+260;say(`${HEROES[S.h].n}: ${d?'−'+d:'defendeu'}`);
     hook('hurt',bl,d,f);if(d||bl)fire('hurt',bl,d,f);if(has('espinho'))hurt(f,3,true)}render()}
   if(k=='b')f.blk+=v;if(k=='s')f.str+=v;if(k=='w'||k=='v')for(const i of ids()){use(i);B[k]+=v}}
  f.i++;if(f.w)f.w--;if(f.v)f.v--;render();await sleep(200)}
 for(const i of ids()){use(i);if(B.w)B.w--;if(B.v)B.v--}
 use(0);if(!alive().length)return win();if(!standing().length)return lose();startTurn()}
const standing=()=>ids().filter(i=>{use(i);return B.hp>0&&!CO.gone[i]});
win=async()=>{if(!CO)return baseWin();if(CO.over)return;CO.over=true;busy=true;render();await sleep(700);
 for(const i of ids()){use(i);fire('win');S.hp=B.hp<=0?Math.round(S.max*.3):Math.min(S.max,B.hp+14+(has('raiz')?8:0));if(B.type=='boss')S.hp=S.max;gold(25);
  const relic=B.type!='fight'?relicOpts()[0]:null;addRelic(relic);if(S.potions.length<3&&Math.random()<.5)S.potions.push(rnd(POTIONS.length));CO.offer[i]={cards:cardOpts(),relic};CO.done[i]=!!CO.gone[i]}
 use(0);CO.stage++;if(CO.stage>=15){CO.won=true;screen='coEnd'}else screen='coReward';busy=false;render()};
lose=()=>{if(!CO)return baseLose();CO.won=false;CO.over=true;screen='coEnd';busy=false;render()};
/* ---------- ações (uma de cada vez) ---------- */
function act(i,m){CO.chain=CO.chain.then(()=>run(i,m)).catch(e=>{console.error(e);busy=false})}
async function run(i,m){if(!CO)return;
 if(m.a=='take'&&screen=='coReward'){if(CO.done[i])return;use(i);if(CO.offer[i].cards.includes(m.k))S.deck.push({k:m.k,u:0});CO.done[i]=true;use(0);return advanceCo()}
 if(screen!='combat'||CO.over||CO.ready[i])return;use(i);
 if(B.hp>0){if(m.a=='play')await play(m.i,m.t);
  if(m.a=='drink'&&S.potions[m.i]!==undefined)await drink(m.i);
  if(m.a=='end')CO.ready[i]=true}
 use(0);render();await advanceCo()}
async function advanceCo(){if(!CO||!CO.P.length)return;
 if(screen=='coReward'){if(ids().every(i=>CO.done[i]||CO.gone[i])){CO.over=false;return coFight()}return render()}
 if(screen=='combat'&&!CO.over&&ids().every(i=>CO.ready[i]||CO.gone[i]))return enemyPhase();render()}
/* ---------- rede ---------- */
function leave(){if(CO&&CO.net){CO.net.send({t:'bye',id:CO.id,host:CO.host});CO.net.close()}if(CO)clearInterval(CO.beat);CO=null;S=null;B=null;busy=false;sel=null;view=null;screen='menu';render()}
function over(msg){if(CO.net)CO.net.close();clearInterval(CO.beat);const c=newCo();c.msg=msg;CO=c;S=null;B=null;busy=false;screen='coMenu';render()}
const newCo=()=>({host:false,P:[],lobby:[],ready:[],done:[],gone:[],offer:[],ev:[],seen:[],mates:[],cur:0,msg:'',typed:'',id:Math.random().toString(36).slice(2,10),stage:0,chain:Promise.resolve()});
function begin(host,code){const id=CO.id;CO=newCo();Object.assign(CO,{id,host,code,msg:'Conectando…',pick:null,last:Date.now()});
 if(host)CO.lobby=[{id,h:null}];screen='coHero';render();
 CO.net=connect(code,host?'h':'g',onNet,up=>{if(!CO)return;CO.msg=up?(host?'Mande o código para o grupo e escolha seu lutador.':'Procurando a sala…'):'Reconectando…';if(up&&!host)hello();if(!CO.P.length&&!B)render()});
 CO.beat=setInterval(beat,2000)}
const hello=()=>CO.net.send({t:'hello',id:CO.id,h:CO.pick});
/* a cada 2 s todos repetem o que importa: nada se perde se uma mensagem falhar */
function beat(){if(!CO||!CO.net)return;const now=Date.now();
 if(!CO.host){hello();if(now-CO.last>60000)CO.msg='O anfitrião não responde. Confira o código.';if(screen=='coHero')render();return}
 if(CO.P.length){let changed=false;for(const i of ids()){if(!i)continue;const g=now-CO.seen[i]>25000;if(g&&!CO.gone[i]){CO.gone[i]=true;changed=true}}if(changed)act(0,{a:'check'})}
 else{const n=CO.lobby.length;CO.lobby=CO.lobby.filter((l,i)=>!i||now-l.seen<15000);if(n!=CO.lobby.length)render()}
 sync()}
function coStart(){if(!CO.host||CO.P.length||CO.lobby.length<2||CO.lobby.some(l=>l.h==null))return;
 CO.P=CO.lobby.map(l=>({S:newPlayer(l.h),B:{}}));CO.seen=CO.lobby.map(()=>Date.now());CO.cur=0;S=CO.P[0].S;B=null;coFight()}
function onNet(m){if(!CO)return;
 if(CO.host){
  const i=CO.lobby.findIndex(l=>l.id===m.id);
  if(m.t=='hello'){const h=HEROES[m.h]?m.h:null;
   if(!CO.P.length){if(i<0){if(CO.lobby.length>=4)return;CO.lobby.push({id:m.id,h,seen:Date.now()});render()}else{const l=CO.lobby[i];l.seen=Date.now();if(l.h!==h){l.h=h;render()}else CO.net.send({t:'lobby',list:CO.lobby.map(l=>({id:l.id,h:l.h}))})}}
   else if(i>0){CO.seen[i]=Date.now();if(CO.gone[i]){CO.gone[i]=false;sync()}}}
  if(i>0&&m.t=='bye'){if(CO.P.length){CO.gone[i]=true;act(0,{a:'check'})}else{CO.lobby.splice(i,1);render()}}
  if(i>0&&m.t=='act'&&CO.P.length&&m.m&&m.m.a!='check'){CO.seen[i]=Date.now();act(i,m.m)}
  return}
 if(m.t=='bye'){if(m.host)over('O anfitrião saiu.');return}
 if(m.t=='lobby'){CO.last=Date.now();const k=m.list.findIndex(l=>l.id===CO.id);if(k<0){CO.msg=m.list.length>=4?'A sala está cheia.':'Entrando…';return render()}CO.me=k;CO.list=m.list;CO.msg=CO.pick==null?'Você entrou! Escolha seu lutador.':'Pronto. Esperando o anfitrião começar.';if(screen=='coHero')render();return}
 if(m.t=='state'&&m.to===CO.id){CO.last=Date.now();const key=JSON.stringify([m.screen,m.S,m.B,m.mates,m.offer,m.done,m.stage]),old=B||{};
  if(key!==CO.key){CO.key=key;S=m.S;B=m.B?{...m.B,fx:old.fx||[]}:null;screen=m.screen;CO.P=[];CO.me=CO.me||1;CO.mates=m.mates;CO.stage=m.stage;CO.won=m.won;CO.offer=[];CO.offer[CO.me]=m.offer;CO.done=[];CO.done[CO.me]=m.done;CO.ready=[];CO.ready[CO.me]=!!(B&&CO.sent===B.turn+':'+m.stage);busy=false;
   if(B){B.foes.forEach(f=>{f.ht=0;f.at=0});B.poseT=0;B.hurtT=0;B.spinT=0}render()}
  for(const e of m.ev){if(e[0]=='n')baseNum(e[1],e[2],e[3],e[4]);if(e[0]=='s')baseSay(e[1]);if(e[0]=='f'&&B&&CARDS[e[1]])B.fx.push({card:CARDS[e[1]],i:e[2],t0:performance.now(),dur:620,x0:52,y0:92,x1:e[3],y1:92})}}}
/* ---------- cliques ---------- */
G.addEventListener('click',ev=>{if(dragged)return;const el=ev.target.closest('[data-a]');if(!el||el.disabled)return;const a=el.dataset.a,v=el.dataset.v,stop=()=>{ev.stopPropagation()};
 if(a=='co'){stop();CO=newCo();screen='coMenu';return render()}
 if(!CO)return;const send=m=>CO.host?act(0,m):CO.net&&CO.net.send({t:'act',id:CO.id,m});
 if(a=='coExit'||a=='menu'){stop();return leave()}
 if(a=='coHost'){stop();return begin(true,[...Array(6)].map(()=>KEYS[rnd(KEYS.length)]).join(''))}
 if(a=='coType'){stop();CO.typed='';screen='coCode';return render()}
 if(a=='coKey'){stop();if(CO.typed.length<6)CO.typed+=v;return render()}
 if(a=='coDel'){stop();CO.typed=CO.typed.slice(0,-1);return render()}
 if(a=='coJoin'){stop();return begin(false,CO.typed)}
 if(a=='coPick'){stop();if(CO.host){CO.lobby[0].h=+v;render()}else{CO.pick=+v;hello();CO.msg='Escolhido! Esperando o anfitrião.';render()}return}
 if(a=='coStart'){stop();return coStart()}
 if(a=='coTake'){stop();return send({a:'take',k:+v})}
 if(screen!='combat')return;
 if(a=='end'){stop();sel=null;if(!CO.host){CO.sent=B.turn+':'+CO.stage;CO.ready[CO.me]=true;render()}return send({a:'end'})}
 if(a=='drink'){stop();view=null;send({a:'drink',i:+v});return render()}
 if(a=='toss'){stop();view=null;return render()}
 if(a=='foe'){stop();if(sel!==null){send({a:'play',i:sel,t:+v});sel=null}return}
 if(a=='card'){stop();let ok;view0(()=>ok=costOf(cardOf(B.hand[+v]))<=B.en);if(!ok)return;if(sel===+v){sel=null;return send({a:'play',i:+v,t:-1})}sel=+v;return render()}
},true);
render();
