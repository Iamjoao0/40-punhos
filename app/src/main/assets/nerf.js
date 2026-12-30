/* ========= nerf geral: cartas cerca de 15% mais fracas e com teto por custo ========= */
{const BASIC=new Set(HEROES.flatMap(h=>basics(h).map(c=>c.k))),at=(l,c)=>l[Math.min(3,c)];
for(const c of CARDS){const f=c.f;
 if(f.a!==undefined&&!BASIC.has(c.k)){const x=f.x||1,cap=at(c.all?[3,6,10,14]:[5,9,15,22],c.c);f.a=Math.max(1,Math.min(Math.floor(cap/x)||1,Math.round(f.a*.85)))}
 if(f.b&&!BASIC.has(c.k))f.b=Math.max(1,Math.min(at([3,8,12,16],c.c),Math.round(f.b*.85)));
 if(f.d)f.d=Math.min(f.d,c.c?2:1);
 if(f.e)f.e=1;
 if(f.s)f.s=Math.min(f.s,c.c>1?2:1);
 if(f.h)f.h=Math.min(6,Math.ceil(f.h*.7));
 if(f.v)f.v=Math.min(f.v,c.c?2:1);
 if(f.w)f.w=Math.min(f.w,c.c?2:1);
 if(f.p)f.p=Math.min(f.p,c.c>1?3:2);
 /* valores das afinidades (os pequenos são contagens e ficam) */
 if(f.z>=3)f.z=Math.round(f.z*.75);}}
