/* ========= 160 cartas novas: nome,custo,efeitos,tipo de golpe ========= */
const KIND={s:'soco',c:'chute',j:'joelho',h:'cabeca',p:'pega',l:'lamina',b:'bastao',v:'vento',w:'chicote',t:'tiro'};
`Benção,1,a7 d1,c;Negativa,0,b4,-;Tesoura de Frente,2,a10 w2,p;Au Batido,1,a5 b5,c|Clinch de Boxe,1,a4 b6,s;Jab Duplo,1,a3 x2,s;Contragolpe de Canto,2,a9 b7,s;Ritmo do Saco,0,a2 d1,s|Cotovelo Cortante,1,a7 v1,s;Guarda Tailandesa,1,b8,-;Chute Alto,2,a13,c;Pressão no Clinch,1,a4 x2,j|Tai Otoshi,1,a7 w1,p;Kumi Kata,0,b4 d1,-;Seoi Nage,2,a11 b4,p;Postura Jigotai,1,b10,-|Guarda Aranha,1,b7 w1,-;Omoplata,2,a8 w2,p;Baiana,1,a7,p;Controle Lateral,0,a2 b3,p
Tsuki Duplo,1,a4 x2,s;Gedan Barai,1,b7 v1,-;Yoko Geri,2,a13,c;Zanshin Calmo,0,b3 d1,-|Dwit Chagui,1,a8,c;Saudação,0,d2,-;Nare Chagui,2,a6 x2,c;Guarda Lateral,1,b7,-|Agarre do Louva,1,a4 x2 w1,s;Broto de Bambu,0,b4,-;Investida Verde,2,a4 x4,s;Antenas Alertas,1,b6 d1,-|Pata no Lago,1,a5 b3,c;Leque de Asas,1,a4 *,v;Equilíbrio,0,b4,-;Bico Triplo,2,a5 x3,s|Gole Duplo,1,h3 b4,-;Barriga de Aço,1,b8,-;Cabeçada Torta,1,a9,h;Rodopio Bêbado,2,a6 *,s
Buchikamashi,2,a11 b3,h;Tachiai,0,a4,s;Mawashi,1,b9,-;Kotenage,2,a13,p|Ataque Composto,1,a3 x2,l;Retirada,0,b4,-;Fundo,2,a14,l;Guarda em Sexta,1,b8 d1,-|Gyaku Do,1,a8,l;Suburi,0,s1,-;Harai,1,a5 b5,l;Jodan,2,a15,l|Braçada de Ferro,1,a8,s;Rugido Falso,0,w1,-;Mergulho do Canto,2,a14 v1,s;Contagem de Três,1,b7 d1,-|Revers Baixo,1,a6 w1,c;Bengala Francesa,1,a8,b;Esquiva de Salão,0,b4,-;Balestra,2,a6 x2,c
Golpe na Garganta,1,a7 w1,s;Rolamento Tático,0,b3 d1,-;Joelhada Curta,1,a8,j;Posição de Alerta,1,b9,-|Biu Jee,0,a4,s;Lap Sau,1,a5 b4,s;Chum Kiu,1,b7 d1,-;Soco Vertical,1,a3 x3,s|Mãos de Seda,1,b7 d1,-;Separar a Crina,1,a7 b3,s;Serpente que Desce,2,b12 w2,-;Toque do Trovão,2,a15,s|Makibishi,1,p3 *,-;Corte Furtivo,0,a4,l;Kusarigama,2,a11 w1,w;Salto da Telha,1,a5 b5,c|Sankyo,1,a5 w2,p;Ukemi Longo,1,b9,-;Yokomen,1,a8,s;Kokyu Nage,2,a10 b8,p
Projeção de Quadril,1,a8,p;Guarda Baixa,0,b4,-;Leglock,2,a8 v2,p;Respiração da Estepe,1,b6 h2,-|Jab e Gancho,1,a5 x2,s;Esquiva Pendular,0,b3 d1,-;Chute Frontal,1,a7 v1,c;Pressão Final,2,a4 x5,s|Queda de Ombro,1,a8,p;Ponte Invertida,1,b9,-;Puxão de Braço,0,a3 w1,p;Arranque Olímpico,2,a14 b4,p|Flecha Sibilante,1,a6 w1,t;Posição de Seiza,1,b8 d1,-;Tiro Rasante,0,a4,t;Saraivada,2,a4 x3 *,t|Chicotada de Corrente,1,a4 x2,b;Cruzado de Aço,1,a8,b;Defesa Giratória,0,b4,-;Ciclone,2,a7 *,b
Rasteira de Cajado,1,a5 w2,b;Guarda Alta de Carvalho,1,b9,-;Golpe Descendente,2,a15,b;Ponta e Volta,1,a4 x2,b|Leque Fechado,1,a8,b;Brisa de Guarda,0,b4,-;Corte de Vento,1,a6 *,v;Tufão de Seda,2,a5 x3,v|Laço nas Pernas,1,a5 v2,w;Estalo no Ar,0,w1,-;Giro de Couro,2,a8 *,w;Puxar e Bater,1,a8 b3,w|Ponto do Cotovelo,0,a3 v1,s;Ponto da Nuca,1,a9,s;Bloqueio de Chi,1,b7 w1,-;Onze Agulhas,2,a2 x8,t|Garra da Cobra,1,a5 p2,l;Ondular,0,b4,-;Lâmina Úmida,1,a7 p1,l;Ninho de Cobras,2,p4 *,-
Chave de Punho,1,a5 w1,p;Quedar e Rolar,0,b3 d1,-;Leque de Cinto,1,a8,b;Chute Ceifador,2,a12 v1,c|Peito de Barro,1,b9,-;Cangapé,2,a14,c;Puxada do Rio,1,a6 b4,p;Pisada Firme,0,a3 b2,c|Pintura Nova,0,s1,-;Mão no Joelho,1,a7,p;Salto de Aldeia,2,a12,c;Girar o Corpo,1,b7 d1,-|Marma do Javali,1,a8 w1,s;Bastão Curto,1,a4 x2,b;Postura do Pavão,1,b8 d1,-;Salto do Leão,2,a15,c|Clinch de Cânhamo,1,a5 b5,p;Cotovelo Cego,1,a9,s;Queixo de Pedra,1,b8,-;Joelho de Ferro,2,a14,j
Soco de Fuga,0,a4,s;Esvaziar o Copo,1,b6 d2,-;Chute de Lado,1,a8,c;Interceptação,2,a9 w2,s|Uprock,1,a5 d1,c;Baby Freeze,1,b8,-;Air Flare,2,a5 x3,c;Suicide Drop,1,a9,h|Punho da Aurora,1,a8,s;Três Sopros,1,b7 h2,-;Palma de Montanha,2,a13 b5,s;Passo Zen,0,b4,-|Parma,1,b8 d1,-;Golpe de Gládio,1,a8,l;Investida de Escudo,2,a9 b9,s;Saudação à Arena,0,s1 b2,-|Grima Cruzada,1,a4 x2,l;Pulo do Guerreiro,1,a8,c;Roda no Chão,0,b4,-;Toque de Atabaque,2,a5 x2 *,l`.split(/[|\n]/).forEach((grp,h)=>grp.split(';').forEach((s,j)=>{const[n,c,e,k]=s.split(','),f={};e.split(' ').forEach(t=>{if(t!='*')f[t[0]]=+t.slice(1)});const card={k:440+h*4+j,h,n,c:+c,f,all:e.includes('*'),r:j<2?0:j<3?1:2,kind:KIND[k]};CARDS.push(card);HEROES[h].cards.push(card)}));
/* ========= assinatura visual de cada estilo ========= */
const P2=Math.PI*2,R_=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,Math.max(1,w|0),Math.max(1,h|0))},
 ring=(g,n,fn)=>{for(let k=0;k<n;k++)fn(k/n*P2,k)};
const STYLE=[
/*capoeira: poeira em roda*/(g,x,y,t,s)=>ring(g,18,(a,k)=>R_(g,x+Math.cos(a+t*9)*(10+t*24)*s,y+26+Math.sin(a+t*9)*7*s,3,2,k%2?'#e8c890':'#d9372b')),
/*boxe: sino do ringue*/(g,x,y,t,s)=>[0,1,2].forEach(i=>{const r=(t*40-i*8)*s;if(r>0)ring(g,24,a=>R_(g,x+Math.cos(a)*r,y-26+Math.sin(a)*r*.4,2,1,'#ffe45a'))}),
/*muay thai: chamas sagradas*/(g,x,y,t,s)=>ring(g,9,(a,k)=>{const u=(t*2+k/9)%1;R_(g,x-20+k*5,y+26-u*44*s,3*(1-u)+1,8*(1-u),k%2?'#ff5a1a':'#ffd23a')}),
/*judô: placas de tatame*/(g,x,y,t,s)=>ring(g,8,a=>R_(g,x+Math.cos(a)*t*34*s-5,y+28+Math.sin(a)*t*9-2,11,4,'#8ac070')),
/*jiu-jitsu: faixa que enrola*/(g,x,y,t,s)=>{for(let k=0;k<40;k++){const a=k*.5+t*10;R_(g,x+Math.cos(a)*14*s,y-20+k+Math.sin(a)*3,3,3,k>34?'#111':'#3a5ad8')}},
/*karatê: pinceladas*/(g,x,y,t,s)=>{for(let k=0;k<30*Math.min(1,t*2);k++){R_(g,x-22+k*1.5,y-24+Math.sin(k/9)*4,3,5-k/8,'#f4f4f4');R_(g,x-18+k*1.3,y-14,2,2,'#d82a2a')}},
/*taekwondo: yin e yang coreano*/(g,x,y,t,s)=>ring(g,20,(a,k)=>R_(g,x+Math.cos(a+t*8)*17*s,y+Math.sin(a+t*8)*17*s,4,4,k<10?'#2560d0':'#d0303a')),
/*louva: folhas em foice*/(g,x,y,t,s)=>ring(g,7,(a,k)=>{const u=(t*1.6+k/7)%1,px=x-24+u*48,py=y-20+Math.sin(u*3.14)*-10+k*6;R_(g,px,py,6,2,'#6adf7a');R_(g,px+4,py+2,3,2,'#2f8f55')}),
/*garça: penas caindo*/(g,x,y,t,s)=>ring(g,10,(a,k)=>{const px=x-30+k*7+Math.sin(t*7+k)*5,py=y-44+t*60+(k*13%20);R_(g,px,py,2,6,'#fff');R_(g,px+2,py+1,2,3,'#d8a0b8')}),
/*bêbado: bolhas tontas*/(g,x,y,t,s)=>ring(g,9,(a,k)=>{const px=x+Math.sin(t*6+k)*22*s,py=y+20-((t+k/9)%1)*55;R_(g,px,py,4,4,'#e0b860');R_(g,px+1,py+1,1,1,'#fff')}),
/*sumô: sal e tremor*/(g,x,y,t,s)=>ring(g,30,(a,k)=>R_(g,x-30+k*2,y-30+Math.sin(k*7)*9+t*t*70,2,2,'#fff')),
/*esgrima: estocadas de luz*/(g,x,y,t,s)=>[0,1,2].forEach(i=>{if(t>i*.18){R_(g,x-34+i*3,y-14+i*12,44*Math.min(1,(t-i*.18)*5),1,'#e8f4ff');R_(g,x+10+i*3,y-16+i*12,4,5,'#9fd0ff')}}),
/*kendô: lua de aço*/(g,x,y,t,s)=>{for(let k=0;k<34;k++){const a=-2.6+k/34*3.6*Math.min(1,t*2);R_(g,x+Math.cos(a)*28*s,y+Math.sin(a)*28*s,2,2,'#c8d8ff');R_(g,x+Math.cos(a)*23*s,y+Math.sin(a)*23*s,1,1,'#fff')}},
/*luta livre: flashes da plateia*/(g,x,y,t,s)=>ring(g,12,(a,k)=>{if(((t*12+k*5|0)%4)==0){const px=x-60+k*11,py=y-48+k*17%26;R_(g,px-3,py,7,1,'#fff');R_(g,px,py-3,1,7,'#ffd23a')}}),
/*savate: rosas*/(g,x,y,t,s)=>ring(g,8,(a,k)=>{const px=x+Math.cos(a)*t*32*s,py=y+Math.sin(a)*t*24+t*t*16;R_(g,px,py,4,4,'#c8203c');R_(g,px+1,py+1,2,2,'#ff8aa0')}),
/*krav: mira tática*/(g,x,y,t,s)=>{const r=30-t*18;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{R_(g,x+a*r-(a>0?7:0),y+b*r,8,2,'#8aff6a');R_(g,x+a*r,y+b*r-(b>0?7:0),2,8,'#8aff6a')})},
/*wing chun: rajada de punhos fantasma*/(g,x,y,t,s)=>ring(g,6,(a,k)=>{if((t*9|0)%6>=k){const px=x-12+k*3,py=y-18+(k*23%34);R_(g,px,py,7,6,'#f2c9a0');R_(g,px-8,py+2,7,2,'#ffffff88')}}),
/*tai chi: yin-yang*/(g,x,y,t,s)=>ring(g,36,(a,k)=>{const r=(8+t*18)*s;R_(g,x+Math.cos(a+t*5)*r,y+Math.sin(a+t*5)*r,3,3,k<18?'#f8f8f8':'#181818')}),
/*ninja: fumaça*/(g,x,y,t,s)=>ring(g,14,(a,k)=>{const r=(5+t*9)*(1-t*.5),px=x+Math.cos(a)*t*30,py=y+10+Math.sin(a)*t*18;R_(g,px-r/2,py-r/2,r,r,k%2?'#3a3a52':'#6a6a86')}),
/*aikidô: espiral*/(g,x,y,t,s)=>{for(let k=0;k<50*Math.min(1,t*1.8);k++){const a=k*.35+t*4,r=k*.6*s;R_(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.7,2,2,'#a8c8ff')}},
/*sambo: garra de urso*/(g,x,y,t,s)=>[0,1,2,3].forEach(i=>{for(let k=0;k<20*Math.min(1,t*2.5);k++)R_(g,x-18+i*10+k*.5,y-22+k*2*s,3,3,'#d86a2a')}),
/*kickboxing: relâmpago neon*/(g,x,y,t,s)=>[0,1].forEach(j=>{let px=x-26+j*40,py=y-46;for(let k=0;k<8;k++){const nx=px+((k+j+(t*14|0))%2?7:-6),ny=py+9;for(let i=0;i<5;i++)R_(g,px+(nx-px)*i/5,py+(ny-py)*i/5,2,3,j?'#35e0d0':'#ff4ab0');px=nx;py=ny}}),
/*greco: coroa de louros*/(g,x,y,t,s)=>ring(g,16,a=>R_(g,x+Math.cos(a)*18,y-30+Math.sin(a)*8-t*10,5,3,'#e8c84a')),
/*kyudô: pétalas de cerejeira*/(g,x,y,t,s)=>ring(g,14,(a,k)=>R_(g,x-40+((t*70+k*11)%80),y-28+k*4+Math.sin(t*8+k)*4,3,2,k%2?'#ffb0c8':'#fff0f4')),
/*nunchaku: elos girando*/(g,x,y,t,s)=>ring(g,6,a=>{const an=a+t*18;for(let k=2;k<6;k++)R_(g,x+Math.cos(an)*k*5*s,y+Math.sin(an)*k*3*s,3,3,k>3?'#f0d020':'#888')}),
/*bastão: anéis de madeira*/(g,x,y,t,s)=>[0,1,2].forEach(i=>ring(g,22,a=>R_(g,x-20+i*20+Math.cos(a+t*9)*4,y+Math.sin(a+t*9)*(14+i*5)*s,2,3,'#c8904a'))),
/*leque: asas de seda*/(g,x,y,t,s)=>[-1,1].forEach(d=>{for(let i=0;i<9;i++){const a=-1.6+i*.2*Math.min(1,t*2.4);for(let k=6;k<30*s;k+=3)R_(g,x+d*Math.cos(a)*k,y+Math.sin(a)*k,2,2,i%2?'#d8467a':'#f0d890')}}),
/*chicote: estalos em cadeia*/(g,x,y,t,s)=>ring(g,4,(a,k)=>{const u=t*3-k*.4;if(u>0&&u<1){const px=x-14+k*11,py=y-18+k*17%30;ring(g,8,b=>R_(g,px+Math.cos(b)*u*14,py+Math.sin(b)*u*14,3,1,'#ffb060'))}}),
/*pontos vitais: acupuntura*/(g,x,y,t,s)=>ring(g,7,(a,k)=>{if(t*10>k){const px=x-10+(k*7%20),py=y-22+k*7;R_(g,px,py-8,1,8,'#e8e8ff');R_(g,px-1,py,3,3,'#e8c060');if(k)R_(g,px-3,py+1,7,1,'#e8c06088')}}),
/*silat: serpente*/(g,x,y,t,s)=>{for(let k=0;k<26;k++){const u=t*1.5-k*.03;if(u>0)R_(g,x-44+u*70,y+Math.sin(u*14)*14*s,5-k/7,5-k/7,k?'#38b060':'#ff3040')}},
/*hapkidô: hexágono*/(g,x,y,t,s)=>[14,24].forEach((r,i)=>ring(g,6,(a,k)=>{const a2=a+t*(i?-4:4),b2=a2+P2/6;for(let j=0;j<8;j++)R_(g,x+(Math.cos(a2)+(Math.cos(b2)-Math.cos(a2))*j/8)*r*s,y+(Math.sin(a2)+(Math.sin(b2)-Math.sin(a2))*j/8)*r*s,2,2,'#d0303a')})),
/*marajoara: grafismo de barro*/(g,x,y,t,s)=>{for(let k=-4;k<=4;k++){const h=Math.min(1,t*3)*(4-Math.abs(k))*5+5;R_(g,x+k*7,y+30-h,5,h,'#a8582a');R_(g,x+k*7,y+28-h,5,2,'#f0d8a8')}},
/*huka-huka: urucum e jenipapo*/(g,x,y,t,s)=>ring(g,10,(a,k)=>{R_(g,x+Math.cos(a)*(12+t*22),y+Math.sin(a)*(12+t*22),k%2?6:3,k%2?2:7,k%2?'#e0401a':'#101828')}),
/*kalari: chamas de lamparina*/(g,x,y,t,s)=>ring(g,8,a=>{const px=x+Math.cos(a+t*3)*30*s,py=y+Math.sin(a+t*3)*20*s;R_(g,px-2,py,5,2,'#a07030');R_(g,px-1,py-5-(t*30%3),3,5,'#ffb02a')}),
/*lethwei: cordas e impacto*/(g,x,y,t,s)=>[-8,4,16].forEach(o=>{for(let k=-30;k<30;k+=2)R_(g,x+k,y+o+Math.sin(k/9)*Math.sin(t*25)*5*(1-t),2,2,'#d8c090')}),
/*jeet kune do: água*/(g,x,y,t,s)=>[0,1,2].forEach(i=>{for(let k=-30;k<30;k+=2)R_(g,x+k,y+16-i*14+Math.sin(k/6+t*16+i)*4*s,2,2,i%2?'#bff0ff':'#3aa8e0')}),
/*breaking: equalizador*/(g,x,y,t,s)=>ring(g,11,(a,k)=>{const h=6+Math.abs(Math.sin(t*14+k*1.7))*26*s;R_(g,x-28+k*5,y+32-h,4,h,`hsl(${k*33},95%,60%)`)}),
/*sopro: mandala de luz*/(g,x,y,t,s)=>ring(g,12,a=>[14,22,30].forEach((r,i)=>R_(g,x+Math.cos(a+(i%2?-t:t)*3)*r*s*Math.min(1,t*2),y+Math.sin(a+(i%2?-t:t)*3)*r*s*Math.min(1,t*2),3-i%2,3-i%2,i%2?'#fff':'#ffc83a'))),
/*gladiador: areia da arena*/(g,x,y,t,s)=>ring(g,26,(a,k)=>R_(g,x+(k-13)*3*(.4+t),y+30-Math.sin(Math.min(1,t*1.4)*3.14)*(k*7%30),2,2,k%3?'#d8b060':'#a03020')),
/*maculelê: faíscas de grima*/(g,x,y,t,s)=>[-1,1].forEach(d=>{for(let k=0;k<24;k++)R_(g,x+d*(-14+k*1.2),y-16+k*1.3,3,3,'#e0b848');ring(g,7,a=>R_(g,x+Math.cos(a)*t*30,y+Math.sin(a)*t*30,2,2,d>0?'#2aff8a':'#fff'))})];
function drawCombo(g,e,t){const c=e.card,v=e.vr||0,self=e.i<0,x=self?e.x0:e.x1,y=self?e.y0:e.y1,far=['tiro','chicote'].includes(kind(c));
 if(v==1&&!self&&!far){g.save();g.translate(2*e.x1,0);g.scale(-1,1);drawFx(g,e,t);g.restore()}else drawFx(g,e,t);
 if(v==2&&t>.18)drawFx(g,{...e,y1:e.y1-9,y0:e.y0-9},Math.min(1,(t-.18)*1.2));
 g.globalAlpha=t>.65?Math.max(0,1-(t-.65)/.35):.92;g.save();g.translate(x,y);g.scale(1.5,1.5);g.translate(-x,-y);STYLE[c.h]?.(g,x,y,t,v==2?1.3:v==1?1.1:1);g.restore();g.globalAlpha=1;if(c.aff)drawAff(g,e,t);if(c.fx)c.fx(g,e,t)}
/* cada uso da mesma carta alterna entre 3 versões */
const USES={};const variant=c=>(USES[c.k]=((USES[c.k]??-1)+1)%3);
const poseFor=(c,v,h)=>{const k=kind(c);return(k=='chute'?[4,6,8]:k=='joelho'?[4,6,4]:k=='pega'?[3,8,7]:k=='tiro'||k=='chicote'?[3,3,7]:[3,7,4])[(v+h)%3]};
/* ========= chefes: 12, sorteados a cada run ========= */
const TRAITS={regen:['Regenera','recupera vida todo turno'],thorn:['Espinhos','cada golpe seu te custa 1 de vida'],shell:['Carapaça','ganha bloqueio todo turno'],rage:['Fúria','ganha Força todo turno'],drain:['Sugador','a cada 3 turnos rouba 1 de energia'],crush:['Esmagador','destrói metade do seu bloqueio'],vamp:['Vampiro','cura com o dano que causa'],hex:['Mau Olhado','a cada 2 turnos te enfraquece'],cap:['Pele de Aço','nenhum golpe tira mais de 30'],mark:['Caçador','te deixa Vulnerável a cada 3 turnos'],swift:['Frenesi','abaixo da metade, ataca uma vez a mais'],ward:['Purificação','limpa venenos e fraquezas a cada 3 turnos']};
/* nome|roupa|detalhe|cabelo|arma|traço|ataques */
const BOSSES=`Mestre Tronco|#5a3a24|#e0b060|6|p|shell|a10;b12 s2;a5x3;a14
Rainha da Gaiola|#2a1850|#40e0ff|3|l|hex|a13;w2 b14;a7x3;s3
O Invicto|#1a0a0c|#ff3a2a|5|g|rage|a15;b16;a7x3;v2 a12;a20
Dona Ventania|#18707a|#f0f0ff|4|f|swift|a6x2;b10;a8x2;a13
O Açougueiro|#6a1a1a|#d8d0c0|1|k|vamp|a12;a6x2;b12 s2;a18
Monge de Chumbo|#3a3a46|#c8a848|6|w|cap|a11;b18;a16;s2 b10
A Viúva de Giz|#e0dce8|#6a2a8a|3|d|drain|a9;w2 a8;a5x3;b14 s2
Ferreiro Surdo|#5a3010|#ff9a2a|7|p|crush|a14;b14;a20;s2
Gêmeo Sem Par|#0f3a2a|#8aff9a|0|s|regen|a9x2;b12;a15;a6x3
O Arqueiro Cego|#2a2a18|#e8e0a0|2|b|mark|a14;b10;a5x4;a17
Palhaço do Porão|#b02a80|#40ff90|5|n|thorn|a8x2;s2 b10;a16;w2 a9
A Penitente|#1c2c5a|#ffd0e0|4|c|ward|a12;b15 s1;a7x3;a19`.split('\n').map(l=>{const[n,gi,trim,cut,wp,trait,p]=l.split('|');return{n,gi,trim,cut:+cut,wp,trait,pat:p.split(';')}});
const rollBosses=()=>shuf(BOSSES.map((b,i)=>i)).slice(0,3);
/* ========= trilha sonora original, gerada na hora ========= */
const SONGS={menu:{bpm:84,root:57,sc:[0,3,5,7,10],bass:'0...0...3...4...',lead:'4..2..3.1..0....',drum:'k.......h.......'},
 a0:{bpm:108,root:55,sc:[0,2,3,7,8],bass:'0.0...0.3.3...4.',lead:'0.2.3...4.3.2...5.4.3...2.1.0...',drum:'k..hk.h.k..hs.h.'},
 a1:{bpm:122,root:52,sc:[0,3,5,6,7,10],bass:'00.0..3.00.0..5.',lead:'5...4.3.2...0.2.3.5.6...5.3.2...',drum:'k.hhs.h.k.khs.hh'},
 a2:{bpm:132,root:50,sc:[0,1,4,5,7,8],bass:'0.00.0.11.11.3.3',lead:'0..1..2.3..2..1.4..3..2.1...0...',drum:'k.h.s.kkk.h.s.hs'},
 boss:{bpm:148,root:48,sc:[0,1,3,6,7,10],bass:'000.000.111.333.',lead:'6.5.3...2.3.5.3.6.7.8...7.5.3.1.',drum:'k.hsk.hsk.kskssh'}};
let mStep=0,mNext=0,mName='',noise;
const freq=m=>440*Math.pow(2,(m-69)/12);
function tone(t,m,d,type,v){const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=freq(m);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(gn).connect(AC.destination);o.start(t);o.stop(t+d)}
function drum(t,k){if(k=='k'){const o=AC.createOscillator(),gn=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);gn.gain.setValueAtTime(.16,t);gn.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(gn).connect(AC.destination);o.start(t);o.stop(t+.15);return}
 if(!noise){noise=AC.createBuffer(1,AC.sampleRate*.2,AC.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const s=AC.createBufferSource(),gn=AC.createGain(),f=AC.createBiquadFilter();s.buffer=noise;f.type='highpass';f.frequency.value=k=='s'?1500:7000;gn.gain.setValueAtTime(k=='s'?.08:.035,t);gn.gain.exponentialRampToValueAtTime(.001,t+(k=='s'?.14:.04));s.connect(f).connect(gn).connect(AC.destination);s.start(t);s.stop(t+.18)}
function music(){if(!AC||mute||AC.state!='running'||document.hidden)return;const name=screen=='combat'&&B?(B.type=='boss'?'boss':'a'+(S?S.act:0)):S&&screen!='menu'?'a'+S.act:'menu',s=SONGS[name]||SONGS.menu;
 if(name!=mName){mName=name;mStep=0;mNext=AC.currentTime+.05}if(mNext<AC.currentTime)mNext=AC.currentTime+.05;const step=60/s.bpm/4,quiet=screen=='combat'?1:.8;
 while(mNext<AC.currentTime+.25){const note=(ch,oct)=>s.root+oct*12+s.sc[+ch%s.sc.length]+12*(+ch/s.sc.length|0),b=s.bass[mStep%s.bass.length],l=s.lead[mStep%s.lead.length],d=s.drum[mStep%s.drum.length];
  if(b!='.')tone(mNext,note(b,-1),step*1.8,'triangle',.11*quiet);if(l!='.')tone(mNext,note(l,(mStep/64|0)%2?1:0),step*2.6,'square',.028*quiet);if(d!='.')drum(mNext,d);
  if(mStep%32==16)tone(mNext,note('2',0),step*12,'sine',.035);mNext+=step;mStep++}}
setInterval(music,90);
addEventListener('pointerdown',()=>{try{AC=AC||new AudioContext();AC.resume()}catch(e){}});
