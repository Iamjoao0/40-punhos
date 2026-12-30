/* ===== COOPERATIVO A DISTÂNCIA (2 jogadores) · o anfitrião calcula tudo =====
   Transporte: MQTT sobre WebSocket num servidor público gratuito. */
const BROKER='wss://broker.emqx.io:8084/mqtt';
let CO=null;
const enc=new TextEncoder(),dec=new TextDecoder();
const mstr=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]};
function packet(type,body){const len=[];let n=body.length;do{let d=n%128;n=n/128|0;if(n)d|=128;len.push(d)}while(n);return new Uint8Array([type,...len,...body])}
function connect(code,me,onMsg,onUp,onDown){const ws=new WebSocket(BROKER,['mqtt']);ws.binaryType='arraybuffer';let buf=new Uint8Array(0),ping;const other=me=='h'?'g':'h';
 ws.onopen=()=>ws.send(packet(0x10,[...mstr('MQTT'),4,2,0,60,...mstr('p40-'+Math.random().toString(36).slice(2,12))]));
 ws.onmessage=e=>{const a=new Uint8Array(e.data),j=new Uint8Array(buf.length+a.length);j.set(buf);j.set(a,buf.length);buf=j;
  for(;;){let i=1,m=1,len=0,d;do{if(i>=buf.length)return;d=buf[i++];len+=(d&127)*m;m*=128}while(d&128);if(buf.length<i+len)return;const t=buf[0]>>4,body=buf.slice(i,i+len);buf=buf.slice(i+len);
   if(t==2){ws.send(packet(0x82,[0,1,...mstr(`punhos40/${code}/${other}`),0]));ping=setInterval(()=>ws.send(packet(0xC0,[])),25000)}
   if(t==9)onUp();
   if(t==3){const tl=body[0]<<8|body[1];try{const o=JSON.parse(dec.decode(body.slice(2+tl)));if(safe(o))onMsg(o)}catch(x){console.error(x)}}}};
 ws.onclose=ws.onerror=()=>{clearInterval(ping);onDown()};
 return{send:o=>{if(ws.readyState==1)ws.send(packet(0x30,[...mstr(`punhos40/${code}/${me}`),...enc.encode(JSON.stringify(o))]))},close:()=>{ws.onclose=ws.onerror=null;clearInterval(ping);ws.close()}}}
/* nada vindo da rede pode conter marcação */
const safe=o=>typeof o=='string'?!/[<>"]/.test(o):o&&typeof o=='object'?Object.values(o).every(safe):true;
/* ---------- contexto de cada jogador (só no anfitrião) ---------- */
const PF=['hp','blk','str','v','w','r','spent','dodge','last','draw','hand','disc','c','n','pose','poseT','hurtT','atkd','atkN','extra','seen','tg','spin','dash','px','spinT','en'];
function use(i){if(!CO||!CO.host||i===CO.cur||!CO.P[i])return;const a=CO.P[CO.cur];a.S=S;if(B)for(const k of PF)a.B[k]=B[k];CO.cur=i;const b=CO.P[i];S=b.S;if(B)for(const k of PF)B[k]=b.B[k]}
const view0=fn=>{if(!CO||!CO.host||!CO.P[1])return fn();const c=CO.cur;use(0);try{fn()}finally{use(c)}};
const baseRender=render,baseFrame=frame,baseNum=num,baseSay=say,baseEffect=effect,baseStart=startTurn,baseEnd=endTurn,baseWin=win,baseLose=lose;
num=(x,y,t,c)=>{if(CO&&CO.host)CO.ev.push(['n',x,y,t,c]);baseNum(x,y,t,c)};
say=t=>{if(CO&&CO.host)CO.ev.push(['s',t]);baseSay(t)};
effect=(card,f)=>{baseEffect(card,f);if(CO&&CO.host){const e=B.fx[B.fx.length-1];CO.ev.push(['f',card.k,e.i,e.x1,CO.cur])}};
function newPlayer(h){const hr=HEROES[h],b=h*8;return{h,curse:0,hp:hr.hp,max:hr.hp,gold:60,act:0,deck:[0,0,0,0,0,1,1,1,1,2].map(j=>({k:b+j,u:0})),relics:[],potions:[0],floor:0,pos:null,fast:false,used:0}}
const mateInfo=i=>{const p=CO.P[i],pf=i===CO.cur?B:p&&p.B,s=i===CO.cur?S:p.S;return{h:s.h,hp:Math.max(0,pf&&pf.hp!==undefined?pf.hp:s.hp),max:s.max,blk:pf&&pf.blk||0,ready:!!CO.ready[i]}};
function sync(){if(!CO||!CO.host||!CO.P[1]||!CO.net)return;view0(()=>{const g=CO.P[1];CO.mate=mateInfo(1);
  const shared=B&&{type:B.type,turn:B.turn,foes:B.foes},mine={};if(B)for(const k of PF)if(!['last','seen','tg'].includes(k))mine[k]=g.B[k];
  CO.net.send({t:'state',screen:screen=='combat'?'combat':screen,S:g.S,B:B&&{...shared,...mine},mate:mateInfo(0),offer:CO.offer[1],done:!!CO.done[1],stage:CO.stage,won:CO.won,ev:CO.ev.splice(0)})});
 }
/* ---------- tela ---------- */
render=()=>{view0(()=>{if(CO&&CO.host&&CO.P[1])CO.mate=mateInfo(1);
  if(CO&&/^co[A-Z]/.test(screen))coScreen();else{baseRender();
   if(CO&&screen=='combat'){ui.insertAdjacentHTML('beforeend',`<div class="mate">🤝 ${HEROES[CO.mate.h].n} · ❤️ ${CO.mate.hp}/${CO.mate.max}${CO.mate.blk?' · 🛡 '+CO.mate.blk:''}${CO.mate.ready?' · ✔ pronto':''}</div>`);
    if(CO.ready[CO.host?0:1]||B.hp<=0){const b=ui.querySelector('#end');if(b){b.disabled=true;b.textContent=B.hp<=0?'Caído':'Esperando…'}}}
   if(screen=='menu'&&!window.claude){const s=ui.querySelector('.scr');if(s)s.insertAdjacentHTML('beforeend','<button class="btn" data-a="co">🤝 Jogar em dupla</button>')}}});sync()};
frame=now=>{view0(()=>{baseFrame(now);if(CO&&screen=='combat'&&CO.mate){const h=HEROES[CO.mate.h];g.globalAlpha=CO.mate.hp>0?1:.3;g.drawImage(sprite(h,(now/450|0)%2),-8,30,64,64);g.globalAlpha=1}})};
function coScreen(){const x=CO;let h='<div class="scr" style="background:#0a0712ee">';
 if(screen=='coMenu')h+=`<h2>Jogar em dupla</h2><div>Um cria a sala e manda o código. O outro entra.</div><button class="btn" data-a="coHost">Criar sala</button><input id="code" maxlength="6" placeholder="CÓDIGO" autocomplete="off"><button class="btn" data-a="coJoin">Entrar na sala</button>${x.msg?`<div>${x.msg}</div>`:''}`;
 else if(screen=='coHero')h+=`<h2>${x.host?'Sala '+x.code:'Na sala '+x.code} · escolha seu lutador</h2><div>${x.msg||''}</div><div class="grid">${HEROES.map(o=>`<button class="hero" data-a="coPick" data-v="${o.id}"><img src="${sprite(o,0).toDataURL()}" alt=""><b>${o.n}</b><small>${o.style}</small></button>`).join('')}</div>`;
 else if(screen=='coReward'){const o=x.offer[x.host?0:1],done=x.done[x.host?0:1];h+=`<h2>Vitória! Luta ${x.stage}/15</h2>`+(done?'<div>Esperando sua dupla…</div>':`${o.relic?`<div>Relíquia nova: ${RELICS[o.relic][0]} ${RELICS[o.relic][1]}</div>`:''}<div class="cards">${o.cards.map(k=>cardHTML({k,u:0},`data-a="coTake" data-v="${k}"`)).join('')}</div><button class="btn" data-a="coTake" data-v="-1">Pular carta</button>`)}
 else if(screen=='coEnd')h+=`<h1>${x.won?'DUPLA CAMPEÃ!':'NOCAUTE'}</h1>`;
 ui.innerHTML=h+'<button class="btn" data-a="coExit">Sair</button></div>'}
/* ---------- partida ---------- */
function stageType(n){const i=n%5;return i==4?'boss':i==3?'elite':'fight'}
function coFight(){use(0);const type=stageType(CO.stage);S.act=CO.P[1].S.act=CO.stage/5|0;S.floor=CO.P[1].S.floor=CO.stage%5;
 const list=[rival(type)];if(type=='fight'&&CO.stage>0)list.push(rival(type));const add=ACTS[S.act].add,m=list.length>1?1.2:1.8;
 B={type,turn:0,en:0,fx:[],foes:list.map(e=>({...e,pat:e.pat.map(t=>t.replace(/a(\d+)/,(q,v)=>'a'+(+v+(type=='boss'?0:add>>1)))),max:Math.round(e.hp*m),hp:Math.round(e.hp*m),blk:0,str:0,v:0,w:0,p:0,i:0,phase:1,ht:0,at:0}))};
 screen='combat';CO.ready=[false,false];
 for(const i of[0,1]){use(i);Object.assign(B,{hp:S.hp,blk:has('pedra')?10:0,str:has('dente')?1:0,v:0,w:0,r:0,spent:0,dodge:0,last:null,draw:shuf(S.deck.map(x=>({...x}))),hand:[],disc:[],c:{},n:0,pose:0,poseT:0,hurtT:0,atkd:false,atkN:0,extra:0,seen:new Set(),tg:null,spin:false,dash:0,px:undefined,spinT:0});
  if(has('sal'))B.foes.forEach(f=>f.v=2);if(has('figa'))B.foes.forEach(f=>f.w=2);hook('start');fire('start')}
 startTurn()}
startTurn=()=>{if(!CO)return baseStart();B.turn++;CO.ready=[false,false];
 for(const i of[0,1]){use(i);if(B.hp<=0){CO.ready[i]=true;B.hand=[];continue}if(B.turn>1)B.blk=mech().keep?mech().keep(B.blk):0;
  B.en=3+(has('coroa')?1:0)+(B.turn==1&&has('vela')?1:0)+(has('ampulheta')&&B.turn%3==0?2:0);B.last=null;B.atkd=false;B.n=0;hook('turn');fire('turn');draw(5+(has('sino')?1:0)+(B.turn==1&&has('pena')?2:0)+(B.extra||0),true);B.extra=0}
 use(0);busy=false;if(!alive().length)return win();render()};
async function enemyPhase(){busy=true;for(const i of[0,1]){use(i);if(B.hp<=0)continue;hook('end');fire('end');B.disc.push(...B.hand);B.hand=[];if(has('casco'))B.blk+=3}
 use(0);render();
 for(const f of B.foes){if(f.hp<=0)continue;f.blk=0;if(f.p){hurt(f,f.p,true);f.p--;await sleep(300);if(f.hp<=0)continue}
  for(const m of f.pat[f.i%f.pat.length].split(' ')){const k=m[0],[v,n]=m.slice(1).split('x').map(Number);
   if(k=='a')for(let h=0;h<(n||1)&&f.hp>0;h++){const up_=[0,1].filter(i=>{use(i);return B.hp>0});if(!up_.length)return lose();const t=pick(up_);use(t);f.at=performance.now()+260;await sleep(220);
     if(B.dodge){B.dodge--;say(HEROES[S.h].n+' esquivou');continue}
     let d=Math.max(0,Math.floor((v+f.str)*(f.w?.75:1)*(B.v?1.5:1)));const bl=Math.min(B.blk,d);B.blk-=bl;d-=bl;B.hp-=d;B.hurtT=performance.now()+260;say(`${HEROES[S.h].n}: ${d?'−'+d:'defendeu'}`);
     hook('hurt',bl,d,f);if(d||bl)fire('hurt',bl,d,f);if(has('espinho'))hurt(f,3,true);render()}
   if(k=='b')f.blk+=v;if(k=='s')f.str+=v;if(k=='w'||k=='v')for(const i of[0,1]){use(i);B[k]+=v}}
  f.i++;if(f.w)f.w--;if(f.v)f.v--;render();await sleep(200)}
 for(const i of[0,1]){use(i);if(B.w)B.w--;if(B.v)B.v--}
 use(0);if(!alive().length)return win();if([0,1].every(i=>{use(i);return B.hp<=0}))return lose();startTurn()}
win=async()=>{if(!CO)return baseWin();if(CO.over)return;CO.over=true;busy=true;render();await sleep(700);
 for(const i of[0,1]){use(i);fire('win');S.hp=B.hp<=0?Math.round(S.max*.3):Math.min(S.max,B.hp+14+(has('raiz')?8:0));if(B.type=='boss')S.hp=S.max;gold(25);
  const relic=B.type!='fight'?relicOpts()[0]:null;addRelic(relic);if(S.potions.length<3&&Math.random()<.5)S.potions.push(rnd(POTIONS.length));CO.offer[i]={cards:cardOpts(),relic};CO.done[i]=false}
 use(0);CO.stage++;if(CO.stage>=15){CO.won=true;screen='coEnd'}else screen='coReward';busy=false;render()};
lose=()=>{if(!CO)return baseLose();CO.won=false;CO.over=true;screen='coEnd';busy=false;render()};
/* ---------- ações (uma de cada vez) ---------- */
function act(i,m){CO.chain=CO.chain.then(()=>run(i,m)).catch(e=>{console.error(e);busy=false})}
async function run(i,m){if(!CO)return;
 if(m.a=='take'&&screen=='coReward'){if(CO.done[i])return;use(i);if(CO.offer[i].cards.includes(m.k))S.deck.push({k:m.k,u:0});CO.done[i]=true;use(0);if(CO.done[0]&&CO.done[1]){CO.over=false;return coFight()}return render()}
 if(screen!='combat'||CO.over||CO.ready[i])return;use(i);
 if(B.hp>0){if(m.a=='play')await play(m.i,m.t);
  if(m.a=='drink'&&S.potions[m.i]!==undefined)await drink(m.i);
  if(m.a=='end')CO.ready[i]=true}
 use(0);render();if(screen=='combat'&&CO.ready[0]&&CO.ready[1])await enemyPhase()}
/* ---------- rede ---------- */
function leave(){if(CO&&CO.net){CO.net.send({t:'bye'});CO.net.close()}CO=null;S=null;B=null;busy=false;sel=null;view=null;screen='menu';render()}
function down(){if(!CO)return;CO.net=null;CO.msg='Sem conexão. Confira a internet e tente de novo.';S=null;B=null;busy=false;screen='coMenu';render()}
function begin(host,code){CO={host,code,net:null,cur:0,P:[],ready:[],done:[],offer:[],ev:[],stage:0,chain:Promise.resolve(),msg:'Conectando…',pickH:null,guestH:null};screen='coHero';render();
 CO.net=connect(code,host?'h':'g',onNet,()=>{if(!CO)return;CO.msg=host?'Mande o código '+code+' para sua dupla.':'Conectado.';if(!host)CO.net.send({t:'hello'});render()},down)}
function tryStart(){if(CO.host&&CO.pickH!==null&&CO.guestH!==null&&!CO.P.length){const make=h=>({S:newPlayer(h),B:{}});CO.P=[make(CO.pickH),make(CO.guestH)];CO.cur=0;S=CO.P[0].S;B=null;coFight()}}
function onNet(m){if(!CO)return;
 if(m.t=='bye'){CO.msg='Sua dupla saiu.';CO.net.close();return down()}
 if(CO.host){if(m.t=='hello'){CO.msg='Sua dupla entrou!';render()}if(m.t=='hero'&&HEROES[m.h]){CO.guestH=m.h;CO.msg='Sua dupla já escolheu.';if(CO.pickH===null)render();tryStart()}if(m.t=='act'&&CO.P.length)act(1,m.m);return}
 if(m.t=='state'){const old=B||{};S=m.S;B=m.B?{...m.B,fx:old.fx||[]}:null;screen=m.screen;CO.mate=m.mate;CO.stage=m.stage;CO.won=m.won;CO.offer=[null,m.offer];CO.done=[false,m.done];CO.ready=[m.mate.ready,false];busy=false;
  if(B){const n=performance.now();B.foes.forEach(f=>{f.ht=0;f.at=0});B.poseT=0;B.hurtT=0;B.spinT=0}
  render();for(const e of m.ev){if(e[0]=='n')baseNum(e[1],e[2],e[3],e[4]);if(e[0]=='s')baseSay(e[1]);if(e[0]=='f'&&B&&CARDS[e[1]])B.fx.push({card:CARDS[e[1]],i:e[2],t0:performance.now(),dur:620,x0:e[4]==1?62:30,y0:92,x1:e[3],y1:92})}}}
/* ---------- cliques ---------- */
G.addEventListener('click',ev=>{if(dragged)return;const el=ev.target.closest('[data-a]');if(!el)return;const a=el.dataset.a,v=el.dataset.v,stop=()=>{ev.stopPropagation()};
 if(a=='co'){stop();CO={host:false,P:[],ready:[],done:[],offer:[],ev:[],cur:0,msg:''};screen='coMenu';return render()}
 if(!CO)return;const me=CO.host?0:1,send=m=>CO.host?act(0,m):CO.net&&CO.net.send({t:'act',m});
 if(a=='coExit'||a=='menu'){stop();return leave()}
 if(a=='coHost'){stop();return begin(true,[...Array(6)].map(()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[rnd(31)]).join(''))}
 if(a=='coJoin'){stop();const c=ui.querySelector('#code').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!=6){CO.msg='O código tem 6 letras ou números.';return render()}return begin(false,c)}
 if(a=='coPick'){stop();if(!CO.net)return;CO.msg='Escolhido! Esperando sua dupla…';if(CO.host){CO.pickH=+v;render();tryStart()}else{CO.net.send({t:'hero',h:+v});render()}return}
 if(a=='coTake'){stop();return send({a:'take',k:+v})}
 if(screen!='combat')return;
 if(a=='end'){stop();sel=null;return send({a:'end'})}
 if(a=='drink'){stop();view=null;send({a:'drink',i:+v});return render()}
 if(a=='toss'){stop();view=null;return render()}
 if(a=='foe'){stop();if(sel!==null){send({a:'play',i:sel,t:+v});sel=null}return}
 if(a=='card'){stop();let ok;view0(()=>ok=costOf(cardOf(B.hand[+v]))<=B.en);if(!ok)return;if(sel===+v){sel=null;return send({a:'play',i:+v,t:-1})}sel=+v;return render()}
},true);
render();
