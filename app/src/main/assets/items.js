const RELICS={raiz:['🌱','Chá de Raiz','Cura 8 após cada combate.'],pedra:['🪨','Pedra de Treino','Começa o combate com 10 de bloqueio.'],dente:['🦷','Dente de Tigre','+1 Força em todo combate.'],pena:['🪶','Pena Ligeira','+2 cartas no 1º turno.'],moeda:['🪙','Moeda da Sorte','+50% de ouro.'],figa:['🤞','Figa','Inimigos começam com Fraqueza 2.'],coracao:['❤️','Coração de Barro','+15 de vida máxima.'],vela:['🕯️','Incenso','+1 energia no 1º turno.'],espinho:['🌵','Faixa de Pregos','Quem te ataca sofre 3.'],sal:['🧂','Sal Grosso','Inimigos começam Vulneráveis 2.'],ampulheta:['⏳','Ampulheta','A cada 3 turnos, +2 energia.'],casco:['🐚','Casco Antigo','Fim do turno: +3 de bloqueio.'],coroa:['👑','Cinturão de Ouro','+1 energia todo turno.'],fenix:['🔥','Segundo Fôlego','Uma vez por run, revive com metade da vida.'],sino:['🛎️','Gongo','+1 carta por turno.']};
/* ================= AFINIDADES: 40 regras, 3 cartas cada ================= */
const F=()=>alive(),dmgAll=n=>F().forEach(f=>hurt(f,n)),addBlk=n=>{B.blk+=n},st=(f,k,n)=>{if(f)f[k]+=n},allSt=(k,n)=>F().forEach(f=>f[k]+=n);
/* nome|ícone|texto ({v})|cartas: Nome,custo,base,v */
const AFF=[
['Berimbau','🪘','Após ataque: {v}x2 de bloqueio. Senão: {v}x2 de dano',(v,f)=>B.last&&isA(B.last)?addBlk(v*2):hurt(f,v*2),'Toque de Angola,1,b3,3;São Bento Grande,1,a5,4;Chamada de Mestre,2,a8 b6,6'],
['Contagem','🔟','Dano {v} por carta já jogada no turno',(v,f)=>hurt(f,v*B.n),'Um no Gongo,0,,2;Oitavo Round,1,a4,3;Contagem Final,2,a8,6'],
['Canela de Aço','🦵','Quebra o bloqueio do alvo e causa {v}',(v,f)=>{if(f&&f.blk){f.blk=0;hurt(f,v)}},'Corta-Canela,1,a6,5;Bambu Partido,1,a5 v1,7;Tigre de Sião,2,a12,12'],
['Contrapeso','⚖️','Gasta até {v} de bloqueio e causa isso em dano',(v,f)=>{const n=Math.min(B.blk,v);B.blk-=n;hurt(f,n)},'Desequilíbrio,0,b4,8;Alavanca Viva,1,b8,12;Balança do Mestre,2,b14,20'],
['Pressão no Braço','🦾','O alvo perde {v} de Força',(v,f)=>st(f,'str',-v),'Cotovelo Preso,1,a4,1;Americana,1,b6,2;Armlock Voador,2,a10,3'],
['Ibuki','🌬️','Se for a 1ª carta do turno: +{v} energia',v=>{if(B.n==0)B.en+=v},'Ar Profundo,1,b7,1;Postura Sanchin,1,b9,1;Exalação do Dragão,2,a14,2'],
['Céu Aberto','🦅','Dano {v} por inimigo vivo',(v,f)=>hurt(f,v*F().length),'Salto Alado,1,a4,3;Chute Cometa,1,a6,4;Pisão do Céu,2,a10,7'],
['Ninhada Verde','🦗','Mais {v} golpes de 2',(v,f)=>{for(let i=0;i<v;i++)hurt(f,2+B.str)},'Ovos de Jade,1,b4,2;Asas Serrilhadas,1,a3,3;Rainha Louva,2,a5,6'],
['Quietude','🪷','Se não atacou no turno: {v} de bloqueio',v=>{if(!B.atkd)addBlk(v)},'Lago Parado,1,b5,5;Uma Perna Só,0,b2,4;Céu Sem Vento,2,b10,12'],
['Roleta de Boteco','🎲','Dano extra entre 1 e {v}',(v,f)=>hurt(f,1+rnd(v)),'Dado Torto,0,a2,8;Saideira,1,a3,16;Aposta Cega,2,a5,32'],
['Terra Firme','⛰️','Dobra seu bloqueio (ganha até {v})',v=>addBlk(Math.min(B.blk,v)),'Pé Plantado,1,b6,8;Montanha,1,b9,12;Tremor do Dohyo,2,b12 a6,20'],
['Contratempo','🎻','Se o alvo vai atacar: Fraqueza {v}',(v,f)=>{if(willAtk(f))st(f,'w',v)},'Compasso Falso,0,a3,1;Segunda Intenção,1,b7,2;Toque de Honra,2,a12,3'],
['Paciência','⏳','Dano {v} por turno de combate',(v,f)=>hurt(f,v*B.turn),'Primeira Geada,1,b5,2;Folha que Cai,1,a4,3;Inverno Inteiro,3,a10,8'],
['Ovação','👏','Se o alvo está abaixo da metade: +{v} Força',(v,f)=>{if(f&&f.hp<f.max/2)B.str+=v},'Vaia Virada,0,a4,1;Arquibancada,1,a7,2;Cinturão Erguido,2,a14,4'],
['Pas de Deux','🩰','Se já jogou 2+ cartas no turno: compra {v}',v=>{if(B.n>=2)draw(v)},'Meia Ponta,0,b2,1;Arabesque,1,a6,2;Coda,2,a10,3'],
['Instinto','👁️','Bloqueio {v} por inimigo que vai atacar',v=>addBlk(v*F().filter(willAtk).length),'Visão Periférica,0,,4;Leitura de Perigo,1,a5,6;Plano de Fuga,2,b8,9'],
['Mão Leve','🤲','Dano {v} por carta de custo 0 na mão',(v,f)=>hurt(f,v*B.hand.filter(x=>cardOf(x).c==0).length),'Toque Surdo,0,a2,2;Ponte Quebrada,1,a5,4;Cem Ecos,1,d2,6'],
['Devolução','🌊','Metade do bloqueio +{v} em todos',v=>dmgAll((B.blk>>1)+v),'Ressaca Mansa,1,b6,0;Espiral Antiga,2,b12,2;Oceano Imóvel,3,b20,5'],
['Espelhismo','👥','Desvia os próximos {v} golpes',v=>{B.dodge+=v},'Boneco de Palha,1,a3,1;Três Silhuetas,2,a6,2;Noite Sem Lua,3,a9,3'],
['Círculo Perfeito','⭕','Passa sua Fraqueza e Vulnerável ao alvo; bloqueio {v}',(v,f)=>{if(f){f.w+=B.w;f.v+=B.v;B.w=B.v=0}addBlk(v)},'Giro Sereno,0,,4;Entrada Lateral,1,a6,5;Universo Redondo,2,a9,12'],
['Caçada','🐻','Alvo Vulnerável: dano {v}. Senão: Vulnerável 2',(v,f)=>f&&f.v?hurt(f,v):st(f,'v',2),'Farejar,0,,8;Emboscada,1,a5,12;Abate na Neve,2,a9,22'],
['Adrenalina','💉','Se ficar sem energia: +{v} energia',v=>{if(B.en==0)B.en+=v},'Arrancada,1,a7,1;Último Gás,2,a13,2;Coração Disparado,3,a22,3'],
['Espólio Olímpico','🏛️','Rouba até {v} de bloqueio do alvo',(v,f)=>{if(f){const n=Math.min(f.blk,v);f.blk-=n;addBlk(n+2)}},'Mão no Escudo,0,a3,6;Tomar a Posição,1,a7,10;Louros do Vencedor,2,a12 b6,18'],
['Vento Norte','🧭','Ganha {v} de Mira',v=>{B.r=Math.min(4,B.r+v)},'Ler o Vento,0,b3,1;Respiro do Arqueiro,1,b7,2;Olho do Falcão,2,d2,4'],
['Passo Par','♊','Se for a 2ª, 4ª... carta: dano {v} em todos',v=>{if(B.n%2==1)dmgAll(v)},'Tique,0,a2,3;Taque,1,a4,6;Relógio de Aço,2,a6,11'],
['Monção','🌧️','Bloqueio {v} por inimigo vivo',v=>addBlk(v*F().length),'Garoa,0,a3,2;Enxurrada,1,a6,4;Raízes do Rio,2,a9,8'],
['Jardim de Pétalas','🌸','Dano {v} por carta na mão',(v,f)=>hurt(f,v*B.hand.length),'Botão,0,,2;Florada,1,a4,3;Primavera Cortante,2,d2,4'],
['Hemorragia','🩸','Dano {v} por corte aberto no alvo',(v,f)=>hurt(f,v*((f&&f.cut)||0)),'Nó de Espinho,0,a2,1;Ferida Funda,1,a4,2;Maré Vermelha,2,a6,4'],
['Meridiano Aberto','☯️','Vulnerável {v} e Fraqueza {v}',(v,f)=>{st(f,'v',v);st(f,'w',v)},'Ponto do Joelho,0,a2,1;Selar o Fluxo,1,a6,2;Colapso Interno,2,a9,3'],
['Alquimia da Serpente','🧪','Dano igual a {v}x o veneno do alvo',(v,f)=>hurt(f,v*((f&&f.p)||0)),'Lamber a Lâmina,1,p3,1;Fermentar,1,a4 p2,1;Explosão Tóxica,2,p4,2'],
['Subjugar','⛓️','Dano {v} por Fraqueza no alvo',(v,f)=>hurt(f,v*((f&&f.w)||0)),'Algema,0,w1,2;Curvar,1,a5 w1,3;Rendição,2,a8 w1,6'],
['Argila Viva','🏺','Com 10+ de bloqueio: cura {v}',v=>{if(B.blk>=10)heal(v)},'Barro Fresco,1,b10,2;Moringa,1,b12,3;Mãe do Rio,2,b18,6'],
['Orgulho','🪶','Com vida acima de 70%: dano {v}. Senão: cura metade',(v,f)=>B.hp>S.max*.7?hurt(f,v):heal(v>>1),'Canto da Manhã,0,,6;Pintura de Guerra,1,a6,8;Honra da Aldeia,2,a10,16'],
['Fúria do Tigre','🐅','Dano {v} por cada 10 de vida perdida',(v,f)=>hurt(f,v*((S.max-B.hp)/10|0)),'Arranhão,0,a3,2;Rugir Ferido,1,b6,3;Salto Desesperado,2,a9,6'],
['Pacto de Sangue','🕳️','Perde 3 de vida: +{v} Força',v=>{B.hp=Math.max(1,B.hp-3);B.str+=v},'Cerrar os Dentes,0,b3,1;Juramento,1,a8,2;Sem Retorno,2,a15,4'],
['Corrente','💧','Recupera a última carta jogada; bloqueio {v}',v=>{const i=B.disc.findIndex(x=>cardOf(x)===B.last);if(i>=0&&B.hand.length<9)B.hand.push(B.disc.splice(i,1)[0]);addBlk(v)},'Gota,1,,3;Rio que Volta,1,a6,3;Mar Sem Forma,2,a11,8'],
['Remix','🎧','Devolve o descarte ao baralho e compra {v}',v=>{B.draw=shuf([...B.draw,...B.disc]);B.disc=[];draw(v)},'Scratch,0,,1;Loop,1,a5,2;Set do DJ,2,a9 b6,3'],
['Mantra','📿','Cura {v} e ganha {v} de Chi',v=>{heal(v);B.r=Math.min(3,B.r+v)},'Murmúrio,1,b4,1;Sutra,1,a5,2;Nirvana,3,b14,4'],
['Polegar para Baixo','👎','Se o alvo tem {v} de vida ou menos: executa',(v,f)=>{if(f&&f.hp<=v){say('EXECUTADO!');hurt(f,999,true)}},'Julgamento,0,a3,8;Sentença,1,a8,14;Veredito da Arena,2,a14,26'],
['Roda de Fogo','🔥','Dano {v} em todos e +1 no Compasso',v=>{B.r=Math.min(4,B.r+1);dmgAll(v)},'Acender a Roda,1,b4,3;Brasa no Terreiro,1,a4,4;Fogueira Alta,2,a7,8']];
AFF.forEach((a,h)=>a[4].split(';').forEach((s,j)=>{const[n,c,base,v]=s.split(','),f={};base.split(' ').filter(Boolean).forEach(t=>f[t[0]]=+t.slice(1));f.z=+v;CARDS.push({k:320+h*3+j,h,n,c:+c,f,all:false,r:j,aff:true})}));
const affCards=h=>CARDS.filter(c=>c.aff&&c.h==h);
/* animação própria de cada afinidade: ícone exclusivo + trajetória */
function drawAff(g,e,t){const h=e.card.h,icon=AFF[h][1],m=h%10,n=3+(h/10|0),x=e.i<0?e.x0:e.x1,y=e.i<0?e.y0:e.y1;g.save();g.textAlign='center';g.textBaseline='middle';g.globalAlpha=t>.7?Math.max(0,1-(t-.7)/.3):1;
 for(let k=0;k<n;k++){const a=k/n*6.283,u=(t*1.4+k/n)%1;let dx=0,dy=0,s=9+h%4;
  switch(m){case 0:dx=Math.cos(a+t*7)*24;dy=Math.sin(a+t*7)*24;break;case 1:dx=(k-(n-1)/2)*13;dy=-45+t*55;break;case 2:dx=(k-(n-1)/2)*13;dy=28-t*60;break;
  case 3:dx=Math.cos(a)*t*40;dy=Math.sin(a)*t*40;break;case 4:dx=Math.cos(a)*(1-t)*42;dy=Math.sin(a)*(1-t)*42;break;case 5:dx=-40+t*80-k*6;dy=Math.sin(t*9+k)*12;break;
  case 6:dx=Math.sin(u*9+k)*16;dy=25-u*55;break;case 7:dx=(k%2?-1:1)*(34-t*34);dy=(k-(n-1)/2)*11;break;case 8:s=8+Math.sin(t*3.14)*18;dx=k?Math.cos(a)*22:0;dy=k?Math.sin(a)*14:-8;break;
  default:dx=Math.cos(t*10+k)*u*30;dy=Math.sin(t*10+k)*u*18-u*20}
  g.font=(s|0)+'px sans-serif';g.fillStyle=`hsl(${h*9},90%,70%)`;g.fillText(icon,x+dx,y+dy);g.fillRect((x+dx*.7)|0,(y+dy*.7)|0,2,2)}g.restore()}
/* ================= RELÍQUIAS: 60 gerais + 40 exclusivas ================= */
const EF={
 blk:[v=>`${v} de bloqueio`,v=>addBlk(v)],str:[v=>`+${v} Força`,v=>B.str+=v],dr:[v=>`compra ${v}`,v=>draw(v)],en:[v=>`+${v} energia`,v=>B.en+=v],hp:[v=>`cura ${v}`,v=>heal(v)],
 dmg:[v=>`${v} de dano em todos`,v=>dmgAll(v)],one:[v=>`${v} de dano em um inimigo`,v=>{const t=F();if(t.length)hurt(pick(t),v)}],psn:[v=>`${v} de Veneno em todos`,v=>allSt('p',v)],
 wk:[v=>`Fraqueza ${v} em todos`,v=>allSt('w',v)],vul:[v=>`Vulnerável ${v} em todos`,v=>allSt('v',v)],dis:[v=>`inimigos perdem ${v} de Força`,v=>allSt('str',-v)],gold:[v=>`+${v} de ouro`,v=>gold(v)],
 dod:[v=>`desvia ${v} golpe`,v=>B.dodge+=v],clr:[()=>`remove sua Fraqueza e Vulnerável`,()=>B.w=B.v=0]};
const TR={start:'No início do combate',turn:'No início de cada turno',third:'A cada 3 turnos',atk:'A cada 4 ataques',skl:'A cada 3 cartas sem ataque',hurt:'Ao perder vida',kill:'Ao derrotar um inimigo',end:'Se terminar o turno sem bloqueio',low:'Uma vez por combate, abaixo de 40% de vida',win:'Após vencer',pot:'Ao usar poção',zero:'Ao jogar carta de custo 0',big:'Ao jogar carta de custo 2+',full:'Se terminar o turno com energia'};
/* ícone|nome|gatilho|efeito|valor */
const GEN=`🥢|Hashi de Ferro|start|str|2;🧉|Cuia de Mate|start|dr|2;🪵|Toco de Treino|start|blk|16;🕸️|Teia Fina|start|wk|1;🪞|Espelho Trincado|start|vul|1;🐍|Pele de Cobra|start|psn|3;🧨|Rojão|start|dmg|7;🥁|Zabumba|start|en|2;🌫️|Frasco de Neblina|start|dod|1;🪓|Machadinha Cega|start|dis|1;
🍚|Bola de Arroz|turn|blk|3;🕯️|Vela de Sete Dias|turn|one|3;🐝|Enxame no Pote|turn|psn|1;🪙|Cofrinho|turn|gold|2;🌿|Erva-Cidreira|turn|hp|1;
🔔|Sineta|third|en|1;📿|Terço de Coco|third|str|1;🌪️|Catavento|third|dr|3;🛡️|Broquel|third|blk|14;💥|Bombinha|third|dmg|9;
🥊|Atadura Vermelha|atk|str|1;🗡️|Pedra de Amolar|atk|dmg|6;🧃|Caldo de Cana|atk|en|1;🐾|Pata de Gato|atk|dr|1;🦷|Colar de Presas|atk|vul|1;
📖|Caderno do Aluno|skl|dr|1;🫖|Bule Antigo|skl|hp|3;🧊|Gelo na Lona|skl|blk|8;🎐|Sino de Vento|skl|one|10;🧿|Olho Grego|skl|dis|1;
🩹|Curativo|hurt|blk|2;🌶️|Pimenta Braba|hurt|one|4;🦂|Ferrão Seco|hurt|psn|1;💢|Veia Saltada|hurt|gold|3;
🏺|Urna Pequena|kill|hp|6;⚡|Raio na Garrafa|kill|en|2;🎏|Flâmula|kill|str|2;🃏|Curinga|kill|dr|2;💰|Bolsa do Rival|kill|gold|18;
🐢|Amuleto Jabuti|end|blk|6;🌵|Palma Seca|end|dmg|4;🪤|Arapuca|end|wk|1;🧲|Ímã|end|one|9;
🚑|Maleta|low|hp|18;😤|Orgulho Ferido|low|str|4;🫥|Capa Puída|low|dod|2;🆘|Apito|low|blk|25;
🍖|Marmita|win|hp|5;🏅|Medalha de Bairro|win|gold|12;
🫙|Pote Vazio|pot|blk|10;🍵|Coador|pot|dr|2;⚗️|Alambique|pot|str|1;
🪡|Agulha Fina|zero|one|3;🍃|Folha de Arruda|zero|blk|2;🐘|Passo de Elefante|big|blk|5;🌋|Pedra Quente|big|dmg|3;🦴|Osso Duro|big|hp|2;
🔋|Pilha Velha|full|dr|1;🪫|Reserva|full|blk|9;🧘|Tapete|full|str|1`.replace(/\n/g,'').split(';').map(s=>s.split('|'));
function addRel(id,icon,name,desc,hooks,hero){RELICS[id]=[icon,name,desc,hooks,hero]}
GEN.forEach(([ic,nm,tr,ef,v],i)=>{v=+v;const run=()=>EF[ef][1](v),h={};
 const cnt=(k,n)=>{B.c[k]=(B.c[k]||0)+1;if(B.c[k]%n==0)run()};
 if(tr=='start'||tr=='turn'||tr=='hurt'||tr=='kill'||tr=='win'||tr=='pot')h[tr]=run;
 if(tr=='third')h.turn=()=>{if(B.turn%3==0)run()};
 if(tr=='atk')h.card=c=>{if(isA(c))cnt('g'+i,4)};if(tr=='skl')h.card=c=>{if(!isA(c))cnt('g'+i,3)};
 if(tr=='zero')h.card=c=>{if(c.c==0)run()};if(tr=='big')h.card=c=>{if(c.c>=2)run()};
 if(tr=='end')h.end=()=>{if(!B.blk)run()};if(tr=='full')h.end=()=>{if(B.en>0){if(ef=='dr')B.extra=(B.extra||0)+v;else run()}};
 if(tr=='low')h.hurt=()=>{if(B.hp<S.max*.4&&!B.c['g'+i]){B.c['g'+i]=1;run()}};
 addRel('g'+i,ic,nm,`${TR[tr]}: ${tr=='full'&&ef=='dr'?'+'+v+' carta no próximo turno':EF[ef][0](v)}.`,h)});
/* exclusivas: cada uma reforça a regra do seu dono */
const bump=n=>()=>{B.r+=n};
const EXC=[
['Cordas de Aço','Começa com Ginga 2.',{start:bump(2)}],['Protetor Bucal','Ataques seguidos: a cada 3, compra 1.',{card:c=>{if(isA(c)&&B.r&&B.r%3==0)draw(1)}}],['Mongkon Benzido','Manter o alvo: +2 de bloqueio por ataque.',{card:c=>{if(isA(c)&&B.r)addBlk(2)}}],['Kimono Pesado','Começa com 12 de bloqueio para alavancar.',{start:()=>addBlk(12)}],['Protetor de Orelha','Começa cada combate com 2 travas.',{start:bump(2)}],
['Faixa do Sensei','O 1º ataque do turno também dá 4 de bloqueio.',{card:c=>{if(isA(c)&&!B.atkN){addBlk(4)}if(isA(c))B.atkN=1},turn:()=>B.atkN=0}],['Meias de Treino','Começa com 1 passo de Giro.',{start:bump(1)}],['Ovo de Mantis','Golpes múltiplos deixam 1 de Veneno.',{card:(c,f)=>{if(c.f.x&&f)f.p+=1}}],['Junco do Lago','Sobrando energia no fim do turno: cura 3.',{end:()=>{if(B.en)heal(3)}}],['Rolha da Sorte','Toda 4ª carta: +2 Força.',{card:()=>{B.c.zc=(B.c.zc||0)+1;if(B.c.zc%4==0)B.str+=2}}],
['Cinto Trançado','Começa o turno com +4 de bloqueio.',{turn:()=>addBlk(4)}],['Luva Branca','Ao defender um golpe inteiro, compra 1 no próximo turno.',{hurt:(bl,tk)=>{if(!tk)B.extra=(B.extra||0)+1}}],['Pedra de Meditação','Começa com o Iai pronto.',{start:bump(1)}],['Capa Estrelada','Começa com 10 de torcida.',{start:bump(10)}],['Fita de Cetim','Cartas sem ataque dão 2 de bloqueio.',{card:c=>{if(!isA(c))addBlk(2)}}],
['Luneta Tática','Inimigos que vão atacar começam Fracos 2.',{start:()=>F().filter(willAtk).forEach(f=>f.w+=2)}],['Braceletes de Jade','Cartas de custo 0 compram 1 a cada 2.',{card:c=>{if(c.c==0){B.c.me=(B.c.me||0)+1;if(B.c.me%2==0)draw(1)}}}],['Leque de Seda','Ao perder vida, ganha 4 de bloqueio.',{hurt:(bl,tk)=>{if(tk)addBlk(4)}}],['Bomba de Fumaça','Desvia o primeiro golpe de cada combate.',{start:()=>B.dodge++}],['Obi Ancestral','Começa com Redirecionar 2.',{start:bump(2)}],
['Cinto de Urso','Começa com o 1º inimigo Vulnerável 3.',{start:()=>{F()[0].v+=3}}],['Toalha de Canto','Começa com o Fôlego ativo: +1 energia.',{start:()=>B.en++}],['Óleo de Oliva','Começa cada combate com +1 Força e 6 de bloqueio.',{start:()=>{B.str++;addBlk(6)}}],['Pena de Garça Azul','Começa com 2 de Mira.',{start:bump(2)}],['Elo Extra','A 2ª carta de cada turno dá 3 de bloqueio.',{card:()=>{if(B.n==1)addBlk(3)}}],
['Ponteira de Bronze','Cada ataque também causa 2 em todos.',{card:c=>{if(isA(c))dmgAll(2)}}],['Vareta de Marfim','Turnos pares: compra 1 e ganha 3 de bloqueio.',{turn:()=>{if(B.turn%2==0){draw(1);addBlk(3)}}}],['Cera de Couro','Inimigos começam com 2 cortes abertos.',{start:()=>F().forEach(f=>f.cut=2)}],['Mapa do Corpo','Começa com 1 ponto marcado.',{start:bump(1)}],['Frasco de Peçonha','Inimigos começam com 3 de Veneno.',{start:()=>allSt('p',3)}],
['Faixa Roxa','Todo 3º turno: Fraqueza 1 em todos.',{turn:()=>{if(B.turn%3==0)allSt('w',1)}}],['Cuia de Barro','Todo 2º turno: cura 3.',{turn:()=>{if(B.turn%2==0)heal(3)}}],['Colar de Sementes','+10 de bloqueio no 1º turno e +1 Força.',{start:()=>{addBlk(10);B.str++}}],['Óleo Morno','Abaixo de 60% de vida: 5 de bloqueio por turno.',{turn:()=>{if(B.hp<S.max*.6)addBlk(5)}}],['Bandagem de Guerra','Cura 2 ao atacar (até 3 por turno).',{card:c=>{if(isA(c)&&(B.c.ky||0)<3){heal(2);B.c.ky=(B.c.ky||0)+1}},turn:()=>B.c.ky=0}],
['Caderno de Filosofia','Interceptar dá também 3 de bloqueio.',{card:c=>{if(isA(c))addBlk(3)}}],['Fita Cassete','Começa o turno com 1 de Variedade.',{turn:()=>{B.seen.add(9);B.r=1}}],['Incensário','Começa com 2 de Chi.',{start:bump(2)}],['Coroa de Louros','Ao vencer, cura 10.',{win:()=>heal(10)}],['Cabaça de Contas','Começa com 2 batidas no Compasso.',{start:bump(2)}]];
EXC.forEach((x,h)=>addRel('x'+h,AFF[h][1],x[0],x[1],x[2],h));
/* ================= POÇÕES: 100 combinações sem repetir ================= */
/* 7 bênçãos para você e 8 pragas para os inimigos */
const PB=[['de Ferro','blk',15],['de Touro','str',2],['de Coruja','dr',3],['de Raio','en',2],['de Mel','hp',15],['de Sombra','dod',2],['Cristalina','clr',0]];
const PD=[['do Trovão','dmg',10],['da Víbora','psn',6],['da Preguiça','wk',3],['do Vidro','vul',3],['da Ferrugem','dis',2],['do Espinho','one',22],['da Gosma','psn',10],['do Atordoo','wk',5]];
const POTIONS=[];{const all=[...PB,...PD];const mk=(pref,parts,icon)=>POTIONS.push({n:pref+' '+parts.map(p=>p[0]).join(' e '),i:icon,e:parts});
 all.forEach(p=>mk('Poção',[p],PB.includes(p)?'🧪':'☠️'));
 /* pares diferentes: buff+debuff, buff+buff, debuff+debuff */
 const pairs=[];for(const a of PB)for(const b of PD)pairs.push([a,b,'⚗️']);for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)pairs.push([PB[i],PB[j],'🍶']);for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(PD[i][1]!=PD[j][1])pairs.push([PD[i],PD[j],'💀']);
 pairs.slice(0,85).forEach(([a,b,ic],k)=>mk(['Elixir','Tônico','Garrafada','Xarope','Essência'][k%5],[a,b],ic))}
const potText=p=>p.e.map(e=>EF[e[1]][0](e[2])).join(' e ')+'.';
const potPrice=p=>p.e.length>1?70:45;
/* ================= EVENTOS NOVOS ================= */
const gainRel=()=>addRelic(relicOpts()[0]),gainPot=()=>{if(S.potions.length<3)S.potions.push(rnd(POTIONS.length))},cure=n=>S.hp=Math.min(S.max,S.hp+n),lose_=n=>S.hp=Math.max(1,S.hp-n),grow=n=>{S.max+=n;S.hp+=n},
 upRandom=n=>shuf(S.deck.filter(x=>!x.u)).slice(0,n).forEach(x=>x.u=1),dropCard=()=>{if(S.deck.length>5)S.deck.splice(rnd(S.deck.length),1)},affGain=()=>S.deck.push({k:pick(affCards(S.h)).k,u:0}),pay=(c,fn)=>()=>{if(S.gold>=c){S.gold-=c;fn()}};
const NEW_EVENTS=[
['🧙','Alquimista Errante','Frascos tilintam no manto dele.',[['Pagar 30: poção',pay(30,gainPot)],['Provar de graça (−6 vida, poção)',()=>{lose_(6);gainPot()}]]],
['🐒','Macaco Ladrão','Ele pegou algo seu e oferece uma troca.',[['Trocar carta por relíquia',()=>{dropCard();gainRel()}],['Dar banana (−15 ouro, cura 12)',pay(15,()=>cure(12))]]],
['🌉','Ponte Estreita','Um velho lutador barra o caminho.',[['Lutar de leve (−12, 2 cartas aprimoradas)',()=>{lose_(12);upRandom(2)}],['Dar a volta',()=>{}]]],
['🎪','Circo Itinerante','O dono chama voluntários.',[['Subir no palco (+40 ouro, −7 vida)',()=>{gold(40);lose_(7)}],['Assistir (cura 8)',()=>cure(8)]]],
['🕯️','Altar Esquecido','Uma chama azul espera uma oferta.',[['Oferecer vida máx. (−6, relíquia)',()=>{S.max-=6;S.hp=Math.min(S.hp,S.max);gainRel()}],['Rezar (+4 vida máx.)',()=>grow(4)]]],
['🧵','Costureira da Arena','Ela remenda corpos e técnicas.',[['Costurar (−40 ouro, +10 vida máx.)',pay(40,()=>grow(10))],['Aprender um ponto (carta de afinidade)',affGain]]],
['📜','Mestre de Afinidades','Ele reconhece a sua energia.',[['Aceitar lição (carta de afinidade)',affGain],['Lição dura (−10 vida, 2 cartas)',()=>{lose_(10);affGain();affGain()}]]],
['🎣','Pescador Calado','A linha puxa algo pesado.',[['Puxar',()=>Math.random()<.5?gainRel():gainPot()],['Descansar ao lado (cura 10)',()=>cure(10)]]],
['🏚️','Academia Abandonada','O saco de pancada ainda balança.',[['Treinar (1 carta aprimorada)',()=>upRandom(1)],['Vasculhar (+25 ouro)',()=>gold(25)]]],
['🐉','Fonte do Dragão','A água brilha.',[['Banhar-se (cura total, −50 ouro)',pay(50,()=>S.hp=S.max)],['Encher um frasco',gainPot]]],
['⚔️','Rival Ferido','Ele pede ajuda.',[['Ajudar (−20 ouro, relíquia)',pay(20,gainRel)],['Levar a bolsa (+50 ouro, −8 vida)',()=>{gold(50);lose_(8)}]]],
['🌕','Noite de Lua Cheia','Você não consegue dormir.',[['Meditar (remove 1 carta ao acaso)',dropCard],['Treinar (−9 vida, 3 aprimoradas)',()=>{lose_(9);upRandom(3)}]]],
['🛶','Barqueiro','Atravessar tem preço.',[['Pagar 25 (poção e cura 6)',pay(25,()=>{gainPot();cure(6)})],['Nadar (−5 vida, +15 ouro)',()=>{lose_(5);gold(15)}]]],
['🎴','Cartomante','Três cartas viradas.',[['Virar uma',()=>pick([gainRel,affGain,gainPot,()=>lose_(10)])()],['Recusar',()=>{}]]],
['🍲','Festa da Vila','A panela é grande.',[['Comer muito (+6 vida máx.)',()=>grow(6)],['Levar para viagem (2 poções)',()=>{gainPot();gainPot()}]]],
['🗝️','Cofre Trancado','Está preso ao chão.',[['Forçar (−14 vida, +80 ouro)',()=>{lose_(14);gold(80)}],['Deixar',()=>{}]]]];
