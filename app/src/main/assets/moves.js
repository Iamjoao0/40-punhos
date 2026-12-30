/* ========= coreografias: cada carta de um lutador tem um movimento de corpo diferente =========
   chave: tempo,avanço(0=casa,1=alvo),altura,voltas,pose,lado  — impacto em .35 */
const MV={},POOL={};
const def=(pool,list)=>list.trim().split('\n').forEach(l=>{const[n,k,gh]=l.trim().split(' ');
 MV[n]={gh:gh=='g',k:['0,0,0,0,2',...k.split(';')].map(s=>{const[t,x,y,r,p,f]=s.split(',').map(Number);return{t,x,y,r,p,s:f===undefined||isNaN(f)?1:f}})};
 const last=MV[n].k[MV[n].k.length-1];MV[n].k.push({t:1,x:0,y:0,r:Math.round(last.r),p:0,s:1});(POOL[pool]=POOL[pool]||[]).push(n)});
def('soco',`
direto .35,1,0,0,3;.65,1,0,0,3
cruzado .18,-.12,0,-.03,2;.35,1.05,0,.04,3;.65,1.05,0,.03,3
ascendente .25,.85,-6,0,8;.4,1,28,-.05,7;.65,1.05,32,0,7
martelo .22,.6,44,0,13;.38,1,0,.08,8;.65,1,0,.05,8
superman .2,.2,20,.08,2;.35,1,28,.18,3;.65,1.05,10,.18,3 g
ombro .2,0,-4,.05,8;.35,1.12,0,.17,8;.65,1.2,0,.12,3 g
costas .12,.4,0,0,2,-1;.21,.65,0,0,2,1;.29,.85,0,0,3,-1;.36,1,0,0,3,1;.65,1,0,0,3
palmas .28,.75,0,-.07,2;.37,1,0,0,9;.65,1.08,0,0,9
finta .15,.65,0,0,3;.25,.2,0,-.05,2;.36,1.05,4,.07,3;.65,1.05,0,.05,3
zigzag .1,.25,26,0,2;.18,.5,0,0,2;.27,.75,26,0,2;.36,1,0,0,3;.65,1,0,0,3 g
rolamento .12,.25,-8,.33,12;.21,.55,-8,.66,12;.29,.8,-8,1,12;.38,1,12,1,7;.65,1,4,1,7
cabecada .22,.6,0,-.11,2;.37,1.18,6,.24,8;.65,1,0,.1,8`);
def('chute',`
frontal .35,1,0,0,4;.65,1,0,0,4
alto .2,.7,0,0,11;.36,.95,4,-.08,6;.65,.95,4,-.08,6
voadora .2,.2,38,0,11;.37,1.05,30,-.08,10;.65,1.1,10,-.08,10 g
mortal .15,.45,22,-.2,12;.25,.75,48,-.6,12;.37,1,22,-1,4;.65,1,0,-1,4
estrela .12,.25,14,.25,13;.2,.5,20,.5,10;.28,.75,14,.75,13;.37,1,4,1,4;.65,1,0,1,4
tornado .11,.5,10,0,11,-1;.19,.7,24,0,11,1;.27,.85,32,0,11,-1;.36,1,28,0,6,1;.5,1,22,0,6,-1;.65,1,6,0,6,1 g
machado .2,.75,12,-.06,6;.29,.95,46,-.13,6;.39,1,0,.11,4;.65,1,0,.07,4
rasteira .2,.6,-8,0,8;.36,1,-12,0,8;.46,1.1,-12,0,8,-1;.56,1.1,-12,0,8,1;.65,1.05,-10,0,8
bananeira .18,.7,8,.25,13;.36,.95,28,.5,10;.55,.95,28,.5,10;.7,.9,8,.2,13
pisao .2,.5,0,0,11;.29,.9,58,0,11;.39,1.05,2,0,4;.65,1.05,0,0,4
duplo .2,.8,22,0,10;.3,.95,12,0,4;.37,1,34,-.04,6;.48,1,18,0,4;.6,1,34,-.04,6
carrinho .2,.3,-14,-.12,10;.4,1.15,-16,-.15,10;.65,1.2,-16,-.1,10 g`);
def('pega',`
arremesso .3,1,0,0,9;.45,1.1,8,-.12,13;.65,.75,0,-.1,13
baiana .2,.4,-14,.12,8;.37,1.15,-10,.22,9;.65,1.1,22,-.1,7
suplex .3,1.05,0,0,9;.42,1.1,16,-.2,9;.55,.9,6,-.45,13;.65,.8,0,-.45,13;.82,.5,14,-.75,12
portras .2,.7,50,.5,12;.33,1.5,0,1,2,-1;.4,1.4,0,1,9,-1;.65,1.4,0,1,9,-1;.82,.7,30,1,12
orbita .2,1,0,0,9;.31,1.4,18,0,9,-1;.43,1,32,0,9,-1;.54,.7,14,0,9,1;.65,1,0,0,9
tesoura .22,.55,34,-.15,10;.37,1.05,20,-.3,10;.55,1.1,-6,-.25,10;.65,1,-10,-.15,8`);
def('arma',`
estocada .2,-.15,0,0,2;.35,1.22,0,.05,3;.65,1.22,0,.05,3
descendente .22,.7,46,-.1,13;.38,1,0,.12,3;.65,1,0,.1,3
redemoinho .14,.55,0,0,3,-1;.23,.75,0,0,3,1;.31,.9,0,0,3,-1;.4,1,0,0,3,1;.52,1.05,0,0,3,-1;.65,1,0,0,3,1 g
atravessa .25,0,-6,0,8;.36,1.65,0,0,3;.65,1.65,0,0,2,-1;.85,.7,24,0,2 g
iai .3,-.2,-8,0,8;.33,1.25,0,0,3;.65,1.25,0,0,3 g
levantada .25,.8,-10,.07,8;.4,1,36,-.1,13;.65,1,32,-.1,13
xis .3,1,0,0,13;.37,1,0,.09,8;.45,1,20,-.09,7;.54,1,34,0,13;.63,1,0,.11,8
aerea .15,.4,28,.25,13;.25,.7,46,.6,3;.36,1,22,1,3;.65,1,0,1,3 g`);
def('longe',`
disparo .2,0,0,0,2;.35,0,0,0,3;.65,0,0,0,3
recuo .25,.05,0,0,2;.36,-.4,10,-.08,3;.65,-.4,0,-.04,3
saltotiro .2,0,44,0,2;.36,.1,50,.07,3;.65,0,32,.07,3
ajoelhado .2,0,-12,0,8;.35,0,-12,0,9;.65,0,-12,0,9
girotiro .12,0,10,0,2,-1;.24,0,16,0,2,1;.36,0,0,0,3;.65,0,0,0,3
parabola .22,-.2,22,-.2,13;.36,0,0,.09,3;.65,0,0,.07,3
mortaltiro .17,-.1,30,-.4,12;.27,-.25,44,-.8,12;.37,-.3,18,-1,3;.65,-.3,0,-1,3
corrida .12,.2,12,0,2;.22,.45,0,0,3;.31,.3,14,0,2;.4,.5,0,0,3;.65,.4,0,0,3
rasante .2,.2,-14,.15,8;.36,.35,-14,.2,9;.65,.35,-14,.15,9
duplotiro .15,0,0,0,3;.25,-.1,26,0,2;.37,-.15,30,.1,9;.65,-.1,0,0,9
leque .14,0,0,-.1,13;.26,0,8,.1,7;.36,.1,0,0,9;.65,.1,0,0,9
pulinho .1,-.1,18,0,2;.19,-.2,0,0,2;.28,-.1,24,0,13;.36,0,4,0,3;.65,0,0,0,3`);
def('postura',`
guarda .3,-.18,8,0,2;.65,-.18,0,0,2
salto .3,0,30,0,13;.65,0,0,0,13
volta .15,0,4,0,2,-1;.3,0,8,0,2,1;.45,0,4,0,9,-1;.65,0,0,0,9,1
carga .3,0,-10,0,8;.55,0,-12,0,8;.65,0,6,0,7
reverencia .3,0,-4,.09,8;.65,0,-4,.09,8
kiai .25,.1,0,-.05,13;.4,.1,10,.05,9;.65,.1,0,0,9
joia .2,0,16,0,11;.35,0,0,0,11;.65,0,0,0,11
cambalhota .2,-.1,30,-.35,12;.35,-.15,30,-.7,12;.55,0,0,-1,2
passo .25,.22,0,0,3;.45,-.22,0,0,2;.65,0,0,0,7
meditar .3,0,14,0,12;.65,0,18,0,12`);
/* joelhadas entram como opção própria */
def('joelho',`
joelhada .2,.3,6,0,2;.37,1.15,22,.05,11;.65,1.15,18,.05,11
joelhovoa .2,.2,30,-.05,11;.37,1.05,42,.1,11;.65,1.1,14,.1,11 g`);
/* variações: mesmo golpe com outra entrada (salto em arco ou pião), usadas quando os básicos acabam */
for(const p of Object.keys(POOL)){POOL[p+'+']=[];for(const [tag,fn] of [['arco',a=>[{...a,t:.17,x:a.x*.5,y:a.y+38,p:11}]],['piao',a=>[{...a,t:.1,x:a.x*.3,p:2,s:-1},{...a,t:.19,x:a.x*.6,p:9,s:1},{...a,t:.27,x:a.x*.85,p:2,s:-1}]]])for(const n of POOL[p]){
 const K=MV[n].k,at=K.find(k=>k.t>=.3)||K[1],id=n+'~'+tag,pre=fn({...at,r:0,y:p=='postura'?0:at.y*.3});
 MV[id]={gh:tag=='arco'||MV[n].gh,k:[K[0],...pre,...K.filter(k=>k.t>=.3)]};POOL[p+'+'].push(id)}}
/* golpes exclusivos dos dois mestres */
def('assinatura',`
proibida .06,-.15,0,0,8;.2,-.15,0,0,8;.28,.4,34,.5,10;.35,1,40,1,4;.4,1.1,6,1.5,13;.45,.9,52,2,6;.5,1.45,12,3,10,-1;.55,1,72,4,12;.6,1,92,4.5,13;.64,1.05,0,5,4;.72,1,0,5,8 g
ib_socos .2,.6,0,0,2;.35,1,0,0,3;.45,.92,0,0,2;.57,1.05,0,.04,19;.66,1,0,0,19 n
ib_cotovelo .2,.7,0,-.05,2;.35,1.18,2,.07,14;.46,1,8,-.09,17;.57,1.2,8,.12,14;.66,1.15,0,.05,14 n
ib_swag .06,.3,0,0,2,-1;.12,.55,0,.06,3;.18,.2,6,-.08,2;.24,.5,0,.05,19;.29,.35,18,0,11;.36,1.05,6,-.1,6;.65,1.05,4,-.1,6 g
ib_cuspida .2,.6,0,0,11;.35,1,0,0,4;.46,.85,4,0,11;.57,1,12,-.08,6;.66,1,6,-.05,6 n
ib_gancho .2,.7,-6,0,18;.35,1.1,8,-.06,15;.45,1,-6,.06,18;.57,1.15,14,-.1,15;.66,1.1,4,0,15 n
ib_jab .15,.5,4,0,2;.26,.65,0,0,2;.35,.95,0,0,3;.43,.75,3,0,2;.53,1,0,0,3;.66,.9,0,0,3 n
ib_costela .2,.7,-10,.05,2;.35,1.15,-8,.1,18;.46,1,-10,.03,2;.57,1.2,-8,.1,18;.66,1.15,-8,.1,18 n
ib_joelho .1,.1,0,-.05,2;.22,.5,26,-.08,11;.36,1.2,30,.1,11;.65,1.18,24,.1,11 g
ib_palma .12,0,0,-.04,17;.27,0,8,-.08,17;.35,.1,0,.08,16;.65,.1,0,.06,16 n
ibirixi .07,-.1,16,0,11;.13,-.1,0,0,9;.2,-.1,20,0,11,-1;.28,.5,0,0,9;.35,1,8,0,11;.41,.7,0,0,13;.46,1.15,22,.08,11;.52,.85,32,0,10,-1;.57,1.2,62,0,13;.63,1.05,0,.12,8;.72,1,0,0,9 g`);
for(const n in MV)if(n.startsWith('ib_'))for(const k of MV[n].k){k.x=Math.min(k.x,1);k.r*=.45}
const MOVE={};
const FAM={soco:['soco','joelho'],chute:['chute'],joelho:['joelho','chute'],cabeca:['soco'],pega:['pega','soco'],lamina:['arma','soco'],bastao:['arma','soco'],vento:['arma','longe'],tiro:['longe'],chicote:['longe']};
const HINT=[[/^Ibixibixi$/,'ib_socos'],[/^Cablick$/,'ib_cotovelo'],[/^Rancher Swag$/,'ib_swag'],[/^Cuspida$/,'ib_cuspida'],[/^Jefery$/,'ib_gancho'],[/^Ibixi Ibixi$/,'ib_jab'],[/^Ibixi Pow Pow$/,'ib_costela'],[/^Ibirixibi$/,'ib_joelho'],[/^Palmada de Vento$/,'ib_palma'],[/^Capoeira Proibida/,'proibida'],[/^Muay Thai Ibirixi/,'ibirixi'],[/rasteira|varr|baixo/i,'rasteira'],[/voador|voo/i,'voadora'],[/cabeç|testada|crânio/i,'cabecada'],[/martelo|machado|jodan|descend/i,'machado'],[/tornado|furac|pirueta|540/i,'tornado'],[/aú|estrela|roda/i,'estrela'],[/meia-lua|mortal|flare/i,'mortal'],[/suplex|souplesse/i,'suplex'],[/baiana|cinturada/i,'baiana'],[/tesoura/i,'tesoura'],[/estocada|fundo|tsuki/i,'estocada'],[/balestra|investida/i,'ombro'],[/joelh/i,'joelhada']];
HEROES.forEach(h=>{const used=new Set(),mine=h.cards.concat(CARDS.filter(c=>c.h==h.id&&!h.cards.includes(c)));let turn=h.id;
 for(const c of mine){const atk=c.f.a!==undefined,k=kind(c);let pools=atk?FAM[k]||['soco']:['postura'];const far=k=='tiro'||k=='chicote';
  let id=atk&&!far?HINT.find(([re,m])=>re.test(c.n)&&!used.has(m))?.[1]:null;
  if(!id){const fall=atk?(far?['longe']:['soco','chute','arma','pega','joelho']):['postura'];
   for(const p of [...pools,...fall,...pools.map(q=>q+'+'),...fall.map(q=>q+'+')]){const l=POOL[p]||[];for(let i=0;i<l.length&&!id;i++){const m=l[(turn+i*5)%l.length]||l[i];if(!used.has(m))id=m}if(!id)id=l.find(m=>!used.has(m));if(id)break}}
  if(!id)id=(atk?POOL.soco:POOL.postura)[turn%10];
  used.add(id);MOVE[c.k]=id;turn++}});
const IN=240,OUT=300;
/* estado do corpo num instante: ms desde o começo; hits = golpes da carta */
function moveState(m,ms,hits){const mv=MV[MOVE[m.k]],hold=220+150*(Math.max(1,hits)-1),end=IN+hold+OUT;if(!mv||ms>=end||ms<0)return null;
 const u=ms<IN?ms/IN*.35:ms<IN+hold?.35+(ms-IN)/hold*.3:.65+(ms-IN-hold)/OUT*.35,K=mv.k;let i=1;while(i<K.length-1&&K[i].t<u)i++;
 const a=K[i-1],b=K[i],q=Math.max(0,Math.min(1,(u-a.t)/(b.t-a.t||1))),L=(x,y)=>x+(y-x)*q;
 const st={x:L(a.x,b.x),y:L(a.y,b.y),r:L(a.r,b.r),s:b.s,p:q>.45?b.p:a.p||2,gh:mv.gh};
 /* golpes múltiplos: o corpo recua e bate de novo a cada acerto */
 if(hits>1&&!MOVE[m.k].startsWith('ib_')&&ms>IN&&ms<IN+hold){const w=((ms-IN)%150)/150;st.x-=Math.sin(w*3.14)*.12;if(w<.4)st.p=2}
 return st}
/* desenha o lutador em movimento; home = posição de origem, tx = posição de ataque */
function drawMover(h,m,home,feet,size,now,speed){const ms=(now-m.t0)*speed,st=moveState(m,ms,m.hits);if(!st)return false;
 const one=(s,al)=>{const x=Math.min(home+(m.tx-home)*s.x,m.tx+55),half=size/2;g.globalAlpha=al;g.save();g.translate(x|0,(feet-half-s.y*size/96)|0);g.rotate(s.r*6.2832);g.scale(s.s||1,1);g.drawImage(sprite(h,s.p),-half,-half,size,size);g.restore();g.globalAlpha=1;return x};
 if(st.gh)for(const d of [70,35]){const o=moveState(m,ms-d,m.hits);if(o)one(o,d>50?.18:.32)}
 const x=one(st,1);g.fillStyle='#0007';g.fillRect((x-size*.18)|0,feet-4,size*.36,3);return true}
