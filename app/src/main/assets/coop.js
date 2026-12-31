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
const PF=['hp','blk','str','v','w','r','spent','dodge','last','draw','hand','disc','c','n','pose','poseT','hurtT','atkd','atkN','extra','seen','tg','spin','dash','px','spinT','en','peca','prom','coroa','usando','ant','enc','fruta','mel'];
function use(i){if(!CO||!CO.host||i===CO.cur||!CO.P[i])return;const a=CO.P[CO.cur];a.S=S;if(B)for(const k of PF)a.B[k]=B[k];CO.cur=i;const b=CO.P[i];S=b.S;if(B)for(const k of PF)B[k]=b.B[k]}
const ids=()=>CO.P.map((p,i)=>i);
const view0=fn=>{if(!CO||!CO.host||!CO.P.length)return fn();const c=CO.cur;use(0);try{fn()}finally{use(c)}};
const baseRender=render,baseFrame=frame,baseNum=num,baseSay=say,baseEffect=effect,baseStart=startTurn,baseEnd=endTurn,baseWin=win,baseLose=lose;
num=(x,y,t,c)=>{if(CO&&CO.host)CO.ev.push(['n',x,y,t,c]);baseNum(x,y,t,c)};
say=t=>{if(CO&&CO.host)CO.ev.push(['s',t]);baseSay(t)};
effect=(card,f)=>{baseEffect(card,f);if(CO&&CO.host){const e=B.fx[B.fx.length-1];e.x0=slot(CO.cur).x+8;e.y0=slot(CO.cur).y-28;CO.ev.push(['f',card.k,e.i,e.x1,CO.cur,e.vr])}};
const lim=v=>Math.max(0,Math.min(5,v|0));
/* o que cada um mostra no grupo: maestria e roupa do próprio aparelho */
const meu=h=>h==null?{h:null,sk:0,mest:0}:{h,sk:roupaDe(h),mest:nivelMestre(h)};
function newPlayer(h,sk=0,mest=0){const hr=HEROES[h],b=h*8;return{h,mest:lim(mest),sk:Math.min(lim(sk),lim(mest)),curse:0,hp:hr.hp,max:hr.hp,gold:60,act:0,deck:startDeck(hr),relics:[],potions:[0],floor:0,pos:null,fast:false,used:0}}
const info=i=>{const p=CO.P[i],pf=i===CO.cur?B:p.B,st=i===CO.cur?S:p.S;return{i,h:st.h,sk:st.sk|0,mest:st.mest|0,hp:Math.max(0,CO.fighting&&pf&&pf.hp!==undefined?pf.hp:st.hp),max:st.max,blk:CO.fighting&&pf&&pf.blk||0,ready:!!CO.ready[i],gone:!!CO.gone[i]}};
const TIMING=['last','seen','tg','pose','poseT','hurtT','spin','spinT','dash','px'];
const queueSync=()=>{if(CO&&CO.host&&!CO.syncT)CO.syncT=setTimeout(()=>{if(CO){CO.syncT=0;sync()}},120)};
function sync(){if(!CO||!CO.host||!CO.net)return;
 if(!CO.P.length){CO.net.send({t:'lobby',list:CO.lobby.map(l=>({id:l.id,h:l.h,sk:l.sk|0,mest:l.mest|0}))});return}
 view0(()=>{const all=ids().map(info);CO.mates=all.filter(m=>m.i);const shared=B&&{type:B.type,turn:B.turn,foes:B.foes.map(({ht,at,...f})=>f)},ev=CO.ev.splice(0);
  for(const i of ids()){if(!i)continue;const q=CO.P[i],mine={};if(B)for(const k of PF)if(!TIMING.includes(k))mine[k]=q.B[k];
   CO.net.send({t:'state',to:CO.lobby[i].id,turnOf:CO.turnOf,screen,S:q.S,B:screen=='combat'&&B?{...shared,...mine}:null,mates:all.filter(m=>m.i!==i),offer:CO.offer[i]||null,done:!!CO.done[i],votes:CO.votes,stage:CO.stage,won:CO.won,ev})}})}
/* ---------- tela ---------- */
const ROOMS=['relic','map','shop','rest','event','chest'];
render=()=>{if(CO&&drag&&dragged){clearTimeout(CO.later);CO.later=setTimeout(()=>{if(CO)render()},150);return}
 const tops=[...ui.querySelectorAll('.cards,.grid,.ficha')].map(e=>e.scrollTop);
 view0(()=>{if(CO&&CO.host&&CO.P.length)CO.mates=ids().slice(1).map(info);
  if(CO&&/^co[A-Z]/.test(screen))coScreen();else{if(CO)CO.html=null;baseRender();
   if(CO&&screen=='combat')partyHud();
   else if(CO&&ROOMS.includes(screen))roomExtra();
   if(screen=='menu'&&!window.claude){const s=ui.querySelector('.scr');if(s)s.insertAdjacentHTML('beforeend','<button class="btn" data-a="co">🤝 Jogar em grupo (até 4)</button>')}}});
 ui.querySelectorAll('.cards,.grid,.ficha').forEach((e,i)=>{if(tops[i])e.scrollTop=tops[i]});queueSync()};
function roomExtra(){const me=CO.host?0:CO.me,who=i=>i===me?'Você':HEROES[i===0&&!CO.host?CO.mates.find(m=>m.i===0).h:CO.host?CO.P[i].S.h:CO.mates.find(m=>m.i===i).h].n;
 if(screen=='map'){const v=Object.entries(CO.votes||{}).map(([i,n])=>`${who(+i)} → caminho ${['de cima','do meio','de baixo'][n]}`);
  ui.insertAdjacentHTML('beforeend',`<div class="votes">Toque num ponto brilhante para votar. ${S.floor==7?'':v.join(' · ')}</div>`)}
 else if(CO.done[me])ui.insertAdjacentHTML('beforeend','<div class="scr waiting"><h2>Esperando o grupo…</h2></div>')}
let lastDraw=0;
frame=now=>{if(now-lastDraw<31)return requestAnimationFrame(frame);lastDraw=now;view0(()=>baseFrame(now))};
/* ---------- formação do grupo: cada um no seu lugar ---------- */
const slot=i=>[{x:24,y:130},{x:60,y:108},{x:96,y:130},{x:132,y:108}][i]||{x:24,y:130};
function party(){const me=CO.host?0:CO.me,mine={i:me,h:S.h,sk:S.sk|0,mest:S.mest|0,hp:B.hp,max:S.max,blk:B.blk,me:true,ready:!!CO.ready[me]};return[mine,...(CO.mates||[])].sort((a,b)=>a.i-b.i)}
const baseHero=drawHero,baseHud=heroHud,baseMove=startMove;
startMove=(c,hits,tx)=>{if(!CO)return baseMove(c,hits,tx);CO.anim={i:CO.cur,k:c.k,hits,tx,t0:performance.now()};CO.ev.push(['m',c.k,hits,tx,CO.cur])};
heroHud=()=>CO?'':baseHud();
drawHero=(now,idle)=>{if(!CO)return baseHero(now,idle);
 for(const p of party().sort((a,b)=>slot(a.i).y-slot(b.i).y)){const at=slot(p.i),an=CO.anim&&CO.anim.i===p.i?CO.anim:null,turn=CO.turnOf===p.i,x=at.x+(turn?5:0);
  if(an&&p.hp>0&&drawMover(vestir(HEROES[p.h],p.sk|0),an,x,at.y,64,now,S.fast?2:1))continue;
  let pose=(idle+p.i)%2;if(p.me&&now<B.hurtT)pose=5;
  g.fillStyle=turn?'#7ee08a99':'#0007';g.fillRect((x-14)|0,at.y,28,3);
  g.globalAlpha=p.hp>0&&!p.gone?1:.3;g.drawImage(sprite(vestir(HEROES[p.h],p.sk|0),pose),(x-32)|0,at.y-64,64,64);g.globalAlpha=1;
  if(p.sk==5&&p.hp>0)for(let i=0;i<5;i++){const u=(now/1400+i/5)%1;g.fillStyle=i%2?'#ffd84a':'#fff';g.globalAlpha=1-u;g.fillRect((x-18+(i*23)%36)|0,(at.y-u*60)|0,2,2)}g.globalAlpha=1;
  if(turn){const b=(Math.sin(now/180)*2)|0;g.fillStyle='#ffd86a';for(let k=0;k<5;k++)g.fillRect((x-4+k)|0,at.y-68+b+k,9-k*2,1)}}};
function partyHud(){const me=CO.host?0:CO.me,mine=CO.turnOf===me,who=party().find(p=>p.i===CO.turnOf);
 ui.querySelector('#relics')?.classList.add('low');
 ui.insertAdjacentHTML('beforeend',`<div class="team">${party().map(p=>`<div class="ally ${p.i===CO.turnOf?'turn':''} ${p.hp>0?'':'down'}"><img src="${pic(HEROES[p.h],p.sk)}" alt=""><div><b>${p.me?'Você':HEROES[p.h].n}</b> <span class="est" title="Maestria">★${p.mest|0}</span><div class="mini"><i style="width:${Math.max(0,p.hp/p.max*100)}%"></i><span>${Math.max(0,p.hp)}/${p.max}${p.blk?' 🛡'+p.blk:''}</span></div><small>${p.gone?'sem conexão':p.hp<=0?'caído':p.i===CO.turnOf?'jogando':p.ready?'já jogou':'na fila'}</small></div></div>`).join('')}</div>
 <div class="turnbar ${mine?'mine':''}">${mine?'SUA VEZ!':who?'Vez de '+HEROES[who.h].n:'Vez dos inimigos'}${B.r&&mine?' · '+M[HEROES[S.h].mk][0]+' '+B.r:''}${mine&&modo()?' · '+modo():''}</div>`);
 const end=ui.querySelector('#end');if(end){end.disabled=!mine||B.hp<=0;end.textContent=B.hp<=0?'Caído':mine?'Passar a vez':'Aguarde'}
 if(!mine)ui.querySelectorAll('#hand .card').forEach(c=>c.classList.add('no'))}
const KEYS='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const pic=(o,sk)=>foto(o.id,sk|0);
function lobbyHTML(){const l=CO.host?CO.lobby:CO.list||[];return`<div class="row">${[0,1,2,3].map(i=>{const p=l[i];return`<div class="panel vaga">${p&&p.h!=null?`<img src="${foto(p.h,p.sk|0)}" alt=""><div><b>${HEROES[p.h].n}</b><br><span class="est">${estrelas(p.mest|0)}</span><br><small>Maestria ${p.mest|0}/5 · ${ROUPAS[p.sk|0]}</small></div>`:`<div>${p?'escolhendo…':'vaga livre'}</div>`}${i==0?'<small class="dono">anfitrião</small>':''}</div>`}).join('')}</div>`}
/* troca de roupa na própria sala */
function roupasSala(){const h=CO.pick;if(h==null)return'';const n=nivelMestre(h),sel=roupaDe(h);
 return`<div class="roupas mini2">${ROUPAS.map((r,i)=>`<button class="roupa r${i} ${i==sel?'on':''} ${i>n?'trava':''}" ${i<=n?`data-a="coSk" data-v="${i}"`:''}><img src="${foto(h,i)}" alt=""><b>${i>n?'🔒 '+i:r}</b></button>`).join('')}</div>`}
function coScreen(){const x=CO,me=x.host?0:x.me;let h='<div class="scr" style="background:#0a0712ee">';
 if(screen=='coMenu')h+=`<h2>Jogar em grupo</h2><div>Um cria a sala. Os outros entram com o código.</div><div class="row"><button class="btn" data-a="coHost">Criar sala</button><button class="btn" data-a="coType">Entrar numa sala</button></div>${x.msg?`<div>${x.msg}</div>`:''}`;
 else if(screen=='coCode')h+=`<h2>Digite o código</h2><div class="code">${(x.typed+'______').slice(0,6).split('').join(' ')}</div><div class="kb">${[...KEYS].map(k=>`<button data-a="coKey" data-v="${k}">${k}</button>`).join('')}<button data-a="coDel" style="grid-column:span 2">⌫</button></div><button class="btn" data-a="coJoin" ${x.typed.length<6?'disabled':''}>Entrar</button>`;
 else if(screen=='coHero'){const l=x.host?x.lobby:x.list||[],can=x.host&&l.length>1&&l.every(p=>p.h!=null);
  h+=`<h2>Sala <span class="code">${x.code}</span></h2><div>${x.msg||''}</div>${lobbyHTML()}${roupasSala()}<div class="grid" style="max-height:${x.pick==null?220:128}px">${HEROES.map(o=>`<button class="hero" data-a="coPick" data-v="${o.id}"><img src="${pic(o,roupaDe(o.id))}" alt=""><b>${o.n}</b>${nivelMestre(o.id)?`<small style="color:#ffd86a">${estrelas(nivelMestre(o.id))}</small>`:''}<small>${o.style}</small></button>`).join('')}</div>${x.host?`<button class="btn" data-a="coStart" ${can?'':'disabled'}>Começar (${l.length}/4)</button>`:''}`}
 else if(screen=='coReward'){const o=x.offer[me],done=x.done[me];h+=`<h2>Vitória!</h2>`+(done||!o?'<div>Esperando o grupo…</div>':`${o.relic?`<div>Relíquia nova: ${RELICS[o.relic][0]} ${RELICS[o.relic][1]}</div>`:''}<div class="cards">${o.cards.map(k=>cardHTML({k,u:0},`data-a="coTake" data-v="${k}"`)).join('')}</div><button class="btn" data-a="coTake" data-v="-1">Pular carta</button>`)}
 else if(screen=='coEnd'){const p=x.won&&x.premio;h+=`<h1>${x.won?'GRUPO CAMPEÃO!':'NOCAUTE'}</h1>${p&&p.n?`<div class="titulo">MAESTRIA ${p.n}/5 <span>${estrelas(p.n)}</span></div><div class="row"><img style="width:120px;height:120px;image-rendering:pixelated" src="${foto(p.h,p.n)}" alt="">${cardHTML({k:HEROES[p.h].mestre[p.n-1].k,u:0})}</div><div>Nova roupa: ${ROUPAS[p.n]} · Nova carta: ${HEROES[p.h].mestre[p.n-1].n}</div>`:''}`}
 h+='<button class="btn" data-a="coExit">Sair</button></div>';if(h!==x.html||!ui.firstChild){x.html=h;ui.innerHTML=h}}
/* ---------- partida: mapa em votação, lutas em grupo, salas individuais ---------- */
const each=fn=>{for(const i of ids()){use(i);fn(i)}use(0)};
function newAct(a){if(a==0)CO.bosses=rollBosses();CO.act=a;CO.floor=0;CO.pos=null;CO.map=genMap();each(()=>{S.act=a;S.floor=0;S.pos=null;S.map=CO.map});openRoom('relic')}
function openRoom(type){CO.fighting=false;CO.done=ids().map(i=>!!CO.gone[i]);CO.votes={};const ev=rnd(EVENTS.length);
 each(()=>{const p={type};if(type=='relic')p.o=relicOpts();if(type=='shop'){const mine=shuf(affCards(S.h).map(c=>c.k)).slice(0,2);p.cards=[...ownOpts(30).filter(k=>!CARDS[k].aff).slice(0,4),...neutralOpts(2),...mine];p.relics=relicOpts();p.pots=shuf([...POTIONS.keys()]).slice(0,3)}
  if(type=='event')p.e=ev;if(type=='chest'){p.relic=relicOpts()[0];addRelic(p.relic)}S.pend=p});
 screen=type;view=null;render()}
function openMap(){CO.fighting=false;CO.votes={};CO.done=[];each(()=>{S.floor=CO.floor;S.pos=CO.pos;S.map=CO.map;S.pend=null});screen='map';view=null;render()}
function nextFloor(){CO.map[CO.floor][CO.pos].done=1;CO.floor++;openMap()}
const reachable=i=>CO.map[CO.floor][i]&&(CO.floor==0||CO.map[CO.floor-1][CO.pos].to.includes(i));
function countVotes(){const live=ids().filter(i=>!CO.gone[i]);if(!live.length||!live.every(i=>CO.votes[i]!==undefined))return render();
 const tally={};live.forEach(i=>tally[CO.votes[i]]=(tally[CO.votes[i]]||0)+1);const top=Math.max(...Object.values(tally)),tied=Object.keys(tally).filter(k=>tally[k]==top).map(Number);
 CO.pos=tied.includes(CO.votes[0])?CO.votes[0]:pick(tied);const t=CO.map[CO.floor][CO.pos].t;each(()=>{S.pos=CO.pos;S.floor=CO.floor});
 if(['fight','elite','boss'].includes(t))coFight(t);else openRoom(t)}
/* escolhas feitas dentro de uma sala, cada um com o seu ouro e baralho */
function roomDo(i,k,v){if(!ROOMS.includes(screen)||CO.done[i])return;use(i);const p=S.pend;let done=false;
 if(k=='relic'&&p.o&&p.o.includes(v)){addRelic(v);done=true}
 if(k=='next'&&(screen=='shop'||screen=='chest'))done=true;
 if(screen=='shop'){if(k=='buy'){const c=p.cards[v];if(c!=null&&S.gold>=price(c)){S.gold-=price(c);S.deck.push({k:c,u:0});p.cards[v]=null}}
  if(k=='buyr'&&p.relics[v]&&S.gold>=150){S.gold-=150;addRelic(p.relics[v]);p.relics[v]=null}
  if(k=='buyp'){const q=p.pots[v];if(q!=null&&S.gold>=potPrice(POTIONS[q])&&S.potions.length<3){S.gold-=potPrice(POTIONS[q]);S.potions.push(q);p.pots[v]=null}}
  if(k=='purge'&&!p.purged&&S.gold>=75&&S.deck[v]){S.deck.splice(v,1);S.gold-=75;p.purged=1}}
 if(screen=='rest'){if(k=='heal'){S.hp=Math.min(S.max,S.hp+Math.round(S.max*.3));done=true}if(k=='forge'&&S.deck[v]){S.deck[v].u=1;done=true}}
 if(screen=='event'&&k=='ev'&&EVENTS[p.e][3][v]){EVENTS[p.e][3][v][1]();done=true}
 if(done)CO.done[i]=true;use(0);advanceCo()}
function coFight(type){use(0);CO.fighting=true;const N=CO.P.length;
 S.bosses=CO.bosses;const list=[rival(type)];if(type=='fight'&&(CO.floor>2||CO.act>0)&&Math.random()<.4)list.push(rival(type));const add=ACTS[S.act].add,m=1.06*(list.length>1?.65:1)*N;
 B={type,turn:0,en:0,fx:[],foes:list.map(e=>({...e,pat:e.pat.map(t=>t.replace(/a(\d+)/,(q,v)=>'a'+(+v+(type=='boss'?0:add>>1)+(S.act?1:0)))),max:Math.round(e.hp*m),hp:Math.round(e.hp*m),blk:0,str:0,v:0,w:0,p:0,i:0,phase:1,ht:0,at:0}))};
 screen='combat';view=null;CO.ready=[];CO.over=false;CO.turnOf=0;CO.anim=null;
 for(const i of ids()){use(i);Object.assign(B,{hp:S.hp,blk:has('pedra')?10:0,str:has('dente')?1:0,v:0,w:0,r:0,spent:0,dodge:0,last:null,draw:shuf(S.deck.map(x=>({...x}))),hand:[],disc:[],c:{},n:0,pose:0,poseT:0,hurtT:0,atkd:false,atkN:0,extra:0,seen:new Set(),tg:null,spin:false,dash:0,px:undefined,spinT:0,peca:null,prom:0,coroa:false,usando:false,ant:undefined,enc:false,fruta:0,mel:false});
  if(has('sal'))B.foes.forEach(f=>f.v=2);if(has('figa'))B.foes.forEach(f=>f.w=2);hook('start');fire('start')}
 startTurn()}
startTurn=()=>{if(!CO)return baseStart();B.turn++;CO.ready=[];
 for(const i of ids()){use(i);if(B.hp<=0||CO.gone[i]){CO.ready[i]=true;B.hand=[];continue}if(B.turn>1)B.blk=mech().keep?mech().keep(B.blk):0;
  B.en=3+(has('coroa')?1:0)+(B.turn==1&&has('vela')?1:0)+(has('ampulheta')&&B.turn%3==0?2:0)-(B.sap||0);B.sap=0;B.last=null;B.atkd=false;B.n=0;hook('turn');fire('turn');draw(5+(has('sino')?1:0)+(B.turn==1&&has('pena')?2:0)+(B.extra||0),true);B.extra=0}
 busy=false;if(!alive().length){use(0);return win()}passTurn((B.turn-1)%CO.P.length)};
/* passa a vez para o próximo lutador de pé que ainda não jogou */
function passTurn(from){const N=CO.P.length;for(let k=0;k<N;k++){const i=(from+k)%N;if(!CO.ready[i]&&!CO.gone[i]){CO.turnOf=i;use(0);say('Vez de '+HEROES[CO.P[i].S.h].n);return render()}}use(0);return enemyPhase()}
async function enemyPhase(){busy=true;CO.turnOf=-1;if(B.foes.some(f=>f.hp>0&&f.trait=='drain')&&B.turn%3==0)each(()=>B.sap=1);for(const i of ids()){use(i);if(B.hp<=0||CO.gone[i])continue;hook('end');fire('end');B.disc.push(...B.hand);B.hand=[];if(has('casco'))B.blk+=3}
 use(0);render();
 for(const f of B.foes){if(f.hp<=0)continue;f.blk=0;use(0);bossTurn(f);if(f.p){hurt(f,f.p,true);f.p--;await sleep(300);if(f.hp<=0)continue}
  for(const m of f.pat[f.i%f.pat.length].split(' ')){const k=m[0],[v,n]=m.slice(1).split('x').map(Number);
   if(k=='a')for(let h=0;h<(n||1)+(f.trait=='swift'&&f.hp<f.max/2?1:0)&&f.hp>0;h++){const up_=standing();if(!up_.length)return lose();f.at=performance.now()+260;await sleep(220);
     /* em grupos maiores cada golpe atinge mais de um lutador */
     for(const t of shuf(up_).slice(0,Math.ceil(CO.P.length/2))){use(t);
     if(B.dodge){B.dodge--;say(HEROES[S.h].n+' esquivou');continue}
     if(f.trait=='crush')B.blk=B.blk/2|0;let d=Math.max(0,Math.floor((v+f.str)*(f.w?.75:1)*(B.v?1.5:1)));const bl=Math.min(B.blk,d);B.blk-=bl;d-=bl;B.hp-=d;B.hurtT=performance.now()+260;say(`${HEROES[S.h].n}: ${d?'−'+d:'defendeu'}`);
     if(f.trait=='vamp')f.hp=Math.min(f.max,f.hp+d);hook('hurt',bl,d,f);if(d||bl)fire('hurt',bl,d,f);if(has('espinho'))hurt(f,3,true)}render()}
   if(k=='b')f.blk+=v;if(k=='s')f.str+=v;if(k=='w'||k=='v')for(const i of ids()){use(i);B[k]+=v}}
  f.i++;if(f.w)f.w--;if(f.v)f.v--;render();await sleep(200)}
 for(const i of ids()){use(i);if(B.w)B.w--;if(B.v)B.v--;if(B.hp>0)playerCurse()}
 use(0);if(!alive().length)return win();if(!standing().length)return lose();startTurn()}
const standing=()=>ids().filter(i=>{use(i);return B.hp>0&&!CO.gone[i]});
win=async()=>{if(!CO)return baseWin();if(CO.over)return;CO.over=true;busy=true;render();await sleep(700);
 each(i=>{fire('win');S.hp=B.hp<=0?Math.round(S.max*.25):Math.min(S.max,B.hp+8+(has('raiz')?8:0));gold(B.type=='boss'?90:B.type=='elite'?50:22);
  const relic=B.type=='elite'?relicOpts()[0]:null;addRelic(relic);if(S.potions.length<3&&Math.random()<.4)S.potions.push(rnd(POTIONS.length));CO.offer[i]={cards:cardOpts(),relic};CO.done[i]=!!CO.gone[i]});
 CO.boss=B.type=='boss';CO.fighting=false;busy=false;if(CO.boss&&CO.act==2){CO.won=true;use(0);premio();screen='coEnd'}else screen='coReward';render()};
lose=()=>{if(!CO)return baseLose();CO.won=false;CO.over=true;screen='coEnd';busy=false;render()};
/* vitória em grupo sobe a maestria: cada aparelho guarda a do próprio lutador, uma vez por partida.
   Grava com a run solo (saved) para não trocá-la pela do grupo. */
function premio(){if(!CO||CO.contou||!S)return;CO.contou=true;const h=S.h,n=nivelMestre(h);best.w=best.w||{};best.w[h]=n+1;CO.premio={h,n:n<5?n+1:0};
 try{localStorage.setItem(KEY,JSON.stringify({S:saved,best}))}catch(e){}}
/* ---------- ações (uma de cada vez) ---------- */
function act(i,m){CO.chain=CO.chain.then(()=>run(i,m)).catch(e=>{console.error(e);busy=false})}
async function run(i,m){if(!CO)return;
 if(m.a=='take'&&screen=='coReward'){if(CO.done[i])return;use(i);if(CO.offer[i].cards.includes(m.k))S.deck.push({k:m.k,u:0});CO.done[i]=true;use(0);return advanceCo()}
 if(m.a=='vote'&&screen=='map'){if(!reachable(m.n))return;CO.votes[i]=m.n;return countVotes()}
 if(m.a=='do')return roomDo(i,m.k,m.v);
 if(m.a=='toss'){use(i);S.potions.splice(m.i,1);use(0);return render()}
 if(m.a=='check')return advanceCo();
 if(screen!='combat'||CO.over||CO.ready[i]||i!==CO.turnOf)return;use(i);
 if(B.hp>0){if(m.a=='play')await play(m.i,m.t);
  if(!CO||screen!='combat')return;use(i);
  if(m.a=='drink'&&S.potions[m.i]!==undefined)await drink(m.i);
  if(m.a=='end')CO.ready[i]=true}
 if(!CO)return;use(0);await advanceCo()}
async function advanceCo(){if(!CO||!CO.P.length)return;const all=a=>ids().every(i=>a[i]||CO.gone[i]);
 if(screen=='coReward'){if(!all(CO.done))return render();CO.over=false;if(CO.boss){each(()=>S.hp=Math.min(S.max,S.hp+Math.round(S.max*.5)));return newAct(CO.act+1)}return nextFloor()}
 if(screen=='map')return countVotes();
 if(ROOMS.includes(screen)){if(!all(CO.done))return render();return screen=='relic'?openMap():nextFloor()}
 if(screen=='combat'&&!CO.over){if(all(CO.ready))return enemyPhase();if(CO.ready[CO.turnOf]||CO.gone[CO.turnOf])return passTurn(CO.turnOf+1)}render()}
/* ---------- rede ---------- */
function leave(){if(CO&&CO.net){CO.net.send({t:'bye',id:CO.id,host:CO.host});CO.net.close()}if(CO)clearInterval(CO.beat);CO=null;S=null;B=null;busy=false;sel=null;view=null;screen='menu';render()}
function over(msg){if(CO.net)CO.net.close();clearInterval(CO.beat);const c=newCo();c.msg=msg;CO=c;S=null;B=null;busy=false;screen='coMenu';render()}
const newCo=()=>({host:false,P:[],lobby:[],ready:[],done:[],gone:[],offer:[],ev:[],seen:[],mates:[],cur:0,msg:'',typed:'',id:Math.random().toString(36).slice(2,10),stage:0,chain:Promise.resolve()});
function begin(host,code){const id=CO.id;CO=newCo();Object.assign(CO,{id,host,code,msg:'Conectando…',pick:null,last:Date.now()});
 if(host)CO.lobby=[{id,h:null}];screen='coHero';render();
 CO.net=connect(code,host?'h':'g',onNet,up=>{if(!CO)return;CO.msg=up?(host?'Mande o código para o grupo e escolha seu lutador.':'Procurando a sala…'):'Reconectando…';if(up&&!host)hello();if(!CO.P.length&&!B)render()});
 CO.beat=setInterval(beat,2000)}
const hello=()=>CO.net.send({t:'hello',id:CO.id,...meu(CO.pick)});
/* a cada 2 s todos repetem o que importa: nada se perde se uma mensagem falhar */
function beat(){if(!CO||!CO.net)return;const now=Date.now();
 if(!CO.host){hello();if(now-CO.last>60000){CO.msg='O anfitrião não responde. Confira o código.';if(screen=='coHero')render()}return}
 if(CO.P.length){let changed=false;for(const i of ids()){if(!i)continue;const g=now-CO.seen[i]>25000;if(g&&!CO.gone[i]){CO.gone[i]=true;changed=true}}if(changed)act(0,{a:'check'})}
 else{const n=CO.lobby.length;CO.lobby=CO.lobby.filter((l,i)=>!i||now-l.seen<15000);if(n!=CO.lobby.length)render()}
 sync()}
function coStart(){if(!CO.host||CO.P.length||CO.lobby.length<2||CO.lobby.some(l=>l.h==null))return;
 CO.P=CO.lobby.map(l=>({S:newPlayer(l.h,l.sk,l.mest),B:{}}));CO.seen=CO.lobby.map(()=>Date.now());CO.cur=0;S=CO.P[0].S;B=null;newAct(0)}
function onNet(m){if(!CO)return;
 if(CO.host){
  const i=CO.lobby.findIndex(l=>l.id===m.id);
  if(m.t=='hello'){const h=HEROES[m.h]?m.h:null,mest=lim(m.mest),sk=Math.min(lim(m.sk),mest);
   if(!CO.P.length){if(i<0){if(CO.lobby.length>=4)return;CO.lobby.push({id:m.id,h,sk,mest,seen:Date.now()});render()}else{const l=CO.lobby[i];l.seen=Date.now();if(l.h!==h||l.sk!==sk||l.mest!==mest){Object.assign(l,{h,sk,mest});render()}else CO.net.send({t:'lobby',list:CO.lobby.map(l=>({id:l.id,h:l.h,sk:l.sk|0,mest:l.mest|0}))})}}
   else if(i>0){CO.seen[i]=Date.now();if(CO.gone[i]){CO.gone[i]=false;sync()}}}
  if(i>0&&m.t=='bye'){if(CO.P.length){CO.gone[i]=true;act(0,{a:'check'})}else{CO.lobby.splice(i,1);render()}}
  if(i>0&&m.t=='act'&&CO.P.length&&m.m&&m.m.a!='check'){CO.seen[i]=Date.now();act(i,m.m)}
  return}
 if(m.t=='bye'){if(m.host)over('O anfitrião saiu.');return}
 if(m.t=='lobby'){CO.last=Date.now();const k=m.list.findIndex(l=>l.id===CO.id);if(k<0){CO.msg=m.list.length>=4?'A sala está cheia.':'Entrando…';return render()}CO.me=k;CO.list=m.list;CO.msg=CO.pick==null?'Você entrou! Escolha seu lutador.':'Pronto. Esperando o anfitrião começar.';if(screen=='coHero')render();return}
 if(m.t=='state'&&m.to===CO.id){CO.last=Date.now();const key=JSON.stringify([m.screen,m.S,m.B,m.mates,m.offer,m.done,m.votes,m.stage,m.turnOf]),old=B||{};
  if(key!==CO.key){const changedScreen=screen!==m.screen;CO.key=key;S=m.S;B=m.B?{...m.B,fx:old.fx||[],poseT:old.poseT||0,pose:old.pose||0,hurtT:old.hurtT||0}:null;screen=m.screen;CO.P=[];CO.me=CO.me||1;CO.mates=m.mates;CO.won=m.won;CO.votes=m.votes;CO.turnOf=m.turnOf;CO.offer=[];CO.offer[CO.me]=m.offer;CO.done=[];CO.done[CO.me]=m.done;CO.ready=[];CO.ready[CO.me]=!!(B&&CO.sent===B.turn+':'+S.act+':'+S.floor);CO.fighting=screen=='combat';busy=false;if(screen=='coEnd'&&m.won)premio();if(changedScreen){view=null;sel=null}
   if(B)B.foes.forEach(f=>{f.ht=0;f.at=0});render()}
  for(const e of m.ev){if(e[0]=='n')baseNum(e[1],e[2],e[3],e[4]);if(e[0]=='s')baseSay(e[1]);if(e[0]=='f'&&B&&CARDS[e[1]]){const at=slot(e[4]);B.fx.push({card:CARDS[e[1]],i:e[2],vr:e[5],t0:performance.now(),dur:620,x0:at.x+8,y0:at.y-28,x1:e[3],y1:92})}if(e[0]=='m'&&CARDS[e[1]])CO.anim={i:e[4],k:e[1],hits:e[2],tx:e[3],t0:performance.now()}}}}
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
 if(a=='coPick'){stop();CO.pick=+v;if(CO.host){Object.assign(CO.lobby[0],meu(+v));render()}else{hello();CO.msg='Escolhido! Esperando o anfitrião.';render()}return}
 if(a=='coSk'){stop();if(CO.pick==null)return;best.skin=best.skin||{};best.skin[CO.pick]=+v;save();if(CO.host)Object.assign(CO.lobby[0],meu(CO.pick));else hello();return render()}
 if(a=='coStart'){stop();return coStart()}
 if(a=='coTake'){stop();return send({a:'take',k:+v})}
 const room=(k,x)=>send({a:'do',k,v:x});
 if(a=='toss'){stop();view=null;send({a:'toss',i:+v});return render()}
 if(ROOMS.includes(screen)){
  if(a=='node'){stop();return send({a:'vote',n:+v})}
  if(a=='relic'){stop();return room('relic',v)}
  if(['buy','buyr','buyp','ev'].includes(a)){stop();return room(a,+v)}
  if(['next','heal'].includes(a)){stop();return room(a)}
  if(a=='purge'||a=='forge'){stop();return deckView(a=='purge'?'Remover qual carta?':'Aprimorar qual carta?',a)}
  if(a=='dk'&&view){stop();const k=view.mode;view=null;room(k,+v);return render()}
  return}
 if(screen!='combat')return;
 if(a=='end'){stop();sel=null;if(!CO.host){CO.sent=B.turn+':'+S.act+':'+S.floor;CO.ready[CO.me]=true;render()}return send({a:'end'})}
 if(a=='drink'){stop();view=null;send({a:'drink',i:+v});return render()}
 if(a=='foe'){stop();if(sel!==null){send({a:'play',i:sel,t:+v});sel=null}return}
 if((a=='card'||a=='foe'||a=='end'||a=='drink')&&CO.turnOf!==(CO.host?0:CO.me)){stop();return baseSay('Espere a sua vez')}
 if(a=='card'){stop();let ok;view0(()=>ok=costOf(cardOf(B.hand[+v]))<=B.en);if(!ok)return;if(sel===+v){sel=null;return send({a:'play',i:+v,t:-1})}sel=+v;return render()}
},true);
render();
