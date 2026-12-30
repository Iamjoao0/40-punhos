/* ========= lutadores 41 e 42, inspirados nos memes (personagens originais) ========= */
const NEW=[
{p:['Zé Proibido','Capoeira Proibida',2,'#08060a',3,'#141018','#ff2440','-','Cordel Rasgado','proibida'],
 mech:['Selo Proibido','A cada 3 ataques, o próximo causa o dobro, mas você perde 2 de vida.',{turn(){},dmg:d=>B.r>=3?d*2:d,after(c){if(!isA(c))return;if(B.r>=3){B.r=0;B.hp=Math.max(1,B.hp-2);say('☠ PROIBIDO!')}else B.r++}}],
 rel:['☠','Berimbau Trincado','Começa o combate com o Selo em 2.',{start:()=>{B.r=2}}],
 ks:'cccccchcccc',
 own:'Armada Proibida;Negaça Sombria;Meia-Lua Negra;Ginga do Além;Capoeira Proibida ☠;Queixada Maldita;Rasteira Fantasma;Martelo Sem Lei;Cabeçada Vetada;Toque Censurado;Aú Sinistro;Benção Amaldiçoada;Ponteira Vetada;Chapa da Meia-Noite;Meia-Lua do Sumiço;Cocorinha Sinistra;Rolê nas Trevas;Vingativa Cruel;Gancho Banido;Banda do Sumiço;Godeme Sombrio;Berimbau Mudo;Martelo Interditado;Roda Lacrada;Compasso do Fim;Varredura Noturna;Voo Clandestino',
 aff:['Segredo Proibido','☠','Perde 1 de vida e causa {v}',(v,f)=>{B.hp=Math.max(1,B.hp-1);hurt(f,v)},'Sussurro,0,a2,6;Página Arrancada,1,a5,9;Ritual da Roda,2,a9,18;Olhar Vetado,0,b2,5;Golpe Sem Nome,1,a6,8;Juramento Calado,1,b7,11;Mestre Esquecido,2,a9 b5,14;Noite de Lua Vermelha,3,a15 b8,22'],
 style:(g,x,y,t,s)=>{ring(g,22,(a,k)=>{const r=(34-t*20)*s;R_(g,x+Math.cos(a-t*7)*r,y+Math.sin(a-t*7)*r*.8,3,3,k%3?'#1a0008':'#ff2440')});if(t<.7){R_(g,x-8,y-42,16,12,'#f0e8e0');R_(g,x-5,y-38,4,4,'#12040a');R_(g,x+2,y-38,4,4,'#12040a');R_(g,x-4,y-30,9,4,'#f0e8e0')}}},
{p:['Tião Ibirixi','Muay Thai Ibirixi',1,'#1a100a',6,'#f0c010','#18a050','w','Faixa Torta','ibirixi'],
 mech:['Técnica Ibirixi','Todo ataque sai de um jeito: +3 de dano, 3 de bloqueio ou (1 em 4) compra 1 carta.',{pre(c){if(!isA(c))return;const n=rnd(4);B.r=n<2?3:0;if(n==2){B.blk+=3;say('Ibirixi! +3 bloqueio')}if(n==3){draw(1);say('Ibirixi! +1 carta')}},dmg:d=>d+B.r,after(){B.r=0}}],
 rel:['🙏','Mongkon do Mestre','Começa o turno com +2 de bloqueio.',{turn:()=>addBlk(2)}],
 ks:'jcjjcchcjcj',
 own:'Joelhada Ibirixi;Guarda do Mestre;Chute Ibirixi;Respira Ibirixi;Muay Thai Ibirixi ☠;Cotovelo Torto;Teep de Ladinho;Voadora do Mestre;Joelho Pensativo;Dancinha do Ringue;Pulo do Sábio;Canelada Filosófica;Chute de Aquecimento;Joelho Desconfiado;Duplo Ibirixi;Guarda Inventada;Passinho de Lado;Finge que Sai e Volta;Passo Ensaiado;Cotovelo Surpresa;Aula Particular;Saudação Demorada;Chutão Professoral;Pose de Sabedoria;Sequência Sem Sentido;Giro do Mestre;Técnica Final do Ibirixi',
 aff:['Ensinamento do Mestre','🙏','Sorteio: {v} de bloqueio ou {v} de dano em todos',v=>{rnd(2)?addBlk(v):dmgAll(v)},'Primeira Aula,0,b2,3;Anota Aí,1,a5,5;Graduação Ibirixi,2,a8,10;Olha o Detalhe,0,a2,3;Repete Comigo,1,a6,4;Postura Certa,1,b7,6;Prova Prática,2,a9 b5,8;Diploma do Mestre,3,a15 b8,14'],
 style:(g,x,y,t,s)=>{ring(g,10,(a,k)=>{const px=x+Math.cos(a+t*4)*(10+t*30)*s,py=y-10+Math.sin(a*2+t*9)*16;R_(g,px,py-6,2,8,'#ffe040');R_(g,px,py+4,2,2,'#ffe040');R_(g,px+4,py,4,2,'#20c060')});if(t<.6)[0,1,2].forEach(i=>R_(g,x-20+i*18,y-44-Math.abs(Math.sin(t*20+i))*8,6,6,i%2?'#20c060':'#ffe040'))}}];
/* 27 cartas próprias: começo (2 básicas + 2), a assinatura, e o resto */
const OWN=[[1,'a6',0],[1,'b5',0],[1,'a5 v1',0],[0,'b3 d1',0],[3,'a4 x7',2]],REST=[[2,'a13',0],[1,'a6 w2',1],[2,'a12 v1',1],[1,'a9',0],[0,'d2',0],[1,'a8',0],[1,'b9',0]];
NEW.forEach(d=>{const id=HEROES.length,[n,style,skin,hair,cut,gi,trim,wp,rel,mk]=d.p;M[mk]=d.mech;STYLE.push(d.style);
 const h={id,n,style,skin,hair,cut,gi,trim,wp,rel,mk,hp:72,cards:[]};HEROES.push(h);
 /* mesma curva de custos dos outros: 12 iniciais + os 15 modelos extras */
 const table=[...OWN,...REST,...SLOTS];let at=0;
 d.own.split(';').forEach((name,j)=>{const[c,base,r]=table[j],f={};(base||'d2').split(' ').forEach(t=>{if(t!='*')f[t[0]]=+t.slice(1)});
  const card={k:CARDS.length,h:id,n:name,c,f,all:(base||'').includes('*'),r};
  if(f.a!==undefined)card.kind=KIND[d.ks[at++%d.ks.length]];if(j==4)card.kind=KIND[d.ks[0]];CARDS.push(card);h.cards.push(card)});
 const[an,icon,text,fn,list]=d.aff;AFF[id]=[an,icon,text,fn,list];
 list.split(';').forEach((s,j)=>{const[cn,c,base,v]=s.split(','),f={};base.split(' ').forEach(t=>f[t[0]]=+t.slice(1));f.z=+v;
  CARDS.push({k:CARDS.length,h:id,n:cn,c:+c,f,all:false,r:[0,1,2,0,1,1,1,2][j],aff:true})});
 addRel('x'+id,...d.rel,id)});
/* ---------- golpes do Ibirixi, com os nomes do vídeo ---------- */
const NEW_DECK=(h,idx)=>idx.map(j=>HEROES[h].cards[j].k);
HEROES[40].start=NEW_DECK(40,[0,0,0,1,1,1,1,2,3,4]);
{const h=HEROES[41],wind=(g,e,t)=>{const x0=e.x0+8,x1=e.x1+24;for(let i=0;i<9;i++){const u=t*1.5-i*.06;if(u<0||u>1)continue;const x=x0+(x1-x0)*u,y=e.y1-24+(i%4)*9+Math.sin(u*9+i)*4;
  g.fillStyle=i%2?'#dff8ff':'#8fdcff';g.fillRect(x|0,y|0,16,2);g.fillRect((x+12)|0,(y-3)|0,4,2);g.fillRect((x-10)|0,(y+3)|0,8,1)}
  if(t<.3){g.fillStyle='#fff';const r=4+t*40;for(let k=0;k<12;k++)g.fillRect((x0+Math.cos(k/2)*r)|0,(e.y0+Math.sin(k/2)*r)|0,2,2)}};
 /* nome antigo | nome | custo | efeitos | tipo | movimento */
 const list=[['Joelhada Ibirixi','Ibixibixi',1,{a:4,x:2},'soco','ib_socos'],['Cotovelo Torto','Cablick',1,{a:5,x:2},'soco','ib_cotovelo'],['Teep de Ladinho','Rancher Swag',1,{a:8,v:1},'chute','ib_swag'],
  ['Chute Ibirixi','Cuspida',1,{a:5,x:2},'chute','ib_cuspida'],['Voadora do Mestre','Jefery',2,{a:7,x:2},'soco','ib_gancho'],['Duplo Ibirixi','Ibixi Ibixi',0,{a:2,x:2},'soco','ib_jab'],
  ['Joelho Pensativo','Ibixi Pow Pow',1,{a:4,x:2,w:1},'soco','ib_costela'],['Cotovelo Surpresa','Ibirixibi',2,{a:14},'joelho','ib_joelho'],['Chutão Professoral','Palmada de Vento',1,{a:7},'vento','ib_palma']];
 const mine=list.map(([old,n,c,f,kind,move])=>{const card=h.cards.find(q=>q.n==old);Object.assign(card,{n,c,f,kind,move,all:move=='ib_palma'});if(move=='ib_palma')card.fx=wind;return card});
 h.cards=[...mine,...h.cards.filter(c=>!mine.includes(c))];
 h.start=[...mine.map(c=>c.k),...['b5','b5','b5'].map(()=>h.cards.find(c=>c.n=='Guarda do Mestre').k),h.cards.find(c=>c.n=='Muay Thai Ibirixi ☠').k]}
