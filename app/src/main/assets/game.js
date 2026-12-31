const G=document.getElementById('g'),cv=document.getElementById('cv'),ui=document.getElementById('ui'),g=cv.getContext('2d');let W=960,rot=false;
function fit(){const iw=innerWidth,ih=innerHeight;rot=ih>iw;const a=rot?ih:iw,b=rot?iw:ih;W=Math.round(Math.max(810,Math.min(1170,540*a/b))/3)*3;G.style.width=W+'px';G.style.transform=`translate(-50%,-50%) rotate(${rot?90:0}deg) scale(${Math.min(a/W,b/540)})`;cv.width=W/3;g.imageSmoothingEnabled=false}
addEventListener('resize',()=>{fit();render()});
const rnd=n=>Math.random()*n|0,pick=a=>a[rnd(a.length)],shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},sleep=ms=>new Promise(r=>setTimeout(r,S&&S.fast?ms/2.5:ms));
let AC,mute=false;
function snd(f,d=.12,type='square',v=.05,slide=.5){if(mute)return;try{AC=AC||new AudioContext();const o=AC.createOscillator(),gn=AC.createGain(),t=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*slide,t+d);gn.gain.setValueAtTime(Math.min(.45,v*2.8),t);gn.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(gn).connect(AC.destination);o.start();o.stop(t+d)}catch(e){}}
/* inimigos: rivais dos 40 estilos, em cores sombrias */
const PAT=[['a7','a5 b5','s1','a9'],['a5x2','b8','a8','v1'],['w1','a9','a4x2 b4'],['a6','a6 s1','a11']];
const ACTS=[{n:'Ato 1 · Dojo ao Entardecer',hp:30,add:0,boss:['Mestre Tronco','#5a3a24','#e0b060',120,['a10','b12 s2','a5x3','a14']]},
{n:'Ato 2 · Telhados de Neon',hp:52,add:4,boss:['Rainha da Gaiola','#2a1850','#40e0ff',200,['a14','w2 b14','a7x3','s3']]},
{n:'Ato 3 · Arena do Vulcão',hp:76,add:8,boss:['O Invicto','#1a0a0c','#ff3a2a',300,['a18','b18 s2','a8x3','v2 a12','a24']]}];
let S=null,B=null,sel=null,busy=false,screen='menu',view=null,saved=null,best={wins:0,champ:{},ch:{},pick:{},w:{},skin:{}},curse=0;
/* desafios: cumulativos, liberados por lutador vencendo os 3 atos */
const DESAFIOS=['Inimigos com +8% de vida','Inimigos causam +1 de dano','Você tem -8 de vida máxima','Campeões começam com +2 de Força','Mercado 25% mais caro','Descanso cura 20% em vez de 30%','Chefes com +15% de vida','Inimigos começam com 8 de bloqueio','Cura depois da luta cai de 8 para 4','Inimigos com +1 de Força e +10% de vida'];
const lv=()=>(S&&S.lv)||0,liberado=h=>best.champ[h]?Math.max(1,(best.ch||{})[h]||0):0,caro=v=>lv()>=5?Math.round(v*1.25):v,sono=()=>lv()>=6?.2:.3;
const KEY='punhos-v1';const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({S:S||saved,best}))}catch(e){}};
try{const j=JSON.parse(localStorage.getItem(KEY));if(j){saved=j.S;best=j.best||best}}catch(e){}
const has=r=>S.relics.includes(r),H=()=>vestir(HEROES[S.h],S.sk|0),mech=()=>M[H().mk][2];
const cardOf=x=>CARDS[x.k];
const fire=(ev,...a)=>{for(const r of S.relics)RELICS[r][3]?.[ev]?.(...a)};
function newRun(h){const hr=HEROES[h],b=h*8;saved=null;const n=Math.min(curse,liberado(h)),hp=hr.hp-(n>=3?8:0);curse=0;S={h,lv:n,sk:roupaDe(h),mest:nivelMestre(h),hp,max:hp,gold:60,act:0,deck:startDeck(hr),relics:[],potions:[],floor:0,pos:null,fast:false,used:0,bosses:rollBosses()};startAct()}
function startAct(){S.map=genMap();S.floor=0;S.pos=null;S.pend={type:'relic'};go('relic')}
function genMap(){const m=[];for(let f=0;f<8;f++){if(f==7){m.push([{t:'boss',to:[]}]);continue}m.push([0,1,2].map(i=>({t:f==0?'fight':f==6?'rest':f==3&&i==1?'chest':pick(['fight','fight','fight','event','event','shop','rest',...(f>2?['elite','elite']:[])]),to:[]})))}
 for(let f=0;f<6;f++)m[f].forEach((n,i)=>{n.to=[i];const j=i+(Math.random()<.5?-1:1);if(j>=0&&j<3&&Math.random()<.65)n.to.push(j)});m[6].forEach(n=>n.to=[0]);return m}
function go(s){screen=s;sel=null;if(s!='combat')save();render()}
function addRelic(r){if(!r)return;S.relics.push(r);if(r=='coracao'){S.max+=15;S.hp+=15}}
const relicOpts=()=>{const free=Object.keys(RELICS).filter(r=>!S.relics.includes(r)&&(RELICS[r][4]===undefined||RELICS[r][4]===S.h)),out=shuf(free).slice(0,3),mine='x'+S.h;if(free.includes(mine)&&!out.includes(mine)&&Math.random()<.2)out[0]=mine;return out};
const weigh=l=>shuf(l.flatMap(c=>Array([4,3,2][c.r]).fill(c.k))).filter((v,i,a)=>a.indexOf(v)==i);
/* cartas do lutador (menos as básicas) e, à parte, as neutras */
const ownOpts=n=>{const b=basics(H());const m=HEROES[S.h].mestre.filter(c=>c.mestre<=(S.mest||0)),out=weigh([...H().cards.filter(c=>!b.includes(c)),...affCards(S.h),...m]).slice(0,n);
 /* maestria: chance extra de uma carta ★ aparecer */if(m.length&&Math.random()<.3){const k=pick(m).k;if(!out.includes(k))out[out.length-1]=k}return out},neutralOpts=n=>weigh(NEUTRAL).slice(0,n);
const cardOpts=(n=3)=>{const own=ownOpts(n),neu=neutralOpts(n);return Array.from({length:n},()=>Math.random()<.3?neu.pop():own.pop())};
const gold=n=>S.gold+=Math.round(n*(has('moeda')?1.5:1));
const up=(k,v,u)=>!u?v:k=='a'||k=='b'?Math.ceil(v*1.25):k=='x'||k=='e'?v:v+1;
function text(x){const c=cardOf(x);return Object.entries(c.f).map(([k,v])=>{v=up(k,v,x.u);if(k=='z')return AFF[c.h][2].replaceAll('{v}',v);return{a:`Dano ${v}${c.all?' em todos':''}`,x:`${v} golpes`,b:`Bloqueio ${v}`,d:`Compra ${v}`,e:`+${v} energia`,v:`Vulnerável ${v}`,w:`Fraqueza ${v}`,p:`Veneno ${v}${c.all&&!c.f.a?' em todos':''}`,s:`+${v} Força`,h:`Cura ${v}, exaure`}[k]}).join('. ')+'.'}
/* ---------- combate ---------- */
const alive=()=>B.foes.filter(f=>f.hp>0);
const willAtk=f=>f&&f.pat[f.i%f.pat.length].includes('a');
const hook=(n,...a)=>mech()[n]?.(...a);
const costOf=c=>mech().cost?mech().cost(c):c.c;
function rival(type){const A=ACTS[S.act];
 if(type=='boss'){S.bosses=S.bosses||rollBosses();const id=S.bosses[S.act],b=BOSSES[id],up_=S.act*3-2;return{n:b.n+' · '+TRAITS[b.trait][0],trait:b.trait,hp:[110,175,260][S.act],pat:b.pat.map(t=>t.replace(/a(\d+)/,(q,v)=>'a'+(+v+up_))),big:2,look:{id:300+id,skin:id%3,hair:id%2?'#100808':'#d8d0c8',cut:b.cut,gi:b.gi,trim:b.trim,wp:b.wp,mk:b.trait=='cap'?'peso':''}}}
 let h;do h=pick(HEROES);while(h.id==S.h);const el=type=='elite';
 const tr=el?pick(Object.keys(TRAITS)):null;return{n:(el?'Campeão ':'')+h.n+' · '+(tr?TRAITS[tr][0]:h.style),trait:tr,hp:Math.round(A.hp*(el?2.2:1)),pat:el?['a10','b10 s2','a5x3','a13']:pick(PAT),big:el?1.35:1,look:{...h,id:200+h.id,gi:shade(h.gi,.6),trim:el?'#ff3355':shade(h.trim,.8),mk:h.mk}}}
function fight(type){let list=[rival(type)];if(type=='fight'&&(S.floor>2||S.act>0)&&Math.random()<.4)list.push(rival(type));
 const n=lv(),boss=type=='boss',m=1.06*(n>=1?1.08:1)*(n>=7&&boss?1.15:1)*(n>=10?1.1:1)*(list.length>1?.65:1)*[1,.92,.85][S.act],add=ACTS[S.act].add-[0,1,3][S.act];
 const mais=(S.act?1:0)+(n>=2?1:0),forca=(n>=4&&type=='elite'?2:0)+(n>=10?1:0);
 B={type,turn:0,en:0,hp:S.hp,blk:has('pedra')?10:0,str:has('dente')?1:0,c:{},n:0,v:0,w:0,r:0,spent:0,dodge:0,last:null,draw:shuf(S.deck.map(x=>({...x}))),hand:[],disc:[],fx:[],pose:0,poseT:0,hurtT:0,
 foes:list.map(e=>({...e,pat:e.pat.map(t=>t.replace(/a(\d+)/,(q,v)=>'a'+(+v+(boss?0:add>>1)+mais))),max:Math.round(e.hp*m),hp:Math.round(e.hp*m),blk:n>=8?8:0,str:forca,v:has('sal')?2:0,w:has('figa')?2:0,p:0,i:rnd(type=='boss'?1:e.pat.length),phase:1,ht:0,at:0,shown:1}))};
 screen='combat';hook('start');fire('start');if(type=='boss')say(list[0].n);startTurn()}
function startTurn(){B.turn++;if(B.turn>1)B.blk=mech().keep?mech().keep(B.blk):0;B.en=3+(has('coroa')?1:0)+(B.turn==1&&has('vela')?1:0)+(has('ampulheta')&&B.turn%3==0?2:0)-(B.sap||0);B.sap=0;B.last=null;B.atkd=false;B.n=0;hook('turn');fire('turn');draw(5+(has('sino')?1:0)+(B.turn==1&&has('pena')?2:0)+(B.extra||0),true);B.extra=0;busy=false;if(!alive().length)return win();if(B.hp<=0)return lose();render()}
function draw(n,opening){while(n--){if(!B.draw.length){B.draw=shuf(B.disc);B.disc=[]}if(!B.draw.length||B.hand.length>=9)break;B.hand.push(B.draw.pop());if(!opening)hook('drawn')}}
const foeX=i=>W/3-(B.type=='boss'?56:34)-(B.foes.length-1-i)*62,HX=52,FY=92;
function num(x,y,t,col){const n=document.createElement('div');n.className='num';n.style.cssText=`left:${x*3-20+rnd(30)}px;top:${y*3-20}px;color:${col}`;n.textContent=t;G.append(n);setTimeout(()=>n.remove(),900)}
function say(t){const e=document.createElement('div');e.id='toast';e.textContent=t;G.append(e);setTimeout(()=>e.remove(),1200)}
function shake(){cv.classList.remove('shake');void cv.offsetWidth;cv.classList.add('shake')}
function heal(n){B.hp=Math.min(S.max,B.hp+n);num(HX,FY-20,'+'+n,'#7f7')}
const bossTurn=f=>{const t=f.trait,n=S.act+1;f.str=Math.max(-6,f.str);if(B.turn>15)f.str+=1;if(t=='regen')f.hp=Math.min(f.max,f.hp+4*n);if(t=='shell')f.blk+=4*n;if(t=='rage')f.str+=1;if(t=='last'&&f.hp<f.max/2&&!f.rage){f.rage=1;f.str+=5}if(t=='ward'&&B.turn%3==0){f.p=f.w=f.v=0;f.str=Math.max(0,f.str)}};
/* traços que mexem no jogador da vez */
const playerCurse=()=>{for(const f of alive()){if(f.trait=='hex'&&B.turn%2==0)B.w+=1;if(f.trait=='mark'&&B.turn%3==0)B.v+=1;if(f.trait=='bleed'&&B.turn%2==0)B.hp=Math.max(1,B.hp-4)}};
function hurt(f,d,pierce){if(!f||f.hp<=0)return;d=Math.max(0,d|0);if(f.trait=='cap')d=Math.min(d,30);if(f.trait=='thorn'&&!pierce&&d)B.hp=Math.max(1,B.hp-1);const a=pierce?0:Math.min(f.blk,d);f.blk-=a;d-=a;f.hp=Math.max(0,f.hp-d);f.ht=performance.now();if(f.hp<=0)fire('kill');num(foeX(B.foes.indexOf(f)),FY-22,d||'DEF','#fff');snd(140+rnd(60),.14,'sawtooth',.08);
 if(B.type=='boss'&&f.hp>0){const need=f.hp<f.max*.33?3:f.hp<f.max*.66?2:1;if(need>f.phase){f.phase=need;f.str+=2+S.act;f.blk+=10+S.act*5;f.p=0;f.pat=need==2?[...f.pat,'w2 b8']:['a'+(6+S.act*3)+'x3','s2 b'+(10+S.act*4),'a'+(18+S.act*5)];f.i=0;say(need==2?'SEGUNDA FORMA':'FORMA FINAL');shake();snd(70,.8,'sawtooth',.12)}}}
function effect(card,f){const i=B.foes.indexOf(f),self=['escudo','cura','furia','foco'].includes(kind(card));B.fx.push({card,vr:B.vr||0,i:self?-1:i,t0:performance.now(),dur:S.fast?300:620,x0:B.dash&&!self?B.dash-10:HX,y0:FY,x1:self?HX:foeX(i<0?0:i),y1:FY})}
async function play(hi,ti){const x=B.hand[hi];if(busy||!x)return;const c=cardOf(x),cost=costOf(c);if(cost>B.en)return;busy=true;sel=null;
 B.en-=cost;B.hand.splice(hi,1);const F={};for(const k in c.f)F[k]=up(k,c.f[k],x.u);
 let tgt=B.foes[ti]?.hp>0?B.foes[ti]:alive()[0];
 hook('pre',c,tgt);B.vr=variant(c);const all=c.all||!!hook('aoe'),atk=F.a!==undefined;render();say(c.n);
 if(atk){B.atkd=true;const k=kind(c),far=k=='tiro'||k=='chicote';let hits=F.x||1;if(mech().hits)hits=mech().hits(hits);
  B.dash=far?0:foeX(B.foes.indexOf(tgt))-(k=='pega'?36:50);startMove(c,hits,far?HX+90:B.dash);await sleep(240);
  for(let h=0;h<hits;h++){const ts=all?alive():[tgt.hp>0?tgt:alive()[0]].filter(Boolean);if(!ts.length)break;
   ts.forEach(f=>effect(c,f));await sleep(h?150:220);
   ts.forEach(f=>{let d=F.a+B.str;if(mech().dmg)d=mech().dmg(d,c,f);if(B.w)d*=.75;if(f.v)d*=1.5;hurt(f,d);hook('onhit',f)});render()}
  await sleep(180);B.dash=0;if(c.c>=3)shake()}
 else{startMove(c,1,HX+90);await sleep(120);effect(c,tgt);snd(380,.2,'triangle',.07,2);await sleep(300)}
 if(F.b){B.blk+=F.b;num(HX,FY-20,'+'+F.b,'#8fd0ff')}if(F.e)B.en+=F.e;if(F.s)B.str+=F.s;if(F.h)heal(F.h);
 (all?alive():[tgt]).forEach(f=>{if(F.v)f.v+=F.v;if(F.w)f.w+=F.w;if(F.p)f.p+=F.p});
 hook('after',c,tgt);if(!F.h)B.disc.push(x);if(F.d)draw(F.d);
 if(F.z!==undefined){AFF[c.h][3](F.z,tgt,c);render()}
 fire('card',c,tgt);B.n++;B.last=c;
 await sleep(200);busy=false;if(!alive().length)return win();render()}
async function endTurn(){if(busy)return;busy=true;sel=null;hook('end');fire('end');B.disc.push(...B.hand);B.hand=[];if(has('casco'))B.blk+=3;render();
 if(B.foes.some(f=>f.hp>0&&f.trait=='drain')&&B.turn%3==0)B.sap=1;
 for(const f of B.foes){if(f.hp<=0)continue;f.blk=0;bossTurn(f);if(f.p){hurt(f,f.p,true);if(!mech().holdP)f.p--;await sleep(300);if(f.hp<=0)continue}
  for(const m of f.pat[f.i%f.pat.length].split(' ')){const k=m[0],[v,n]=m.slice(1).split('x').map(Number);
   if(k=='a')for(let h=0;h<(n||1)+(f.trait=='swift'&&f.hp<f.max/2?1:0)&&f.hp>0;h++){f.at=performance.now()+260;await sleep(220);
     if(B.dodge){B.dodge--;num(HX,FY-20,'ESQUIVA','#c9a0ff');continue}
     if(f.trait=='crush')B.blk=B.blk/2|0;let d=Math.max(0,Math.floor((v+f.str)*(f.w?.75:1)*(B.v?1.5:1)));const bl=Math.min(B.blk,d);B.blk-=bl;d-=bl;B.hp-=d;B.hurtT=performance.now()+260;num(HX,FY-20,d||'DEF','#ff6a5a');snd(110,.18,'square',.07);
     if(f.trait=='vamp')f.hp=Math.min(f.max,f.hp+d);
     hook('hurt',bl,d,f);if(d>0||bl)fire('hurt',bl,d,f);if(has('espinho'))hurt(f,3,true);
     if(B.hp<=0){if(has('fenix')&&!S.used){S.used=1;B.hp=S.max>>1;say('SEGUNDO FÔLEGO!')}else return lose()}render()}
   if(k=='b')f.blk+=v;if(k=='s')f.str+=v;if(k=='w')B.w+=v;if(k=='v')B.v+=v}
  f.i++;if(f.w)f.w--;if(f.v)f.v--;render();await sleep(200)}
 if(!alive().length)return win();if(B.w)B.w--;if(B.v)B.v--;playerCurse();startTurn()}
async function win(){busy=true;render();await sleep(700);fire('win');S.hp=Math.min(S.max,B.hp+(lv()>=9?4:8)+(has('raiz')?8:0));const t=B.type;gold(t=='boss'?90:t=='elite'?50:18+rnd(12));snd(523,.4,'triangle',.08,2);
 const relic=t=='elite'?relicOpts()[0]:null;addRelic(relic);let pot=null;if(Math.random()<.4&&S.potions.length<3){pot=rnd(POTIONS.length);S.potions.push(pot)}busy=false;
 if(t=='boss'&&S.act==2){const h=S.h,antes=liberado(h),mn=nivelMestre(h);best.w=best.w||{};best.w[h]=mn+1;best.wins++;best.champ[h]=1;best.ch=best.ch||{};best.ch[h]=Math.max(antes,Math.min(10,lv()+1));const novo=best.ch[h]>antes?best.ch[h]:0;S=null;saved=null;B={won:1,h,novo,mest:mn<5?mn+1:0};return go('end')}
 S.pend={type:'reward',cards:cardOpts(),pot,relic,boss:t=='boss'};go('reward')}
function lose(){S=null;saved=null;B={won:0};busy=false;go('end')}
/* ---------- desenho ---------- */
function startMove(c,hits,tx){B.move={k:c.k,hits,tx,t0:performance.now()}}
const modo=()=>B&&B.peca&&H().mk=='xadrez'?`Modo ${PECAS[B.peca][0]}${B.coroa?' · PROMOVIDO':B.prom?' · Peão '+B.prom+'/3':''}`:'';
function drawHero(now,idle){if(B.peca&&H().mk=='xadrez')drawPeca(g,B.peca,HX+24,44+Math.sin(now/300)*2,2);if(B.move&&drawMover(H(),B.move,HX,128,96,now,S.fast?2:1))return;if(S.sk==5){for(let i=0;i<12;i++){const u=(now/1400+i/12)%1;g.fillStyle=i%3?'#ffd84a':'#ffffff';g.globalAlpha=1-u;g.fillRect((HX-30+((i*37)%60))|0,(124-u*96)|0,2,2)}g.globalAlpha=1}
 const shadow=(x,y,r)=>{g.fillStyle='#0007';g.fillRect(x-r,y,r*2,3);g.fillRect(x-r+3,y-1,r*2-6,5)},hp=now<B.poseT?B.pose:now<B.hurtT?5:idle,dx=hp==3||hp==4?18:hp==5?-4:0;
  const goal=B.dash||HX;B.px=B.px===undefined?HX:B.px+(goal-B.px)*.3;const spin=B.spinT&&now-B.spinT<320?(now-B.spinT)/320:0,air=spin?Math.sin(spin*3.14)*14:0;
  shadow(B.px|0,124,18);g.save();g.translate((B.px+dx*.3)|0,80-air);if(spin)g.rotate(spin*6.283);g.drawImage(sprite(H(),hp),-48,-48,96,96);g.restore();
}
let heroHud=()=>bar(HX,128,B.hp,S.max,B.blk)+`<div class="st" style="left:${HX*3-90}px;top:402px">${stat(B)}${B.dodge?' · Esquiva '+B.dodge:''}${modo()?'<br>'+modo():''}${B.r?` · ${M[H().mk][0]} ${B.r}`:''}</div>`;
function frame(now){const t=now/1000,w=cv.width;drawBg(g,w,S?S.act:0,t);
 const shadow=(x,y,r)=>{g.fillStyle='#0007';g.fillRect(x-r,y,r*2,3);g.fillRect(x-r+3,y-1,r*2-6,5)};
 if(screen=='combat'&&S){const idle=(t*2.2|0)%2;drawHero(now,idle);
  B.foes.forEach((f,i)=>{if(f.hp<=0&&now-f.ht>500)return;const atk=now<f.at,hit=now-f.ht<250,x=foeX(i)-(atk?(f.look.wp=='b'?0:foeX(i)-HX-46):0)+(hit?(now%60<30?3:-3):0),sz=Math.min(112,96*f.big)|0;
   shadow(x,124,18);const gr=B.fx.find(e=>e.i===i&&kind(e.card)=='pega'),gt=gr?Math.min(1,(now-gr.t0)/gr.dur/.6):0,lift=gr?Math.sin(gt*3.14)*34:0;
   g.save();g.translate(x,128-sz/2-lift);if(gr&&gt<1)g.rotate(Math.sin(gt*3.14)*1.9);g.translate(0,-sz/2);g.scale(-1,1);if(f.hp<=0)g.globalAlpha=1-(now-f.ht)/500;
   g.drawImage(sprite(f.look,atk?((f.i+i)%2?3:4):hit?5:(idle+i)%2),-sz/2,0,sz,sz);g.restore()});
  B.fx=B.fx.filter(e=>now-e.t0<e.dur);B.fx.forEach(e=>drawCombo(g,e,Math.max(0,(now-e.t0)/e.dur)))}
 else if(screen!='pick'){const k=(t/3|0);[0,1,2].forEach(i=>{const h=HEROES[(k*3+i*13)%HEROES.length];if(screen=='menu'){shadow(w*(.2+i*.3)|0,160,18);g.drawImage(sprite(h,(t*2+i|0)%2),(w*(.2+i*.3)|0)-48,68,96,96)}})}
 requestAnimationFrame(frame)}
/* ---------- interface ---------- */
const cardHTML=(x,attr='',cls='',style='')=>{const c=cardOf(x);return`<div class="card ${c.f.a!==undefined?'atk':'skl'} r${c.r} ${cls}" style="${style}" ${attr}><div class="c">${S&&B&&screen=='combat'?costOf(c):c.c}</div><div class="n ${x.u?'upg':''}">${c.n}${x.u?'+':''}</div><img src="${cardArt(c)}" alt=""><div class="d">${text(x)}</div></div>`};
const relicBox=(r,a)=>`<button class="panel item" ${a}><div style="font-size:30px">${RELICS[r][0]}</div><b>${RELICS[r][1]}</b>${RELICS[r][4]!==undefined?'<div style="color:#ffd86a">Exclusiva</div>':''}<div>${RELICS[r][2]}</div></button>`;
const potBox=(i,a)=>`<button class="panel item" ${a}><div style="font-size:30px">${POTIONS[i].i}</div><b>${POTIONS[i].n}</b><div>${potText(POTIONS[i])}</div></button>`;
const bar=(x,y,h,m,b)=>`<div class="hp ${b?'bk':''}" style="left:${x*3-55}px;top:${y*3}px"><i style="width:${Math.max(0,h/m*100)}%"></i><b>${Math.max(0,h)}/${m}${b?' 🛡'+b:''}</b></div>`;
const stat=o=>[['str','Força'],['v','Vuln.'],['w','Fraco'],['p','Veneno']].filter(a=>o[a[0]]).map(a=>`${a[1]} ${o[a[0]]}`).join(' · ');
const intent=f=>f.pat[f.i%f.pat.length].split(' ').map(m=>{const k=m[0],[v,n]=m.slice(1).split('x').map(Number);return k=='a'?`⚔️${Math.max(0,Math.floor((v+f.str)*(f.w?.75:1)*(B.v?1.5:1)))}${n?'×'+n:''}`:{b:'🛡️',s:'💪',w:'💧',v:'🎯'}[k]}).join(' ');
const topbar=()=>`<div id="top"><b style="color:#ffd86a">${H().n} · ${H().style}${lv()?' ⚡'+lv():''}${S.mest?` <span class="est">★${S.mest}</span>`:''}</b><span style="color:#ff7a6a">❤️ ${Math.max(0,screen=='combat'?B.hp:S.hp)}/${S.max}</span><span>🪙 ${S.gold}</span><span>${ACTS[S.act].n}</span><span style="margin-left:auto"></span>${[0,1,2].map(i=>S.potions[i]===undefined?'<span class="slot"></span>':`<button class="slot" data-a="pot" data-v="${i}">${POTIONS[S.potions[i]].i}</button>`).join('')}<button data-a="aff" data-v="${S.h}">✦</button><button data-a="deck">🂠 ${S.deck.length}</button><button data-a="fast">${S.fast?'⏩':'▶️'}</button><button data-a="mute">${mute?'🔇':'🔊'}</button><button data-a="menu">✖</button></div><div id="relics"><button class="rel own" data-a="mech">★ ${H().rel}</button>${S.relics.map(r=>`<button class="rel" data-a="info" data-v="${r}">${RELICS[r][0]}</button>`).join('')}</div>`;
let scrollY=0;
function render(){const old=ui.querySelector('.grid');if(old)scrollY=old.scrollTop;let h='';
 if(screen=='menu')h=`<div class="scr" style="justify-content:flex-start;padding-top:36px"><h1>40 PUNHOS</h1><div>${HEROES.length} estilos de luta. Um só campeão.</div>${saved?'<button class="btn" data-a="cont">Continuar run</button>':''}<button class="btn" data-a="codex" data-v="a">✦ Afinidades e itens</button><button class="btn" data-a="pick">Nova run</button><div>Campeões: ${Object.keys(best.champ).length}/${HEROES.length} · Vitórias: ${best.wins}</div></div>`;
 else if(screen=='pick')h=`<div class="scr" style="background:#0a0712d8;justify-content:flex-start;padding-top:12px"><h2>Escolha entre os ${HEROES.length} lutadores</h2><div class="grid">${[...HEROES.slice(40),...HEROES.slice(0,40)].map(o=>`<button class="hero" data-a="look" data-v="${o.id}"><img src="${foto(o.id,roupaDe(o.id))}" alt=""><b>${o.n}${best.champ[o.id]?' 🏆':''}${liberado(o.id)?' ⚡'+liberado(o.id):''}</b>${nivelMestre(o.id)?`<small style="color:#ffd86a">${estrelas(nivelMestre(o.id))}</small>`:''}<small>${o.style}</small></button>`).join('')}</div><button class="btn" data-a="menu">Voltar</button></div>`;
 else if(screen=='end')h=`<div class="scr"><h1>${B.won?'CAMPEÃO!':'NOCAUTE'}</h1>${B.won&&B.novo?`<div>⚡ Desafio ${B.novo} liberado para ${HEROES[B.h].n}!</div>`:''}${B.won&&B.mest?`<div class="titulo">MAESTRIA ${B.mest}/5 <span>${estrelas(B.mest)}</span></div><div class="row"><img style="width:140px;height:140px;image-rendering:pixelated" src="${foto(B.h,B.mest)}" alt="">${cardHTML({k:HEROES[B.h].mestre[B.mest-1].k,u:0})}</div><div>Nova roupa: ${ROUPAS[B.mest]} · Nova carta: ${HEROES[B.h].mestre[B.mest-1].n}</div>`:''}<button class="btn" data-a="menu">Menu</button></div>`;
 else if(screen=='combat'){const n=B.hand.length,step=Math.min(108,(W-270)/Math.max(1,n)),x0=(W-(step*(n-1)+112))/2,m=M[H().mk];
  h=topbar()+heroHud();
  B.foes.forEach((f,i)=>{if(f.hp<=0)return;const x=foeX(i),top=128-Math.min(112,96*f.big);h+=`<button class="foe ${sel!==null?'target':''}" data-a="foe" data-v="${i}" style="left:${x*3-90}px;top:100px;height:300px"></button><div class="intent" style="left:${x*3-90}px;top:${Math.max(88,top*3+4)}px">${intent(f)}</div>`+bar(x,128,f.hp,f.max,f.blk)+`<div class="st" style="left:${x*3-90}px;top:402px">${f.n}<br>${stat(f)}</div>`});
  h+=`<div id="en">${B.en}</div><button class="btn" id="end" data-a="end" ${busy?'disabled':''}>Fim do turno</button><button class="pile" data-a="pile" data-v="draw" style="left:12px">Compra ${B.draw.length}</button><button class="pile" data-a="pile" data-v="disc" style="right:12px">Descarte ${B.disc.length}</button><div id="hand">${B.hand.map((x,i)=>{const o=i-(n-1)/2;return cardHTML(x,`data-a="card" data-v="${i}"`,(sel===i?'sel ':'')+(costOf(cardOf(x))>B.en?'no':''),`left:${x0+i*step}px;top:${6+o*o*1.5}px;transform:rotate(${o*2.2}deg)`)}).join('')}</div>`}
 else{const p=S.pend;h=topbar()+'<div class="scr" style="top:84px;background:#0a0712a8">';
  if(screen=='relic')h+=`<h2>Escolha uma relíquia</h2><div class="row">${(p.o||(p.o=relicOpts())).map(r=>`<button class="panel" style="width:220px" data-a="relic" data-v="${r}"><div style="font-size:48px">${RELICS[r][0]}</div><b>${RELICS[r][1]}</b><div>${RELICS[r][2]}</div></button>`).join('')}</div>`;
  if(screen=='map'){const X=f=>W*.08+f*(W*.82/7),Y=(f,i)=>f==7?190:60+i*130;let l='',n='';S.map.forEach((row,f)=>row.forEach((nd,i)=>{nd.to.forEach(j=>l+=`<line x1="${X(f)}" y1="${Y(f,i)}" x2="${X(f+1)}" y2="${Y(f+1,j)}" stroke="#d8b56a" stroke-width="4" stroke-dasharray="4 6" opacity=".55"/>`);const ok=f==S.floor&&(f==0||S.map[f-1][S.pos].to.includes(i));n+=`<button class="node ${ok?'ok':''} ${nd.done?'was':''}" style="left:${X(f)-23}px;top:${Y(f,i)-23}px" ${ok?`data-a="node" data-v="${i}"`:''}>${{fight:'⚔️',elite:'👹',boss:'👑',shop:'🛒',rest:'🔥',event:'❓',chest:'🎁'}[nd.t]}</button>`}));
   h+=`<svg width="${W}" height="420" style="position:absolute;top:0;left:0">${l}</svg>${n}<div style="position:absolute;bottom:12px">⚔️ luta · 👹 campeão · ❓ evento · 🛒 loja · 🔥 descanso · 🎁 tesouro · 👑 chefe</div>`}
  if(screen=='reward')h+=`<h2>Vitória!${p.relic?' Ganhou: '+RELICS[p.relic][1]:''}</h2>${p.pot!=null?`<div>Achou: ${POTIONS[p.pot].i} ${POTIONS[p.pot].n}</div>`:''}<div class="row">${p.cards.map(k=>cardHTML({k,u:0},`data-a="take" data-v="${k}"`)).join('')}</div><button class="btn" data-a="take" data-v="">Pular carta</button>`;
  if(screen=='shop')h+=`<h2>Mercador da Arena · 🪙 ${S.gold}</h2><div class="cards shop">${p.cards.map((k,i)=>k==null?'':`<div>${cardHTML({k,u:0},`data-a="buy" data-v="${i}"`)}<div>🪙 ${price(k)}</div></div>`).join('')}<div class="br">Relíquias</div>${p.relics.map((r,i)=>r?`<div>${relicBox(r,`data-a="buyr" data-v="${i}"`)}<div>🪙 ${caro(150)}</div></div>`:'').join('')}<div class="br">Poções ${S.potions.length}/3</div>${p.pots.map((q,i)=>q==null?'':`<div>${potBox(q,`data-a="buyp" data-v="${i}"`)}<div>🪙 ${caro(potPrice(POTIONS[q]))}</div></div>`).join('')}</div><div class="row"><button class="btn" data-a="purge" ${p.purged||S.gold<75?'disabled':''}>Remover carta · 75</button><button class="btn" data-a="next">Sair</button></div>`;
  if(screen=='rest')h+=`<h2>Descanso</h2><div class="row"><button class="btn" data-a="heal">Dormir (+${Math.round(S.max*sono())} vida)</button><button class="btn" data-a="forge">Treinar (aprimorar carta)</button></div>`;
  if(screen=='event'){const e=EVENTS[p.e];h+=`<div class="panel" style="max-width:520px"><div style="font-size:44px">${e[0]}</div><h2>${e[1]}</h2><p>${e[2]}</p></div><div class="row">${e[3].map((o,i)=>`<button class="btn" data-a="ev" data-v="${i}">${o[0]}</button>`).join('')}</div>`}
  if(screen=='chest')h+=`<h2>Tesouro</h2><div style="font-size:64px">${p.relic?RELICS[p.relic][0]:'🪙'}</div><b>${p.relic?RELICS[p.relic][1]:''}</b><div>${p.relic?RELICS[p.relic][2]:''}</div><button class="btn" data-a="next">Pegar</button>`;
  h+='</div>'}
 if(view)h+=`<div class="scr" style="background:#07050cf2;z-index:30"><h2>${view.title}</h2>${view.body}<div class="row">${view.extra||''}<button class="btn" data-a="close">Fechar</button></div></div>`;
 ui.innerHTML=h;const gr=ui.querySelector('.grid');if(gr)gr.scrollTop=scrollY}
const price=k=>caro([50,75,120][CARDS[k].r]);
function corpo(h,n){const o=HEROES[h],m=M[o.mk];return`<div class="ficha"><div class="panel" style="max-width:640px">★ <b>${o.rel}</b> — ${m[0]}: ${m[1]}</div>`+painelMestre(h)+seletor(h,n)+`<div class="cards">${o.cards.map(c=>cardHTML({k:c.k,u:0})).join('')}</div>`+cartasMestre(h)+'</div>'}
function seletor(h,n){const max=liberado(h);if(!max)return`<div class="panel" style="max-width:640px">🔒 Vença uma run completa (3 atos) com ${HEROES[h].n} para liberar os desafios. Por enquanto a run é neutra.</div>`;
 return`<div class="panel" style="max-width:640px"><div class="row" style="align-items:center"><button class="btn" data-a="lv" data-v="-1" ${n<=0?'disabled':''}>−</button><b>${n?'⚡ Desafio '+n:'Run neutra'} <small>(liberado até ${max}/10)</small></b><button class="btn" data-a="lv" data-v="1" ${n>=max?'disabled':''}>+</button></div>${DESAFIOS.slice(0,n).map((d,i)=>`<div>${i+1}. ${d}</div>`).join('')}</div>`}
const EVENTS=[['⛲','Fonte do Mestre','A água exige um preço.',[['Beber (−8 vida, relíquia)',()=>{if(S.hp>8){S.hp-=8;addRelic(relicOpts()[0])}}],['Ir embora',()=>{}]]],
['🍜','Barraca de Caldo','O cheiro é irresistível.',[['Comer (cura 22)',()=>{S.hp=Math.min(S.max,S.hp+22)}],['Treinar em jejum (+5 vida máx.)',()=>{S.max+=5;S.hp+=5}]]],
['🥋','Pergaminho Rasgado','Uma técnica do seu estilo.',[['Estudar (carta aprimorada)',()=>S.deck.push({k:cardOpts(1)[0],u:1})],['Vender (+45 ouro)',()=>gold(45)]]]];
EVENTS.push(...NEW_EVENTS);
async function drink(i){busy=true;const q=POTIONS[S.potions.splice(i,1)[0]];say(q.n);snd(520,.3,'sine',.09,2);
 q.e.forEach(([,ef,v],j)=>{const self=['blk','str','dr','en','hp','dod','clr'].includes(ef),t=self?HX:foeX(B.foes.indexOf(alive()[0]));
  B.fx.push({card:CARDS.find(c=>c.n==(self?'Gole':'Névoa Tóxica')),i:self?-1:0,t0:performance.now()+j*150,dur:600,x0:HX,y0:FY,x1:t,y1:FY});EF[ef][1](v)});
 fire('pot');render();await sleep(500);busy=false;if(!alive().length)return win();render()}
function advance(){S.map[S.floor][S.pos].done=1;S.floor++;S.pend=null;go('map')}
function deckView(title,mode){view={title,mode,body:`<div class="cards">${S.deck.map((x,i)=>mode=='forge'&&x.u?'':cardHTML(x,mode?`data-a="dk" data-v="${i}"`:'')).join('')}</div>`};render()}
function enter(i){S.pos=i;const t=S.map[S.floor][i].t;if(['fight','elite','boss'].includes(t)){save();return fight(t)}
 S.pend={type:t};if(t=='shop'){const mine=shuf(affCards(S.h).map(c=>c.k)).slice(0,2);S.pend.cards=[...ownOpts(30).filter(k=>!CARDS[k].aff).slice(0,4),...neutralOpts(2),...mine];S.pend.relics=relicOpts();S.pend.pots=shuf([...POTIONS.keys()]).slice(0,3)}if(t=='event')S.pend.e=rnd(EVENTS.length);if(t=='chest'){S.pend.relic=relicOpts()[0];addRelic(S.pend.relic)}go(t)}
ui.addEventListener('click',ev=>{const el=ev.target.closest('[data-a]');if(!el){if(sel!==null){sel=null;render()}return}const a=el.dataset.a,v=el.dataset.v,p=S&&S.pend;
 if(a=='close'){view=null;return render()}
 if(a=='pile'){const d=v=='draw',l=d?[...B.draw].sort((x,y)=>CARDS[x.k].n.localeCompare(CARDS[y.k].n)):[...B.disc].reverse();view={title:`${d?'Pilha de compra':'Descarte'} (${l.length})`,body:(d?'<small>fora da ordem de compra</small>':'')+(l.length?`<div class="cards">${l.map(x=>cardHTML(x)).join('')}</div>`:'<p>Vazia.</p>')};return render()}
 if(a=='pick'){curse=0;return go('pick')}
 if(a=='look'){const o=HEROES[v],m=M[o.mk];const n=Math.min(liberado(o.id),(best.pick||{})[o.id]||0);view={h:o.id,lv:n,title:`${o.n} · ${o.style}`,body:corpo(o.id,n),extra:`<button class="btn" data-a="hero" data-v="${v}">Lutar com ${o.n}</button>`};return render()}
 if(a=='hero'){curse=view&&view.h==+v?view.lv:0;best.pick=best.pick||{};best.pick[v]=curse;view=null;return newRun(+v)}
 if(a=='sk'&&view){best.skin=best.skin||{};best.skin[view.h]=+v;save();view.body=corpo(view.h,view.lv);const s=ui.querySelector('.ficha'),top=s?s.scrollTop:0;render();const d=ui.querySelector('.ficha');if(d)d.scrollTop=top;return}
 if(a=='lv'&&view){view.lv=Math.max(0,Math.min(liberado(view.h),view.lv+ +v));view.body=corpo(view.h,view.lv);const s=ui.querySelector('.ficha'),top=s?s.scrollTop:0;render();const d=ui.querySelector('.ficha');if(d)d.scrollTop=top;return}
 if(a=='cont'){S=saved;saved=null;S.potions=S.potions||[];return go(S.pend?S.pend.type:'map')}
 if(a=='menu'){if(busy&&screen=='combat')return;if(S){saved=S;save();S=null}B=null;view=null;return go('menu')}
 if(a=='mute'){mute=!mute;return render()}if(a=='fast'){S.fast=!S.fast;return render()}
 if(a=='info'){view={title:RELICS[v][1],body:`<p>${RELICS[v][2]}</p>`};return render()}
 if(a=='mech'){const m=M[H().mk];view={title:`${H().rel} · ${m[0]}`,body:`<p style="max-width:600px;text-align:center">${m[1]}</p>`};return render()}
 if(a=='deck')return deckView('Seu baralho');
 if(a=='card'){if(busy)return;const i=+v,c=cardOf(B.hand[i]);if(costOf(c)>B.en)return snd(90,.1);if(sel===i)return play(i,B.foes.findIndex(f=>f.hp>0));sel=i;snd(600,.05,'sine',.04);return render()}
 if(a=='foe'){if(sel!==null)play(sel,+v);return}
 if(a=='end')return endTurn();
 if(a=='relic'){addRelic(v);S.pend=null;return go('map')}
 if(a=='node')return enter(+v);
 if(a=='take'){if(v)S.deck.push({k:+v,u:0});if(p.boss){S.act++;S.hp=Math.min(S.max,S.hp+Math.round(S.max*.6));return startAct()}return advance()}
 if(a=='next')return advance();
 if(a=='buy'){const k=p.cards[v],c=price(k);if(S.gold>=c){S.gold-=c;S.deck.push({k,u:0});p.cards[v]=null;save()}return render()}
 if(a=='buyr'){if(S.gold>=caro(150)&&p.relics[v]){S.gold-=caro(150);addRelic(p.relics[v]);p.relics[v]=null;save()}return render()}
 if(a=='buyp'){const q=p.pots[v],c=caro(potPrice(POTIONS[q]));if(S.gold>=c&&S.potions.length<3){S.gold-=c;S.potions.push(q);p.pots[v]=null;save()}return render()}
 if(a=='pot'){const q=POTIONS[S.potions[v]],can=screen=='combat'&&!busy;view={title:q.n,body:`<p>${potText(q)}</p>${can?'':'<small>Só pode usar em combate, no seu turno.</small>'}`,extra:(can?`<button class="btn" data-a="drink" data-v="${v}">Usar</button>`:'')+`<button class="btn" data-a="toss" data-v="${v}">Jogar fora</button>`};return render()}
 if(a=='toss'){S.potions.splice(v,1);view=null;if(screen!='combat')save();return render()}
 if(a=='drink'){view=null;if(busy||screen!='combat')return render();return drink(+v)}
 if(a=='aff'){const h=+v,m=M[HEROES[h].mk];view={title:`✦ ${AFF[h][1]} ${AFF[h][0]}`,body:`<p>Afinidade de ${HEROES[h].n} · combina com ${m[0]}</p><div class="cards">${affCards(h).map(c=>cardHTML({k:c.k,u:0})).join('')}</div>`};return render()}
 if(a=='codex'){view={title:{a:'Afinidades',r:'Relíquias',p:'Poções'}[v],body:`<div class="row"><button class="btn" data-a="codex" data-v="a">Afinidades</button><button class="btn" data-a="codex" data-v="r">Relíquias</button><button class="btn" data-a="codex" data-v="p">Poções</button></div><div class="cards shop">${v=='a'?AFF.map((f,i)=>`<button class="panel item" data-a="aff" data-v="${i}"><div style="font-size:30px">${f[1]}</div><b>${f[0]}</b><div>${HEROES[i].n}</div></button>`).join(''):v=='r'?Object.keys(RELICS).map(r=>relicBox(r,'')).join(''):POTIONS.map((q,i)=>potBox(i,'')).join('')}</div>`};return render()}
 if(a=='purge')return deckView('Remover qual carta?','purge');
 if(a=='heal'){S.hp=Math.min(S.max,S.hp+Math.round(S.max*sono()));return advance()}
 if(a=='forge')return deckView('Aprimorar qual carta?','forge');
 if(a=='dk'&&view){if(view.mode=='forge'){S.deck[v].u=1;view=null;return advance()}S.deck.splice(v,1);S.gold-=75;p.purged=1;view=null;save();return render()}
 if(a=='ev'){EVENTS[p.e][3][v][1]();return advance()}});
window.claude?.hot?.snapshot(()=>({}));
fit();render();requestAnimationFrame(frame);
/* rolagem por arrasto: funciona com a tela girada e escalada */
let drag=null,dragged=false;
ui.addEventListener('pointerdown',e=>{dragged=false;const el=(e.target.closest('.ficha')||e.target.closest('.grid,.cards'));drag=el?{el,id:e.pointerId,x:e.clientX,y:e.clientY,top:el.scrollTop}:null});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const s=G.getBoundingClientRect(),k=(rot?s.width:s.height)/540,d=(rot?drag.x-e.clientX:e.clientY-drag.y)/k;if(Math.abs(d)>8)dragged=true;if(dragged)drag.el.scrollTop=drag.top-d});
addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);
ui.addEventListener('click',e=>{if(dragged){e.stopPropagation();e.preventDefault();dragged=false}},true);
