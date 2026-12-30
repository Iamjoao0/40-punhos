/* ========= baralho inicial: 5 ataques básicos, 5 defesas e 1 ataque de afinidade ========= */
const basics=h=>[h.cards.find(c=>c.f.a!==undefined&&!c.f.b),h.cards.find(c=>c.f.b&&c.f.a===undefined)];
const startDeck=h=>{const[a,d]=basics(h),af=affCards(h.id).find(c=>c.f.a!==undefined);return[a,a,a,a,a,d,d,d,d,d,af].map(c=>({k:c.k,u:0}))};
/* ========= 50 cartas neutras: servem para todos, só na loja e nas escolhas ========= */
/* nome,custo,efeitos,golpe,raridade */
const NEUTRAL=`Empurrão,0,a4,soco,0;Tapa Franco,1,a8,soco,0;Chute Simples,1,a7 d1,chute,0;Ombrada,1,a6 b4,soco,0;Cabeçada de Rua,1,a10,cabeca,0;Cotovelada Seca,1,a7 w1,soco,0;Joelhada Curta de Beco,1,a7 v1,joelho,0;Dois Sopapos,1,a4 x2,soco,0;Rasteira de Quintal,1,a5 w2,chute,0;Pontapé,0,a5,chute,0;
Golpe Desesperado,0,a7 w1,soco,1;Investida Cega,2,a14,soco,0;Voadora de Botequim,2,a12 v1,chute,1;Agarrão Bruto,2,a10 b6,pega,1;Varrida Geral,2,a9 *,chute,1;Palmas no Ouvido,1,a5 w1 v1,soco,1;Três Cascudos,2,a4 x3,soco,1;Soco Carregado,3,a24,soco,1;Fúria de Arquibancada,3,a14 *,soco,2;Golpe de Sorte,1,a9 d1,soco,1;
Último Recurso,3,a30,soco,2;Banquinho na Testa,2,a18,pega,2;Chuva de Tapas,2,a3 x6,soco,2;Arremesso de Banco,2,a11 w2,pega,1;Bico na Canela,0,a3 v1,chute,0;Guarda Simples,1,b8,-,0;Encolher,0,b4,-,0;Recuar um Passo,1,b6 d1,-,0;Muralha de Braços,2,b15,-,1;Rolar no Chão,1,b7 e1,-,1;
Respirar Fundo,0,d2,-,1;Gole de Água,1,h5 b3,-,1;Grito de Guerra,1,s2,-,2;Alongamento,1,s1 b5,-,1;Intimidar,0,w2,-,1;Estudar o Rival,1,v2 d1,-,1;Segundo Fôlego de Ringue,0,e2,-,2;Toalha Molhada,1,b9 h2,-,1;Olho de Águia,0,v1 d1,-,0;Pé Firme,1,b10,-,0;
Plateia a Favor,1,d2 b4,-,1;Água com Sal,0,h3,-,1;Postura de Ferro,2,b12 s1,-,2;Finta de Corpo,0,b3 w1,-,0;Plano B,1,d3,-,1;Adrenalina de Beco,0,e1 d1,-,2;Pimenta nos Olhos,1,w2 v2,-,2;Faca de Cozinha Cega,1,a6 p2,soco,1;Curativo,1,h6,-,1;Contragolpe de Rua,1,a6 b6,soco,1`.split(';').map(s=>{const[n,c,e,kd,r]=s.trim().split(','),f={};e.split(' ').forEach(t=>{if(t!='*')f[t[0]]=+t.slice(1)});
 const card={k:CARDS.length,h:-1,neutral:true,n,c:+c,f,all:e.includes('*'),r:+r};if(f.a!==undefined)card.kind=kd;CARDS.push(card);return card});
/* cada neutra com movimento próprio (nenhum lutador usa estes) */
{const bases=[...POOL.soco,...POOL.chute,...POOL.pega];NEUTRAL.forEach((c,i)=>{if(c.f.a===undefined){MOVE[c.k]=POOL.postura[i%POOL.postura.length];return}
 const n=bases[i%bases.length],K=MV[n].k,id=n+'~n'+i;MV[id]={gh:!!MV[n].gh,k:[K[0],{t:.14,x:.35,y:14+(i%5)*9,r:0,p:[2,11,13,9,12][i%5],s:i%2?-1:1},...K.filter(k=>k.t>=.25)]};MOVE[c.k]=id})}
/* ========= mais 10 chefes ========= */
Object.assign(TRAITS,{bleed:['Navalha','a cada 2 turnos te corta em 4 de vida'],last:['Desespero','abaixo da metade da vida ganha 5 de Força']});
BOSSES.push(...`Capitão Ressaca|#1d4a6a|#ffe0a0|1|w|shell|a12;b14;a6x3;a17
Madame Navalha|#6a0f2a|#f8f8f8|3|k|bleed|a10;a5x3;b12 s1;a15
O Carcereiro|#2c2c2c|#b0b0b0|6|p|crush|b16;a14;w2 a10;a19
Irmã Ferrugem|#8a4a1a|#40d0c0|7|l|drain|a11;a7x2;b15;a16
Zumbi do Ringue|#3a5a2a|#d0ff80|2|g|regen|a10;a12;b10 s1;a8x3
Rei do Porão|#4a1a6a|#ffd040|5|p|last|a11;b14;a13;a6x3
Sombra Dupla|#101018|#8080ff|0|s|swift|a7x2;s2 b8;a6x2;a14
Tia Peçonha|#1a6a3a|#e040c0|4|c|hex|a9;a5x3;b16;v2 a14
O Cobrador|#5a5a20|#ff6040|1|b|mark|a15;b10;a8x2;s2 a11
Gigante de Barro|#7a3a20|#f0c080|6|p|cap|b20;a16;a9x2;a21`.split('\n').map(l=>{const[n,gi,trim,cut,wp,trait,p]=l.split('|');return{n,gi,trim,cut:+cut,wp,trait,pat:p.split(';')}}));
