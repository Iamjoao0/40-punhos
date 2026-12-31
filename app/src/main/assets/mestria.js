/* ========= maestria: cada vitória com um lutador libera 1 carta e 1 roupa dele (até 5) ========= */
const MNOMES=`Ginga Ancestral,Rabo de Arraia,Toque do Berimbau,Morcego de Senzala,Roda dos Mestres
Jab Fantasma,Cruzado de Ouro,Guarda Peekaboo,Gancho no Fígado,Décimo Segundo Round
Cotovelo de Ferro,Joelho do Tigre,Wai Khru,Canela de Aço,Oito Armas Despertas
Pegada Dupla,Uchi Mata Lendário,Caminho Suave,Harai Goshi do Sensei,Ippon Perfeito
Passo de Guarda,Kimura Voadora,Paciência do Faixa Preta,Arco e Flecha,Último Tapinha
Kizami Rápido,Gyaku Profundo,Kata Sagrado,Quebra-Tábuas,Punho Único
Dollyo Ligeiro,Dwi Chagui,Poomsae Sereno,Chute Tesoura,Dragão nas Alturas
Gancho do Inseto,Foice Esmeralda,Postura de Espera,Passo das Sete Luas,Louva-a-Deus Imperial
Bicada Sutil,Asa Cortante,Repouso no Lago,Voo Sobre o Pinheiro,Garça Celestial
Gole Traiçoeiro,Tropeço Calculado,Última Rodada,Barril Rolante,Os Oito Imortais
Tapa de Tsuppari,Yotsu Profundo,Chuva de Sal,Kimarite Brutal,Grau de Yokozuna
Flèche Súbita,Parada em Quarta,Saudação Fria,Coupé Traiçoeiro,Toque de Mestra
Men Ligeiro,Dô Cortante,Espírito Desperto,Kote Duplo,Lâmina de um Só Golpe
Chop Estalado,Voadora da Corda,Pose para a Galera,Bomba do Campeão,Cinturão Eterno
Fouetté Fino,Bengala Parisiense,Elegância Fria,Chassé Duplo,Gala de Savate
Freio na Goela,Retzev Contínuo,Leitura de Ameaça,Tomada de Faca,Sobrevivência Total
Rajada Vertical,Mãos Coladas,Dono do Centro,Mil Horas no Mook,Punho de Uma Polegada
Nuvem que Passa,Chicote de Seda,Respiração Longa,Pérola no Abismo,Taiji Sem Fim
Estrela Oculta,Corte do Crepúsculo,Fumaça Espessa,Clone de Sombra,Décima Arte Secreta
Tenchi Nage,Sumi Otoshi,Centro Imóvel,Kokyu Ho,Harmonia Absoluta
Varrida Siberiana,Chave de Tornozelo,Pele de Urso,Arremesso Total,Inverno Sem Fim
Low Kick Seco,Superman no Ar,Sequência de Academia,Gancho e Chute,Nocaute Cinematográfico
Abraço de Bronze,Arco de Costas,Ponte Olímpica,Lançamento Heroico,Força do Olimpo
Flecha Veloz,Tiro em Arco,Mente Vazia,Flecha Tripla,O Tiro Perfeito
Giro de Pulso,Corrente Cruzada,Ritmo Acelerado,Moinho Duplo,Tempestade de Madeira
Ponta do Cajado,Giro do Macaco,Muralha de Bambu,Voo do Cajado,Pilar do Céu
Brisa Cortante,Pétala de Aço,Dança das Varetas,Vendaval Carmesim,Leque do Fim do Mundo
Estalo Seco,Laço no Tornozelo,Couro Trançado,Redemoinho de Couro,Domadora de Feras
Toque no Pulso,Nervo Travado,Mapa do Corpo,Constelação de Nervos,Toque do Silêncio
Garra do Harimau,Tesoura Baixa,Passo da Serpente,Kerambit Oculto,Espírito do Tigre
Torção de Punho,Queda Circular,Fluxo Constante,Chute Baixo Giratório,Unidade de Energia
Rabo de Jacaré,Banda de Marajó,Lama nos Olhos,Cabeçada de Búfala,Fúria do Arquipélago
Agarrão do Xingu,Derrubada Sagrada,Pintura de Urucum,Força das Águas,Grande Kuarup
Rugido em Voo,Marcha do Elefante,Unção de Óleo,Espada Urumi,Oito Animais
Testada Rubra,Punho sem Luva,Corda Enrolada,Nove Membros,Desafio de Sangue
Interceptação Fria,Um Dedo de Distância,Seja como a Água,Stop Kick,Vazio Perfeito
Freeze de Cotovelo,Power Move Duplo,Batida no Peito,Flare Infinito,Batalha Final
Sopro Curto,Palma Ardente,Ar nos Pulmões,Onda de Choque,Fôlego do Mundo
Golpe de Escudo,Rede Lançada,Ave Arena,Tridente Giratório,Polegar para Cima
Grima Riscada,Facão Cruzado,Canto do Canavial,Salto do Guerreiro,Noite de Santo Amaro
Sussurro Riscado,Rabo de Arraia Vetado,Nome Apagado,Meia-Lua sem Volta,O Golpe que Não Existe
Jab Ibirixi Sênior,Gancho Doutorado,Meditação do Mestre,Joelhada com Diploma,Ibirixi Absoluto
Abertura do Peão,Bispo Ousado,Estudo de Finais,Sacrifício de Torre,Partida Imortal
Chinelada de Longe,Rodinho Giratório,Novena Completa,Panela de Pressão,Chinelo Ancestral
Ás na Manga,Carroça de Terno,Silêncio na Mesa,Batida de Carroça,Lá-e-Lô Lendário
Caju Certeiro,Cupuaçu Pesado,Fiado Só Amanhã,Salada de Murros,Feira de Domingo
Passo do Urubu,Giro de Sombrinha,Orquestra em Fúria,Frevo de Bloco,Galo da Madrugada
Gol de Canela,Paradinha,Camisa Dez,Voleio de Sem-Pulo,Final de Copa do Bairro`.split('\n').map(l=>l.split(','));
/* modelos por nível: custo, raridade, variações */
const MMOD=[[0,0,['a5','a3 v1','b4 d1','a3 x2','a4 d1','b5','a4 w1','e1 b3']],
 [1,1,['a10','a5 x2','a7 d1','a7 b5','a8 v1','a8 w2','a3 x3','a9 p2']],
 [1,1,['b10','b7 d1','s1 b6','b8 h3','w2 b6','v2 d1','e1 b7','d2 b5']],
 [2,2,['a16','a6 x3','a11 *','a12 b10','a14 v2','a9 x2','b18','a10 * w1']],
 [3,2,['a30','a9 x4','a18 *','a22 b14','a26 d2','a7 x5','a16 * w2 v2','a20 b10 s2']]];
/* golpe final: a tela escurece, os vultos do lutador convergem e explodem nas cores dele */
let dono=null;/* golpe múltiplo: só um dos acertos desenha a cena */
const apice=h=>(g,e,t)=>{if(t>.92)return;if(dono&&dono!==e&&Math.abs(e.t0-dono.t0)<900)return;dono=e;const eu=e.i<0,x=eu?e.x0:e.x1,y=(eu?e.y0:e.y1)-20,a=g.globalAlpha;
 g.globalAlpha=.55*Math.sin(t/.92*3.14);g.fillStyle='#07030f';g.fillRect(0,0,640,180);
 if(t<.55){const u=t/.55,img=sprite(H(),3+((t*20|0)%2));for(let i=0;i<4;i++){const k=i*1.57+.8,r=(1-u)*90;g.globalAlpha=.35+u*.5;g.drawImage(img,x-48+Math.cos(k)*r,y-44+Math.sin(k)*r*.5,96,96)}}
 else{const u=(t-.55)/.37;g.globalAlpha=1-u;for(let i=0;i<16;i++){const k=i*.393,r=u*110;for(let j=0;j<6;j++){g.fillStyle=[h.trim,'#fff',h.gi,'#ffd84a'][(i+j)%4];g.fillRect((x+Math.cos(k)*(r-j*6))|0,(y+Math.sin(k)*(r-j*6)*.7)|0,4,4)}}
  g.fillStyle='#fff';g.fillRect((x-3)|0,0,6,180*(1-u))}
 g.globalAlpha=a};
HEROES.forEach((h,hi)=>{h.mestre=MNOMES[hi].map((nome,j)=>{const[c,r,v]=MMOD[j],base=v[(hi*(j*2+3)+j)%v.length],f={};base.split(' ').forEach(t=>{if(t!='*')f[t[0]]=+t.slice(1)});
 const card={k:CARDS.length,h:h.id,n:'★ '+nome,c,f,all:base.includes('*'),r,mestre:j+1};if(j==4)card.fx=apice(h);else if(h.cards[0].fx&&!h.cards[0].peca)card.fx=h.cards[0].fx;CARDS.push(card);return card})});
/* ---------- roupas ---------- */
const ROUPAS=['Original','Treino de Bronze','Neon','Carnaval','Sombra','Lenda Dourada'];
const hsl=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round((l-a*Math.max(-1,Math.min(k-3,9-k,1)))*255).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const vestidos={};
function vestir(h,n){if(!n)return h;const key=h.id+':'+n;if(vestidos[key])return vestidos[key];const q=(h.id*47)%360;
 const c=[0,{gi:hsl((q+20)%360,.35,.32),trim:'#e0904a',extra:hsl(q,.6,.5)},
  {gi:'#141024',trim:hsl((q+180)%360,1,.62),extra:hsl((q+300)%360,1,.65)},
  {gi:hsl((q+90)%360,.85,.5),trim:hsl((q+210)%360,.95,.6),extra:hsl((q+320)%360,.95,.58),hair:hsl(q,.8,.45)},
  {gi:hsl((q+260)%360,.45,.14),trim:'#9a48ff',extra:hsl((q+280)%360,.55,.3),hair:'#0a0612'},
  {gi:'#e8b830',trim:'#fff4c0',extra:hsl(q,.75,.42)}][n];
 return vestidos[key]={...h,...c,sk:n}}
/* acessórios desenhados no corpo (R = retângulo, L = linha) */
function roupaAtras(o,R,L,hx,hy){if(o.sk==5){for(let i=0;i<22;i++)R(hx-9-(i*.55|0),21+i,11+(i*.35|0),1,i%6==5?shade(o.extra,.7):o.extra);R(hx-21,42,19,2,'#ffe070')}
 if(o.sk==4){L(hx-2,20,hx-12,24,3,o.trim);L(hx-12,24,hx-19,20,2,o.trim);L(hx-4,21,hx-14,31,2,shade(o.trim,.6))}
 if(o.sk==3){[[-9,-13,o.trim],[-3,-16,o.extra],[4,-14,o.gi]].forEach(([dx,dy,c])=>{L(hx,hy-6,hx+dx,hy+dy,3,c);R(hx+dx-2,hy+dy-2,4,4,c)})}
 if(o.sk==1){L(hx-6,hy-4,hx-14,hy+1,2,o.extra);L(hx-6,hy-3,hx-13,hy+6,2,shade(o.extra,.7))}}
function roupaFrente(o,R,L,hx,hy){
 if(o.sk==1){R(hx-6,hy-6,13,3,o.extra);R(14,26,3,6,o.trim)}
 if(o.sk==2){R(hx-1,hy-3,9,3,o.extra);R(hx+2,hy-2,5,1,'#ffffff');L(18,22,27,30,1,o.trim);L(18,30,27,22,1,o.extra);R(16,33,14,1,o.trim)}
 if(o.sk==3){for(let i=0;i<9;i++)R(17+(i*5)%11,21+(i*7)%10,2,2,[o.trim,o.extra,'#fff'][i%3])}
 if(o.sk==4){R(hx+2,hy-1,2,2,'#ff2040');R(hx-5,hy+2,12,5,o.gi);R(hx-5,hy+2,12,1,o.trim)}
 if(o.sk==5){R(hx-4,hy-11,10,3,'#ffd030');[0,4,8].forEach(i=>R(hx-4+i,hy-14,2,3,'#ffe878'));R(hx,hy-10,2,2,'#e8284a');R(19,21,7,2,'#fff4c0');R(21,23,3,3,'#e8284a')}}
/* objetos dos lutadores novos, na mão */
function objeto(W,x,y,R,L,tr,pose){
 if(W=='c'){R(x-1,y-8,5,11,'#3a8ae8');L(x-1,y-6,x+1,y-2,1,'#fff');L(x+3,y-6,x+1,y-2,1,'#fff')}
 if(W=='m'){R(x,y-7,7,11,'#f4f0e0');R(x+2,y-5,2,2,'#181820');R(x,y-2,7,1,'#181820');R(x+1,y+1,2,2,'#181820');R(x+4,y+1,2,2,'#181820')}
 if(W=='r'){R(x-1,y-5,8,8,'#e8482a');R(x+1,y-7,3,2,'#40b050');R(x+1,y-3,2,2,'#ff9a80')}
 if(W=='u'){L(x,y,x+4,y-11,1,'#e8e0d0');const c=['#ff3860','#ffe040','#30b860','#3890ff'];for(let j=0;j<5;j++)for(let i=-j*2-1;i<=j*2+1;i++)R(x+4+i,y-16+j,1,1,c[(i+20>>2)%4])}
 if(W=='o'){const bx=pose==4||pose==6?42:38,by=pose==4?20:pose==6?6:41;R(bx-3,by-4,7,9,'#f8f8f8');R(bx-4,by-3,9,7,'#f8f8f8');R(bx-1,by-1,3,3,'#181820')}}
/* ---------- progresso ---------- */
const nivelMestre=h=>Math.min(5,Math.max((best.w||{})[h]||0,best.champ[h]?1:0));
const roupaDe=h=>Math.min((best.skin||{})[h]||0,nivelMestre(h));
const fotos={};const foto=(h,n)=>fotos[h+':'+n]||(fotos[h+':'+n]=sprite(vestir(HEROES[h],n),0).toDataURL());
const estrelas=n=>'★'.repeat(n)+'☆'.repeat(5-n);
function painelMestre(h){const n=nivelMestre(h),sel=roupaDe(h);
 return`<div class="panel mestre"><div class="titulo">MAESTRIA ${n}/5 <span>${estrelas(n)}</span></div><div class="trilha"><i style="width:${n*20}%"></i></div><small>${n<5?`Vença mais uma run com ${HEROES[h].n} para liberar 1 carta e 1 roupa`:'Maestria completa! Tudo liberado.'}</small>
 <div class="roupas">${ROUPAS.map((r,i)=>`<button class="roupa r${i} ${i==sel?'on':''} ${i>n?'trava':''}" ${i<=n?`data-a="sk" data-v="${i}"`:''}><img src="${foto(h,i)}" alt=""><b>${i>n?'🔒 Nível '+i:r}</b></button>`).join('')}</div></div>`}
const cartasMestre=h=>`<div class="titulo">Cartas de Maestria</div><div class="cards">${HEROES[h].mestre.map(c=>{const t=c.mestre>nivelMestre(h);return`<div class="mcarta ${t?'trava':''}">${cardHTML({k:c.k,u:0})}<small>${t?'🔒 Nível '+c.mestre:'Liberada'}</small></div>`}).join('')}</div>`;
