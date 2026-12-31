/* ========= lutador do xadrez: cada carta é uma peça e cada peça é um modo ========= */
const PECAS={p:['Peão','♟','#e8e0d0'],n:['Cavalo','♞','#7fe0a0'],b:['Bispo','♝','#c9a0ff'],r:['Torre','♜','#ffa060'],q:['Rainha','♛','#ff6aa8'],k:['Rei','♚','#ffd84a']};
const PIX={p:'.........,.........,...###...,..#####..,..#####..,...###...,...###...,..#####..,..#####..,.#######.,#########',
 n:'.........,...#.#...,...####..,..######.,.##.####.,#######..,###.####.,...#####.,..#####..,.#######.,#########',
 b:'....#....,...###...,..##.##..,..#..##..,..##.##..,..#####..,...###...,...###...,..#####..,.#######.,#########',
 r:'.........,##.###.##,##.###.##,#########,.#######.,..#####..,..#####..,..#####..,.#######.,#########,#########',
 q:'....#....,#...#...#,#..###..#,##.###.##,#########,.#######.,..#####..,..#####..,.#######.,#########,#########',
 k:'....#....,..#####..,....#....,.##.#.##.,####.####,#########,.#######.,..#####..,.#######.,#########,#########'};
for(const k in PIX)PIX[k]=PIX[k].split(',');
function drawPeca(g,p,x,y,s,cor){const m=PIX[p],pinta=(dx,dy,c)=>{g.fillStyle=c;m.forEach((l,j)=>{for(let i=0;i<9;i++)if(l[i]=='#')g.fillRect((x+i*s+dx)|0,(y+j*s+dy)|0,s,s)})};
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])pinta(dx,dy,'#14101c');pinta(0,0,cor||PECAS[p][2])}
/* cada peça ataca no seu próprio desenho de movimento */
const casa=(g,x,y,c)=>{g.fillStyle=c;g.fillRect((x-6)|0,(y-1)|0,12,3)};
const JOGADA={
 p:(g,a,b,y,u)=>{for(let i=0;i<3;i++){const v=Math.min(1,Math.max(0,u*1.4-i*.18));casa(g,a+(b-a)*v,y+4,'#e8e0d088');drawPeca(g,'p',a+(b-a)*v-9,y-20-Math.abs(Math.sin(v*9))*5,2)}},
 n:(g,a,b,y,u)=>{const c=PECAS.n[2],X=u<.6?a+(b-a)*(u/.6):b,Y=u<.6?y-62:y-62+62*((u-.6)/.4);casa(g,a,y-42,c);for(let i=a;i<X;i+=10)casa(g,i,y-44,c+'88');if(u>.6)for(let j=y-44;j<Y;j+=8)casa(g,b,j,c+'88');drawPeca(g,'n',X-14,Y-10,3)},
 b:(g,a,b,y,u)=>{const c=PECAS.b[2];for(const d of[-1,1]){const X=a+(b-a)*u,Y=y-20+d*(1-u)*52;for(let i=0;i<6;i++)casa(g,X-i*9,Y+d*i*6,c+['cc','aa','88','66','44','22'][i]);drawPeca(g,'b',X-9,Y-14,2)}},
 r:(g,a,b,y,u)=>{const c=PECAS.r[2],X=a+(b-a)*Math.min(1,u*1.2);for(let i=a;i<X;i+=8){g.fillStyle=c+'66';g.fillRect(i|0,y-18,6,16)}drawPeca(g,'r',X-18,y-36,4)},
 q:(g,a,b,y,u)=>{const r=(1-u)*56;for(let i=0;i<8;i++){const t=i*.785+u*3;drawPeca(g,'q',b+Math.cos(t)*r-4,y-22+Math.sin(t)*r*.7-5,1)}if(u>.45)drawPeca(g,'q',b-18,y-42,4)},
 k:(g,a,b,y,u)=>{const c=PECAS.k[2],Y=y-90+68*Math.min(1,u*1.5);drawPeca(g,'k',b-22,Y-22,5);if(u>.66){const r=(u-.66)*120;for(let i=-1;i<=1;i+=2){casa(g,b+i*r,y+4,c);casa(g,b+i*r*.6,y-2,c)}g.fillStyle=c+'55';g.fillRect(b-3,y-80,6,80)}}};
const jogada=p=>(g,e,t)=>{if(t>.85)return;const eu=e.i<0,x=eu?e.x0:e.x1,y=eu?e.y0:e.y1;if(eu){drawPeca(g,p,x-14,y-66-t*14,3);return}JOGADA[p](g,e.x0+10,x,y,Math.min(1,t*1.5))};
{const d={p:['Xeque Xavier','Xadrez de Combate',1,'#e8e4dc',2,'#16141c','#f0c84a','-','Relógio de Xadrez','xadrez']};
 const id=HEROES.length,[n,style,skin,hair,cut,gi,trim,wp,rel,mk]=d.p,h={id,n,style,skin,hair,cut,gi,trim,wp,rel,mk,hp:72,cards:[]};HEROES.push(h);
 M[mk]=['Modos de Peça','Cada carta de peça troca o seu modo. ♟ Peão: a cada 3 cartas de peão, o próximo ataque dobra. ♞ Cavalo: ataques destroem o bloqueio. ♝ Bispo: ataques aplicam Fraqueza. ♜ Torre: cartas de torre dão +3 de bloqueio. ♛ Rainha: ataques +3. ♚ Rei: cartas de rei dão +2 de bloqueio e ataques +50% em inimigo com até 35% de vida.',
  {pre(c){B.usando=!!(B.coroa&&c.f.a!==undefined);if(c.peca)B.peca=c.peca},
   dmg(x,c,f){if(B.peca=='q')x+=3;if(B.peca=='n'&&f)f.blk=0;if(B.peca=='k'&&f&&f.hp<=f.max*.35)x*=1.5;if(B.usando)x*=2;return x},
   onhit(f){if(B.peca=='b'&&!f.w)f.w=1},
   after(c){if(B.usando){B.coroa=false;B.usando=false}if(c.peca=='r')B.blk+=3;if(c.peca=='k')B.blk+=2;if(c.peca=='p'){B.prom=(B.prom||0)+1;if(B.prom>=3){B.prom=0;B.coroa=true;say('PROMOÇÃO! ♛')}}}}];
 STYLE.push((g,x,y,t,s)=>{for(let i=0;i<8;i++)for(let j=0;j<3;j++)if((i+j)%2==0){g.fillStyle=t<.5?'#f0e8d8':'#3a3448';g.fillRect((x-32+i*8)|0,(y+j*3-2)|0,8,3)}});
 const nova=(n,c,base,r,p,aff)=>{const f={};base.split(' ').forEach(t=>{if(t!='*')f[t[0]]=+t.slice(1)});
  const card={k:CARDS.length,h:id,n:PECAS[p][1]+'\uFE0E '+n,c,f,all:base.includes('*'),r,peca:p,fx:jogada(p)};
  if(f.a!==undefined)card.kind={p:'soco',n:'chute',b:'vento',r:'soco',q:'soco',k:'soco'}[p];CARDS.push(card);return card};
 /* nome,custo,efeitos,raridade,peça */
 `Avanço do Peão,1,a6,0,p;Muralha de Peões,1,b5,0,p;Garfo,1,a5 v1,0,n;Fianqueto,0,b3 d1,0,b;Xeque-Mate,3,a4 x7,2,q;Torre Desce,2,a13,0,r;Cravada,1,a6 w2,1,b;Salto em L,2,a12 v1,1,n;Golpe da Dama,1,a9,0,q;Lance de Espera,0,d2,0,k;Coluna Aberta,1,a8,0,r;Roque,1,b9,0,r;Peão Isolado,0,a4,0,p;Cavalo de Troia,1,a8,0,n;Peões Dobrados,1,a4 x2,0,p;Refúgio do Rei,1,b8,0,k;Diagonal Longa,0,b3 d1,0,b;Torres Ligadas,1,a5 b5,0,r;Cavalgada,1,a6 d1,0,n;Raio do Bispo,1,a7 w1,0,b;Espeto,1,a7 v1,1,b;En Passant,1,b4 e1,1,p;Dama Ataca,2,a14,1,q;Rei Protegido,2,b14,1,k;Cavalaria,2,a4 x4,1,n;Varredura da Dama,2,a8 *,2,q;Marcha do Rei,3,a26,2,k`
  .split(';').forEach(s=>{const[n,c,base,r,p]=s.split(',');h.cards.push(nova(n,+c,base,+r,p))});
 const lista='Gambito do Peão,0,a2,3,p;Defesa Siciliana,0,b2,3,r;Abertura Italiana,1,a5,5,b;Cavalo na Borda,1,a6,5,n;Ataque Índio,1,b7,6,k;Gambito da Dama,2,a8,9,q;Final de Torres,2,a9 b5,9,r;Mate Pastor,3,a15 b8,14,q';
 AFF[id]=['Gambito','♟','Perde 1 de vida, ganha {v} de bloqueio e causa {v}',(v,f)=>{B.hp=Math.max(1,B.hp-1);addBlk(v);hurt(f,v)},lista];
 lista.split(';').forEach((s,j)=>{const[n,c,base,z,p]=s.split(','),card=nova(n,+c,base,[0,1,2,0,1,1,1,2][j],p);card.f.z=+z;card.aff=true});
 addRel('x'+id,'⏱','Relógio de Xadrez','Começa o combate com a promoção em 2 de 3.',{start:()=>{B.prom=2}},id)}
