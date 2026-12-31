const SK=['#f2c9a0','#c98a5e','#8a5436'];
const shade=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(h.slice(i,i+2),16)*k|0)).toString(16).padStart(2,'0')).join('');
const cache={};
/* lutador em pixel art 48x48; pose: 0,1 parado · 2 preparo · 3 soco · 4 chute · 5 dor */
function sprite(o,pose){const key=[o.id,o.gi,pose,o.sk|0].join();if(cache[key])return cache[key];
 const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d'),sk=SK[o.skin],gi=o.gi,tr=o.trim;
 const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x|0,y|0,w,h)};
 const L=(x1,y1,x2,y2,w,col)=>{const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1))||1;for(let i=0;i<=n;i++)R(Math.round(x1+(x2-x1)*i/n)-(w>>1),Math.round(y1+(y2-y1)*i/n)-(w>>1),w,w,col)};
 const bob=pose==1?1:pose==8||pose==12?6:pose==18?5:0,lean=pose==3||pose==4||pose==14||pose==15||pose==19?3:pose==18?4:pose==2?-2:pose==5||pose==6?-4:pose==7?1:pose==8?4:0,hx=22+lean,hy=12+bob,wide=o.mk=='peso'?3:0;
 if(o.sk)roupaAtras(o,R,L,hx,hy);
 /* perna de trás */L(20,32+bob,15,39,5,shade(gi,.55));L(15,39,13,45,4,shade(gi,.55));R(10,44,7,3,shade(tr,.6));
 /* braço de trás */const back=pose==16?[37,23]:pose==17?[5,16]:pose==19?[43,24]:pose==9?[41,28]:pose==13?[20,4]:pose==12?[30,34]:pose==10?[10,20]:pose==3?[13,27]:pose==5?[10,18]:[31,23+bob];L(19+lean,22+bob,back[0],back[1],4,shade(sk,.65));R(back[0]-2,back[1]-2,5,5,o.wp=='g'?shade(tr,.6):shade(sk,.65));
 /* tronco */for(let y=19;y<33;y++){const t=(y-19)/14,x=16+lean*(1-t)-wide;R(x,y+bob,13+wide*2-(t>.6?1:0),1,gi);R(x,y+bob,3,1,shade(gi,.7));R(x+10+wide*2,y+bob,2,1,shade(gi,1.25))}
 L(hx-1,20+bob,hx+2,27+bob,2,sk);R(16-wide,30+bob,13+wide*2,3,tr);R(17,32+bob,2,6,tr);
 /* perna da frente */if(pose==10){L(24,32,34,32,5,gi);L(34,32,46,30,4,gi);R(43,27,4,6,tr);L(20,34,34,37,4,shade(gi,.6))}else if(pose==11){L(25,32,35,29,5,gi);L(35,29,30,40,4,shade(gi,.85));R(28,39,7,3,tr)}else if(pose==12){L(24,37,34,34,5,gi);L(34,34,26,43,4,gi);R(25,42,7,3,tr)}else if(pose==4){L(25,32,35,29,5,gi);L(35,29,44,24,4,gi);R(43,21,4,6,tr)}else if(pose==6){L(24,31,31,20,5,gi);L(31,20,40,8,4,gi);R(39,4,6,5,tr)}else if(pose==8){L(25,38,34,43,5,gi);L(34,43,45,45,4,gi);R(43,42,5,5,tr)}else{L(25,32+bob,31,38,5,gi);L(31,38,32,45,4,shade(gi,.85));R(30,44,8,3,tr)}
 /* cabeça */R(hx-5,hy-6,11,12,sk);R(hx-5,hy-6,3,12,shade(sk,.78));R(hx+2,hy-1,2,2,'#16101a');R(hx+2,hy-3,4,1,shade(o.hair,.8));R(hx+5,hy+1,2,2,sk);R(hx+1,hy+3,4,1,shade(sk,.5));
 const H=o.hair,h2=shade(H,1.4),cut=o.cut;
 if(cut!=6){R(hx-6,hy-8,13,4,H);R(hx-6,hy-5,3,7,H);R(hx-3,hy-8,6,1,h2)}
 if(cut==0){R(hx-10,hy-7,5,4,H);R(hx-12,hy-4,4,7,H)}if(cut==1){R(hx-4,hy-10,9,2,H)}if(cut==2){R(hx-2,hy-12,7,5,H);R(hx-1,hy-8,6,1,tr)}
 if(cut==3){R(hx-9,hy-6,5,18,H);R(hx-10,hy+6,4,10,H)}if(cut==4){R(hx-8,hy-6,4,6,H);L(hx-8,hy-2,hx-13,hy+10,3,H);R(hx-7,hy-6,3,3,tr)}
 if(cut==5){for(let i=0;i<5;i++)R(hx-7+i*3,hy-11+(i%2)*2,3,5,H)}if(cut==6){R(hx-4,hy-7,9,1,shade(sk,1.15));R(hx-5,hy+5,9,3,H);R(hx-2,hy+8,5,3,H);R(hx+1,hy-4,5,1,H)}
 if(cut==7){R(hx-6,hy-8,13,7,H);R(hx+1,hy-2,5,3,tr);R(hx+3,hy-1,2,2,'#16101a');R(hx-10,hy-6,4,3,tr)}
 R(hx-6,hy-5,13,2,tr);R(hx-10,hy-4+bob,4,2,tr);
 /* braço da frente */const f=pose==14?[30,21]:pose==15?[42,17]:pose==16?[38,23]:pose==17?[43,11]:pose==18?[44,30]:pose==19?[22,26]:pose==9?[43,21]:pose==13?[28,4]:pose==10?[38,18]:pose==11?[37,19]:pose==12?[33,36]:pose==2?[14,22]:pose==3?[43,21]:pose==4?[20,17]:pose==5?[34,30]:pose==6?[14,24]:pose==7?[36,5]:pose==8?[20,40]:[35,24+bob];
 const el=pose==14?[42,22]:pose==15?[33,14]:pose==18?[34,31]:pose==19?[18,28]:pose==13?[30,13]:pose==7?[34,19]:pose==3||pose==9?[34,22]:pose==2?[20,28]:[28,29+bob];L(25+lean,21+bob,el[0],el[1],5,gi);L(el[0],el[1],f[0],f[1],4,sk);
 const fc=o.wp=='g'?tr:o.wp=='w'?'#efe6d0':sk;R(f[0]-3,f[1]-3,o.wp=='g'?8:5,o.wp=='g'?7:5,fc);R(f[0]-3,f[1]+1,o.wp=='g'?8:5,1,shade(fc,.7));
 const[x,y]=f,W=o.wp;
 if(W=='s'||W=='k'||W=='d'){const l=W=='s'?17:9,up=pose==3?0:-l;L(x+1,y-1,x+(pose==3?l:5),y+(pose==3?-1:up),2,'#dfe8f4');R(x-1,y-3,5,2,'#e0b040')}
 if(W=='p'){L(x-12,y+10,x+9,y-12,2,'#a8743a');R(x+8,y-14,3,3,tr)}
 if(W=='f'){for(let i=0;i<6;i++)L(x,y,x+9-i,y-3-i*2,2,i%2?tr:gi)}
 if(W=='n'){L(x,y,x+4,y-8,3,'#7a4a24');L(x+4,y-8,x+9,y-5,1,'#ccc');L(x+9,y-5,x+11,y+4,3,'#7a4a24')}
 if(W=='b'){L(x,y-14,x+5,y-6,2,'#8a5a2a');L(x+5,y-6,x+5,y+6,2,'#8a5a2a');L(x+5,y+6,x,y+14,2,'#8a5a2a');L(x,y-14,x,y+14,1,'#eee')}
 if(W=='l'){let px=x,py=y;for(let i=1;i<16;i++){const nx=x+(pose==3?i:i*.6),ny=y+Math.sin(i*.6)*(pose==3?2:5)+(pose==3?0:i*.9);L(px,py,nx|0,ny|0,1,'#9a5a2a');px=nx|0;py=ny|0}}
 if('cmruo'.includes(W))objeto(W,x,y,R,L,tr,pose);
 if(o.sk)roupaFrente(o,R,L,hx,hy);
 /* contorno */const s=g.getImageData(0,0,48,48),d=new Uint8ClampedArray(s.data),a=(X,Y)=>X>=0&&Y>=0&&X<48&&Y<48&&s.data[(Y*48+X)*4+3]>0;
 for(let Y=0;Y<48;Y++)for(let X=0;X<48;X++)if(!a(X,Y)&&(a(X-1,Y)||a(X+1,Y)||a(X,Y-1)||a(X,Y+1))){const i=(Y*48+X)*4;d[i]=18;d[i+1]=10;d[i+2]=24;d[i+3]=255}
 g.putImageData(new ImageData(d,48,48),0,0);return cache[key]=c}
/* ---------- animações: o tipo vem do golpe e do estilo, nunca do acaso ---------- */
const names=s=>new Set(s.split('|'));
const CHUTE=names('Armada|Meia-Lua|Queixada|Martelo Cruzado|Rasteira|Roda Infinita|Chute Baixo|Teep|Varrida|Mae-Geri|Ap Chagui|Bandal|Tornado|Machado|Furacão 540|Fouetté|Chassé|Revers|Coup Bas|Pirueta|Grand Finale|Varredura|Low Kick|Canelada|Gancho de Perna|Chute Gancho|Dragão Girando|Chute de Parada|Canela Crua|Flare|Windmill|Power Move|Cauda|Toque na Perna|Voo da Corda|Tigre Ferido|Salto Duplo|Top Rock|Toprock Duplo');
const JOELHO=names('Joelhada|Joelho Voador|Nono Membro');
const CABECA=names('Cabeçada|Testada|Salto de Crânio|Cabeçada de Búfalo|Headspin');
const GIRA=names('Armada|Meia-Lua|Martelo Cruzado|Roda Infinita|Aú|Tornado|Furacão 540|Pirueta|Dragão Girando|Windmill|Headspin|Flare|Power Move|Tenkan|Roda de Braços|Six Step|360');
const PEGA=names('Ippon|Quadril|Queda Suprema|Pegada|Imobilização|Puxada|Triângulo|Raspagem|Chave de Braço|Mata-Leão|Montada|Passagem|Yorikiri|Hatakikomi|Suplex|Pilão|Desarme|Neutralizar|Ikkyo|Kotegaeshi|Shiho-Nage|Irimi|Agarre|Kimura|Chave de Joelho|Urso|Medalha|Rolamento|Cinturada|Arremesso|Gravata|Souplesse|Titã|Torção|Projeção|Agarrão|Derrubada|Levantar|Grande Disputa|Cerco|Pororoca|Encontrão|Clinch');
const MAO=names('Atemi|Seiken|Palma|Shuto');
function kind(c){if(c.kind)return c.kind;const o=HEROES[c.h],n=c.n;
 if(c.f.a===undefined)return c.f.p?'veneno':c.f.h?'cura':c.f.s?'furia':c.f.b?'escudo':(c.f.v||c.f.w)?'marca':c.f.e?'furia':'foco';
 if(o.mk=='mira'||n=='Kunai'||n=='Shuriken'||n=='Mil Sombras')return'tiro';
 if(JOELHO.has(n))return'joelho';if(CABECA.has(n))return'cabeca';if(CHUTE.has(n))return'chute';if(PEGA.has(n))return'pega';
 if(o.wp=='l')return'chicote';if(o.wp=='f')return'vento';if(o.wp=='p'||o.wp=='n')return'bastao';if('skd'.includes(o.wp))return'lamina';
 return'soco'}
const spins=c=>GIRA.has(c.n);
const rgb=(h,l)=>`hsl(${h},95%,${l}%)`;
function px(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x|0,y|0,Math.max(1,w|0),Math.max(1,h|0))}
function line(g,x1,y1,x2,y2,w,c){const n=Math.max(1,Math.hypot(x2-x1,y2-y1)|0);for(let i=0;i<=n;i++)px(g,x1+(x2-x1)*i/n-w/2,y1+(y2-y1)*i/n-w/2,w,w,c)}
function arc(g,x,y,rx,ry,a0,a1,w,c){const n=40;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,k=Math.max(1,w*i/n);px(g,x+Math.cos(a)*rx-k/2,y+Math.sin(a)*ry-k/2,k,k,c)}}
function bits(g,x,y,t,n,sp,c,z){for(let k=0;k<n;k++){const a=k*2.4,r=t*(sp+k%4*4);px(g,x+Math.cos(a)*r,y+Math.sin(a)*r+t*t*10,z*(1-t)+1,z*(1-t)+1,c)}}
function star(g,x,y,r,c){for(let k=0;k<8;k++){const a=k*.785,l=k%2?r*.5:r;line(g,x+Math.cos(a)*l*.35,y+Math.sin(a)*l*.35,x+Math.cos(a)*l,y+Math.sin(a)*l,2,c)}px(g,x-r*.25,y-r*.25,r*.5,r*.5,'#fff')}
/* t de 0 a 1. x0,y0 = lutador · x1,y1 = alvo */
function drawFx(g,e,t){const c=e.card,i=c.k,h=(i*137.5)%360,c1=rgb(h,62),c2=rgb((h+40)%360,78),{x0,y0,x1,y1}=e,d=i%2?1:-1,n=8+i%7,big=c.c>=3?1.5:1,sh=(i%6),q=Math.min(1,t*2.2);
 g.globalAlpha=t>.6?Math.max(0,1-(t-.6)/.4):1;
 switch(kind(c)){
 case'soco':{const ox=(i*7%11)-5,oy=(i*5%15)-9;star(g,x1+ox,y1+oy,(6+q*(9+i%5))*big,c1);bits(g,x1+ox,y1+oy,t,n,26,c2,3);break}
 case'chute':{const a=d>0?-2.4:2.4;arc(g,x1-4,y1,24*big,(16+i%9)*big,a,a+d*q*(3.6+(i%3)*.4),6*big,c1);arc(g,x1-4,y1,17*big,10*big,a,a+d*q*3.4,3,c2);if(t>.3)bits(g,x1,y1,t-.3,n,34,'#fff',3);break}
 case'joelho':{for(let k=0;k<n;k++){const x=x1+(k-n/2)*3;line(g,x,y1+24-q*20,x,y1+18-q*(34+(k*13+i)%18),2,k%2?c1:c2)}star(g,x1,y1-q*14,10*big,c2);break}
 case'cabeca':{arc(g,x1,y1-12,6+q*22,4+q*14,0,6.28,3,c1);star(g,x1,y1-14,11*big,c2);for(let k=0;k<3;k++){const a=t*14+k*2.1;star(g,x1+Math.cos(a)*14,y1-28+Math.sin(a)*4,4,'#ffe45a')}break}
 case'pega':{const g0=y1+30;arc(g,x1,y1,20,24,d>0?3.3:6.1,(d>0?3.3:6.1)+d*q*4,4,c1);if(t>.55){const u=(t-.55)/.45;arc(g,x1,g0,6+u*34*big,2+u*7,0,6.28,3,c2);for(let k=0;k<n;k++)px(g,x1+(k-n/2)*6*(.4+u),g0-Math.sin(u*3.14)*(6+k*7%14),3,3,'#c8a880')}break}
 case'lamina':{for(let k=0;k<1+i%3;k++){const u=Math.max(0,Math.min(1,t*2.6-k*.45));if(!u)continue;const yy=y1-18+k*14,dd=(k%2?-d:d),xa=x1-22*big,ya=yy+(dd>0?-10:20),xb=xa+u*44*big,yb=ya+dd*u*30;line(g,xa,ya,xb,yb,4,c1);line(g,xa,ya,xb,yb,1,'#fff')}if(t>.3)bits(g,x1,y1,t-.3,n,30,c2,2);break}
 case'bastao':{arc(g,x1,y1,(20+i%8)*big,8+i%12,d*-2.8,d*-2.8+d*q*5.6,7,c1);arc(g,x1,y1,13,6,d*-2.8,d*-2.8+d*q*5.2,3,'#fff');if(t>.35){star(g,x1+d*12,y1,10*big,c2);bits(g,x1,y1,t-.35,n,28,c2,2)}break}
 case'vento':{for(let k=0;k<3+i%3;k++){const r=8+k*5+q*10;arc(g,x1-14+q*16,y1-12+k*6,r*.7,r*.5,-1.4,-1.4+q*2.8,3,k%2?c1:c2)}for(let k=0;k<n;k++){const a=t*8+k;px(g,x1+Math.cos(a)*(10+k*2),y1+Math.sin(a*1.3)*16,3,2,c2)}break}
 case'chicote':{const u=t<.45?t/.45:1,sx=x0+12,ex=sx+(x1-sx)*u;let lx=sx,ly=y0-4;for(let k=1;k<=24;k++){const v=k/24,nx=sx+(ex-sx)*v,ny=y0-4+(y1-y0+4)*v+Math.sin(v*(6+i%4)-t*12)*(1-v*.7)*11*d;line(g,lx,ly,nx,ny,2,'#b06a30');lx=nx;ly=ny}if(t>.4){star(g,x1,y1,12*big,c1);bits(g,x1,y1,t-.4,n,30,c2,2)}break}
 case'tiro':{const m=c.f.x?Math.min(3,c.f.x):1;for(let k=0;k<m;k++){const u=Math.min(1,Math.max(0,t*2.2-k*.18)),x=x0+14+(x1-x0-14)*u,y=y0-4+(y1-y0)*u+(k-(m-1)/2)*9;if(u<=0||u>=1)continue;if(HEROES[c.h].mk=='mira'){line(g,x-14,y,x,y,1,'#d8a860');px(g,x,y-1,3,3,'#fff');line(g,x-16,y-3,x-12,y,1,c1);line(g,x-16,y+3,x-12,y,1,c1)}else{const a=t*40+k;line(g,x-Math.cos(a)*5,y-Math.sin(a)*5,x+Math.cos(a)*5,y+Math.sin(a)*5,2,'#dfe8f4');line(g,x+Math.sin(a)*5,y-Math.cos(a)*5,x-Math.sin(a)*5,y+Math.cos(a)*5,2,c1)}}if(t>.45)bits(g,x1,y1,t-.45,n,36,c2,3);break}
 case'escudo':{const r=18+q*8;arc(g,x0,y0,r*.8,r,-1.3,1.3,3+i%3,c1);arc(g,x0,y0,r*.6,r*.8,-1,1,2,'#bfe8ff');for(let k=0;k<n;k++)px(g,x0+14+(k*7+i)%12,y0-20+(k*11)%40-t*8,2,2,c2);break}
 case'cura':{for(let k=0;k<n;k++){const x=x0+(k*17+i)%36-18,y=y0+22-((t*1.4+k/n)%1)*48;px(g,x-3,y,7,2,'#7dff8a');px(g,x-1,y-2,3,6,'#c8ffd0')}break}
 case'furia':{for(let k=0;k<n*2;k++){const x=x0+(k*11+i)%34-17,u=(t*2+k/n)%1;px(g,x,y0+28-u*55,3*(1-u)+1,7*(1-u)+1,k%2?c1:'#ffb02a')}break}
 case'veneno':{for(let k=0;k<n+4;k++){const x=x1+(k*13+i)%36-18,u=(t+k/n)%1,r=2+k%3;arc(g,x,y1+22-u*44,r,r,0,6.28,2,k%2?'#8aff4a':'#b06aff')}break}
 case'marca':{const r=26-q*12;arc(g,x1,y1,r,r,t*6,t*6+6.28,3,c1);line(g,x1-r-4,y1,x1-4,y1,2,c2);line(g,x1+4,y1,x1+r+4,y1,2,c2);line(g,x1,y1-r-4,x1,y1-4,2,c2);line(g,x1,y1+4,x1,y1+r+4,2,c2);break}
 default:{arc(g,x0,y0+28,8+q*20,3+q*5,0,6.28,2+sh%3,c1);for(let k=0;k<n;k++){const a=k/n*6.28+t*5,r=30*(1-q)+6;px(g,x0+Math.cos(a)*r,y0+Math.sin(a)*r,3,3,c2)}}}
 g.globalAlpha=1}
const artc={};
function cardArt(c){const own=c.neutral&&(S?H():HEROES[0]),key=own?c.k+'_'+own.id+'_'+(own.sk|0):c.k;if(artc[key])return artc[key];const v=document.createElement('canvas');v.width=48;v.height=30;const g=v.getContext('2d'),hue=(c.h*47)%360,k=kind(c),o=own||HEROES[c.h];
 for(let y=0;y<30;y++)px(g,0,y,48,1,`hsl(${hue},45%,${9+y*.6}%)`);
 const atk=c.f.a!==undefined,pose=!atk?2:k=='chute'||k=='joelho'?4:3,far=k=='tiro'||k=='chicote',self=['escudo','cura','furia','foco'].includes(k);
 g.drawImage(sprite(o,pose),self?0:far?-14:-6,-9);
 drawFx(g,{card:c,x0:self?24:10,y0:16,x1:36,y1:15},.42);if(c.aff)drawAff(g,{card:c,i:0,x0:12,y0:16,x1:34,y1:14},.3);if(c.peca)drawPeca(g,c.peca,35,3,c.f.a!==undefined?2:1);return artc[key]=v.toDataURL()}
/* cenários */
function drawBg(g,w,act,t){const P=[['#2b1b2e','#6e3b3a','#c96f4a','#3a2420'],['#0b1030','#1d2a5e','#3b4a8c','#161a2e'],['#1c0a12','#57141c','#b8401f','#24100e']][act];
 const R=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,W,H)};
 for(let y=0;y<120;y+=6)R(0,y,w,6,shade(y<42?P[0]:y<84?P[1]:P[2],.85+(y%42)/140));
 const sx=w*.72;for(let y=-14;y<=14;y++){const h=Math.sqrt(196-y*y)|0;R(sx-h,34+y,h*2,1,act==1?'#e8ecff':'#ffd58a')}
 if(act==1){for(let i=0;i*26<w;i++){const h=28+(i*53%44);R(i*26,110-h,23,h,'#10142a');for(let y=114-h;y<104;y+=7)for(let x=3;x<20;x+=6)if((x*7+y*3+i)%5<2)R(i*26+x,y,2,3,'#ffd86a')}}
 else for(let x=0;x<w;x++){const h=34+Math.sin(x/31)*16+Math.sin(x/11+act)*5;R(x,112-h,1,h,shade(P[0],.8))}
 if(act==0){R(0,36,w,7,'#4a2a20');for(let x=8;x<w;x+=64){R(x,36,7,84,'#5a3226');R(x+1,36,2,84,'#8a5236')}}
 if(act==2)for(let x=20;x<w;x+=90){R(x,50,14,70,'#14080a');R(x-4,46,22,6,'#2a1014')}
 for(let x of[24,w-30]){R(x,66,3,26,'#2a1a14');const f=(Math.sin(t*11+x)*2)|0;R(x-3,57+f,9,10-f,'#ff8a2a');R(x-1,60+f,5,6-f,'#ffe07a')}
 R(0,118,w,62,P[3]);R(0,118,w,2,shade(P[2],.9));for(let y=124,r=0;y<180;y+=9,r++)for(let x=-(r%2)*16;x<w;x+=32)R(x,y,30,1,shade(P[3],1.5));
 for(let i=0;i<24;i++){const y=(140-t*(5+i%5)*2-i*29)%140;R((i*67+Math.sin(t+i)*9)%w,(y+140)%140,1,1,act==1?'#9ab8ff':'#ffb35a')}}
