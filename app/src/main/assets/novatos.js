/* ========= cinco lutadores novos: vó do chinelo, dominó, feira, frevo e várzea ========= */
/* desenhos 9x9 que voam nos golpes de cada um */
const COISAS={chinelo:['...###...','..#ooo#..','..#o.o#..','..#.o.#..','..##o##..','..#####..','..#####..','..#####..','...###...'],
 pedra:['#########','#.......#','#.o...o.#','#.......#','#########','#.......#','#...o...#','#.......#','#########'],
 fruta:['.....oo..','....o....','..##o##..','.#######.','#..######','#.#######','#########','.#######.','..##.##..'],
 sombrinha:['....o....','..#ooo#..','.##ooo##.','###ooo###','o#.#o#.#o','....o....','....o....','....o.o..','.....o...'],
 bola:['...###...','.##...##.','.#..o..#.','#..ooo..#','#.ooooo.#','#..ooo..#','.#.....#.','.##...##.','...###...']};
function coisa(g,nome,x,y,s,cor,det,giro){const m=COISAS[nome];g.save();g.translate(x|0,y|0);if(giro)g.rotate(giro);const o=-4.5*s;
 const p=(dx,dy,fixa)=>m.forEach((l,j)=>{for(let i=0;i<9;i++)if(l[i]!='.'){g.fillStyle=fixa||(l[i]=='o'?det:cor);g.fillRect((o+i*s+dx)|0,(o+j*s+dy)|0,s,s)}});
 p(-1,0,'#14101c');p(1,0,'#14101c');p(0,-1,'#14101c');p(0,1,'#14101c');p(0,0);g.restore()}
const voa=(nome,cor,det,modo)=>(g,e,t)=>{if(t>.85)return;const eu=e.i<0,x=eu?e.x0:e.x1,y=(eu?e.y0:e.y1)-24,u=Math.min(1,t*1.6),a=e.x0+14;
 if(eu){for(let i=0;i<3;i++){const k=i*2.09+t*8;coisa(g,nome,x+Math.cos(k)*24,y+Math.sin(k)*14,1,cor,det)}return}
 if(modo==0){const X=a+(x-a)*u;for(let i=1;i<4;i++){g.fillStyle=det+'66';g.fillRect((X-i*11)|0,(y+Math.sin(u*7-i*.5)*16)|0,7,2)}coisa(g,nome,X,y+Math.sin(u*7)*16,2,cor,det,t*26)}
 if(modo==1){for(let i=0;i<5;i++){const v=Math.min(1,Math.max(0,u*1.5-i*.12));if(v>0)coisa(g,nome,x-30+i*15,y-70+v*(70+(i%2)*10),2,cor,det,v<1?v*4:0)}}
 if(modo==2){for(let i=0;i<7;i++){const v=Math.min(1,Math.max(0,u*1.4-i*.07));if(v>0&&v<1)coisa(g,nome,a+(x-a)*v,y-Math.sin(v*3.14)*(16+i*7)+i*3,i%3?1:2,i%2?cor:det,i%2?det:cor,v*9)}}
 if(modo==3){const r=10+u*24;for(let i=0;i<6;i++){const k=i*1.05+t*11;coisa(g,nome,x+Math.cos(k)*r,y+Math.sin(k)*r*.6,1,i%2?cor:det,i%2?det:cor)}coisa(g,nome,x,y-6,3,cor,det,t*9)}
 if(modo==4){const X=a+(x-a)*u,Y=y+22-Math.sin(u*3.14)*46;coisa(g,nome,X,Y,2,cor,det,t*30);if(u>=1)for(let i=0;i<10;i++){g.fillStyle=i%2?'#fff':det;g.fillRect((x+Math.cos(i*.63)*(t-.6)*120)|0,(y+Math.sin(i*.63)*(t-.6)*90)|0,3,3)}}};
/* id, nome, estilo, pele, cabelo, corte, roupa, detalhe, objeto, vida */
[{p:['Dona Cida','Chinelada da Vó',1,'#e8e4ec',2,'#8a3a7a','#ffd0e0','c'],coisa:['chinelo','#3a8ae8','#ffffff',0],
  mech:['Chinelo Voador','A cada 4 cartas, o chinelo voa sozinho e causa 8 num inimigo.',{after(){if(++B.r>=4){B.r=0;const t=alive();if(t.length){say('CHINELADA!');hurt(pick(t),8)}}}}],
  rel:['☕','Cafezinho Passado','Começa o combate com o chinelo em 2 de 4.',{start:()=>{B.r=2}}],
  own:'Chinelada;Avental Reforçado;Puxão de Orelha;Bolo de Fubá;Chinelo Teleguiado;Vassourada;Sermão Comprido;Bolsa de Feira;Cabo de Rodo;Reza Forte;Pano de Prato;Cadeira de Balanço;Peteleco;Beliscão Torcido;Chinelo Duplo;Xale Grosso;Lembrança Boa;Benzimento;Agulha de Crochê;Olhar de Reprovação;Nome Completo;Chá de Boldo;Colher de Pau;Portão Trancado;Chinelada em Série;Faxina Geral;Vai Buscar o Cinto Não',
  aff:['Colo de Vó','🧶','Ganha {v} de bloqueio e cura 1',v=>{addBlk(v);heal(1)},'Come Mais um Pouco,0,a2,3;Leva um Casaco,0,b2,4;Fuxico,1,a5,5;Tricô Rápido,1,a6,4;Sopa Quente,1,b7,6;Herança da Família,2,a8,8;Conselho de Vó,2,a9 b5,9;Domingo na Casa da Vó,3,a15 b8,14']},
 {p:['Tonhão Pedra','Dominó de Praça',2,'#d8d4d0',7,'#2a5a4a','#f0e8d0','m'],coisa:['pedra','#f4f0e0','#181820',1],
  mech:['Encaixe','Carta do mesmo custo da anterior: +3 de dano e +1 de bloqueio.',{pre(c){B.enc=B.ant===c.c;B.ant=c.c},dmg:x=>x+(B.enc?3:0),after(){if(B.enc)B.blk+=1},turn(){B.ant=undefined;B.enc=false}}],
  rel:['🀫','Pedra da Sorte','Começa o combate com 8 de bloqueio.',{start:()=>addBlk(8)}],
  own:'Pedrada na Mesa;Muro de Peças;Carroção de Sena;Embaralhar;Batida de Cruzada;Lá e Lô;Passou a Vez;Contar os Pontos;Sena na Cara;Comprar do Monte;Terno Seco;Mesa de Cimento;Ás Ligeiro;Duque Cantado;Quadra Dobrada;Jogo Trancado;Olho no Parceiro;Quina Firme;Peça Marcada;Gato de Galocha;Cutucão de Banco;Gelada no Isopor;Bateu na Ponta;Caixa Fechada;Fileira Caindo;Mesa de Pernas pro Ar;Lê e Lo de Ouro',
  aff:['Duplas','🁣','Causa {v} duas vezes',(v,f)=>{hurt(f,v);hurt(f,v)},'Puxada Curta,0,a2,2;Sinal Discreto,0,b2,2;Parceria,1,a5,3;Revide na Mesa,1,a6,3;Cobertura,1,b7,3;Passe Livre,2,a8,5;Contagem Alta,2,a9 b5,6;Campeonato da Praça,3,a15 b8,9']},
 {p:['Rosa da Feira','Fruta Voadora',1,'#3a1c10',4,'#d84838','#ffe070','r'],coisa:['fruta','#e8482a','#40b050',2],
  mech:['Sacolão','Cada carta pega a próxima fruta: 🍌 3 de bloqueio, 🍊 cura 1, 🌶 1 Veneno num inimigo, 🍉 +3 de dano na carta seguinte.',{pre(){B.mel=B.fruta%4==3;},dmg:x=>x+(B.mel?3:0),after(){const i=(B.fruta=(B.fruta||0))%4;B.fruta++;if(i==0)B.blk+=3;if(i==1)heal(1);if(i==2){const t=alive();if(t.length)pick(t).p+=1}B.mel=false},turn(){B.fruta=B.fruta||0}}],
  rel:['🧺','Cesta Cheia','Começa o combate já na pimenta.',{start:()=>{B.fruta=2}}],
  own:'Banana Arremessada;Caixote Escudo;Pimenta no Olho;Caldo de Cana;Melancia Bomba;Abacaxi Espinhudo;Grito de Freguesia;Tomate Maduro;Coco Verde;Pregão da Manhã;Laranja Certeira;Lona Esticada;Acerola Rápida;Mamão Pesado;Limões em Rajada;Sacola Reforçada;Prova Grátis;Pastel Quente;Manga com Fiapo;Quiabo Escorregadio;Pequi Traiçoeiro;Xepa;Jaca Caindo;Barraca Armada;Cacho de Uvas;Chuva de Tomate;Carrinho Desgovernado',
  aff:['Tempero','🌶','Aplica {v} de Veneno',(v,f)=>{if(f)f.p+=v},'Cheiro Verde,0,a2,1;Alho Socado,0,b2,1;Pimenta de Cheiro,1,a5,2;Coentro na Cara,1,a6,2;Sal Grosso,1,b7,2;Molho Curtido,2,a8,3;Cumari Brava,2,a9 b5,4;Vatapá Fervendo,3,a15 b8,6']},
 {p:['Lia Sombrinha','Frevo de Combate',0,'#c84018',3,'#2048c8','#ff9020','u'],coisa:['sombrinha','#ff3860','#ffe040',3],
  mech:['Passo do Frevo','A 3ª carta de cada turno compra 1 e dá 4 de bloqueio.',{turn(){B.r=0},after(){if(++B.r==3){B.blk+=4;draw(1);say('FERVEU!')}}}],
  rel:['🎺','Clarim de Recife','No início de cada turno: +2 de bloqueio.',{turn:()=>addBlk(2)}],
  own:'Tesoura do Frevo;Sombrinha Aberta;Ferrolho;Gole de Água de Coco;Tempestade de Passos;Locomotiva;Dobradiça;Parafuso no Ar;Saca-Rolha;Aquecer a Orquestra;Ponta e Calcanhar;Guarda-Chuva de Aço;Pisada Ligeira;Coice de Passista;Passo do Siri;Roda de Fitas;Meia-Volta Frevada;Cortejo;Abre-Alas;Confete no Olho;Pernada de Ladeira;Fôlego de Metais;Ladeira de Olinda;Estandarte Erguido;Quatro Pontas;Arrastão de Bloco;Apoteose do Frevo',
  aff:['Orquestra','🎺','Causa {v} em todos',v=>dmgAll(v),'Caixa Clara,0,a2,1;Marcação,0,b2,1;Trombone,1,a5,3;Sopro Agudo,1,a6,3;Surdo Grave,1,b7,3;Frevo Rasgado,2,a8,5;Regência,2,a9 b5,5;Banda Inteira,3,a15 b8,9']},
 {p:['Dinho Dez','Futebol de Várzea',1,'#100808',5,'#f0c818','#1868d0','o'],coisa:['bola','#f8f8f8','#181820',4],
  mech:['Tabelinha','A cada 5 ataques sai um GOL: 14 de dano em todos.',{after(c){if(!isA(c))return;if(++B.r>=5){B.r=0;say('GOOOL!');dmgAll(14)}}}],
  rel:['👟','Chuteira Surrada','Começa o combate com a tabela em 2 de 5.',{start:()=>{B.r=2}}],
  own:'Bicuda;Barreira;Carretilha;Molhar o Bico;Bomba no Ângulo;Voleio;Catimba;Trivela;Peito de Pombo;Aquecimento de Várzea;Chute de Primeira;Retranca;Toque de Letra;Cabeceio;Pedalada;Zaga Fechada;Domínio no Peito;Caneleira;Chapéu no Zagueiro;Caneta;Drible da Vaca;Lançamento Longo;Bicicleta;Ônibus na Área;Tiki-Taka de Terra;Falta Ensaiada;Gol de Placa',
  aff:['Torcida da Várzea','📣','Ganha {v} de bloqueio e causa {v}',(v,f)=>{addBlk(v);hurt(f,v)},'Grito do Alambrado,0,a2,2;Banco de Reserva,0,b2,2;Apito Amigo,1,a5,3;Bandeirão,1,a6,3;Churrasco no Campo,1,b7,4;Pressão da Galera,2,a8,5;Técnico Gritando,2,a9 b5,6;Final do Bairro,3,a15 b8,9']}
].forEach(d=>{const id=HEROES.length,[n,style,skin,hair,cut,gi,trim,wp]=d.p,mk='novo'+id;M[mk]=d.mech;
 const h={id,n,style,skin,hair,cut,gi,trim,wp,rel:d.rel[1],mk,hp:72,cards:[]};HEROES.push(h);
 const[nome,cor,det,modo]=d.coisa,fx=voa(nome,cor,det,modo);
 STYLE.push((g,x,y,t,s)=>ring(g,8,(a,k)=>{g.fillStyle=k%2?cor:det;g.fillRect((x+Math.cos(a+t*5)*(8+t*30))|0,(y-20+Math.sin(a+t*5)*(8+t*22))|0,3,3)}));
 const table=[...OWN,...REST,...SLOTS];
 d.own.split(';').forEach((name,j)=>{const[c,base,r]=table[j],f={};(base||'b4 e1').split(' ').forEach(t=>{if(t!='*')f[t[0]]=+t.slice(1)});
  const card={k:CARDS.length,h:id,n:name,c,f,all:(base||'').includes('*'),r,fx};if(f.a!==undefined)card.kind=['chute','chute','soco'][nome=='bola'?j%2:2];CARDS.push(card);h.cards.push(card)});
 const[an,icon,text,fn,list]=d.aff;AFF[id]=[an,icon,text,fn,list];
 list.split(';').forEach((s,j)=>{const[cn,c,base,v]=s.split(','),f={};base.split(' ').forEach(t=>f[t[0]]=+t.slice(1));f.z=+v;
  CARDS.push({k:CARDS.length,h:id,n:cn,c:+c,f,all:false,r:[0,1,2,0,1,1,1,2][j],aff:true,fx})});
 addRel('x'+id,...d.rel,id)});
