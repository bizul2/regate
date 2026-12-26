// Cas de référence de l'arbitrage (Règles de Course à la Voile 2025-2028). Lancer : tests/lancer.sh
let okN=0,ko=[],inc=[];
incident=(f,o,rule,kind)=>{inc.push([f.id,rule,kind,G.t])};
markIncident=(b)=>{inc.push([b.id,'31','mark'])};
const near2=(a,b)=>Math.abs(a-b)<1e-6;
function set(list,{leg=0,t=60,cfg={}}={}){saved.cfg={line:'equerre',gust:'non',wind:'stable',n:'2',...cfg};reset();
  Object.assign(G,{t,wd:0,wb:0,ff:false,paused:false});G.sig={warn:1,prep:1,one:1,ten:1,go:1,bh:1,ba:1};inc=[];
  boats=list.map(([x,y,h,o={}],i)=>{const b=mk(SPECS[i],i,x,y,h);b.v=polar(Math.abs(h))*SPD;b.ra=h;b.tack=h>=0?'P':'S';b.started=t>=0;b.leg=leg;b.script=()=>b.to??h;b.forceIgn=true;Object.assign(b,o);const[fx,fy]=FW(h);if(!o.tacking)for(let k=4;k;k--)b.hist.push({x:x-fx*b.v*k*.5,y:y-fy*b.v*k*.5,h,tack:b.tack,wd:0});return b});
  P=boats[0];pairs={};return boats}
const go=(s,cmd)=>{for(let i=0;i<s/.05;i++){if(cmd)cmd(i*.05);interactions(.05);for(const b of boats){const d=n180((b.to??b.h)-b.h);phys(b,Math.max(-1,Math.min(1,d/6)),.05);progress(b)}G.t+=.05;G.histT+=.05;if(G.histT>=.5){G.histT=0;for(const b of boats)b.hist.push({x:b.x,y:b.y,h:b.h,tack:b.tack,wd:0})}}};
const now=()=>{const pr=pairOf(boats[0],boats[1]);const r=rights(boats[0],boats[1],pr);return r.keep.id+':'+r.rule};
function T(name,got,want){if(got===want)okN++;else ko.push(`${name} : obtenu ${got}, attendu ${want}`)}
function duel(name,list,want,o){set(list,o);interactions(.05);T(name,now(),want)}
const M1={x:0,y:-180},B4={x:0,y:-30};
// section A
duel('10 bâbord s’écarte',[[0,-80,44],[20,-80,-44]],'0:10');
duel('11 au vent s’écarte (tribord)',[[0,-80,-95],[1,-86,-95]],'1:11');
duel('11 au vent s’écarte (bâbord)',[[0,-80,95],[1,-74,95]],'0:11');
duel('12 derrière s’écarte',[[0,-80,44],[6,-86.2,44]],'0:12');
duel('13 en virement',[[0,-80,-20,{tacking:true}],[8,-80,44]],'0:13');
duel('13 deux virements : celui à bâbord de l’autre',[[0,-80,10,{tacking:true}],[4,-80,10,{tacking:true}]],'0:13');
duel('13 deux virements : celui de derrière',[[0,-80,5,{tacking:true}],[-1,-88,5,{tacking:true}]],'0:13');
// 21
duel('21.1 en rappel, redescend',[[0,-10,-150,{ocs:true,started:false}],[10,-10,44]],'0:21',{t:5});
duel('21.1 en rappel mais remonte encore : tribord garde ses droits',[[10,-10,-44,{ocs:true,started:false}],[-6,-10,44]],'1:10',{t:5});
duel('21.2 pénalité commencée',[[0,-80,-60,{pen:720,penAcc:90}],[10,-80,44]],'0:21');
duel('21.2 pénalité pas commencée : tribord garde ses droits',[[10,-80,-44,{pen:720}],[-6,-80,44]],'1:10');
// 18, bouée sous le vent
const L1={leg:1};
duel('18.2a1 engagés : extérieur laisse la place',[[-9,-41,175],[-4,-41,175]],'0:18',L1);
duel('18.2a2 premier dans la zone',[[-3,-40,175],[-3,-48,175]],'1:18',L1);
{const b=set([[-3,-39,175],[-8,-46.5,175]],L1);interactions(.05);const a=now();b[1].x=-1;b[1].y=-37;b[0].x=-5;b[0].y=-37.5;interactions(.05);T('18.2a l’engagement pris ensuite ne change rien',a+' '+now(),'1:18 1:18')}
{const b=set([[-3,-39,175],[-7,-39,175]],L1);interactions(.05);const a=now();b[0].x=-30;b[0].y=-60;interactions(.05);b[0].x=-8;b[0].y=-40;b[1].x=-3;b[1].y=-40;interactions(.05);T('18.2b/c sorti de la zone : place refaite selon l’engagement',a+' '+now(),'1:18 0:18')}
duel('18 opposés au portant : s’applique',[[-8,-38,-170],[-2,-38,170]],'0:18',L1);
duel('18 une partie de la coque suffit',[[-3,-30-ZONE-1.5,180],[-9,-30-ZONE-1.8,180]],'1:18',L1);
duel('18 pas encore dans la zone',[[-3,-30-ZONE-3,180],[-9,-30-ZONE-3,180]],'0:11',L1);
// 18, bouée au vent
duel('18.1a1 bords opposés au près : règle 10',[[5,-172,-44],[-6,-172,44]],'1:10');
duel('18 même bord au près, intérieur',[[4,-174,-44],[7,-171.8,-60]],'1:18');
duel('18.3 vire dans la zone devant un tribord',[[4,-176,-44,{inTack:0}],[9,-171,-46]],'0:18');
duel('18.1a3 un qui arrive, un qui repart',[[4,-174,44],[-3,-176,-150,{leg:1}]],'0:10');
// 18 à l’arrivée, pas au départ
duel('18 à l’arrivée (bouée)',[[-24,-6,180],[-29,-6,180]],'0:18',{leg:3,cfg:{laps:2}});
duel('C pas de place au départ',[[28,3,-44,{started:false}],[25,1,-44,{started:false}]],'0:11',{t:2});
// 14 et limites : ce sont les suites qui comptent
{const b=set([[0,-80,44],[17,-80,-44]]);go(8);T('10 contact : bâbord en faute',inc[0]?.slice(0,2)+'','0,10')}
{const b=set([[0,-80,-44],[-9,-86,44]]);b[0].hist=[];go(.1);T('pas d’incident sans raison',inc.length,0)}
{const f=fwd({h:100}),l=[-f[1],f[0]];const b=set([[-9,-81+2,100,{v:6.2}],[0,-80-5+2,100,{v:3.2,sk:.6}]],{leg:1});let n=0;go(4);b[0].to=60;go(3);T('17 lofe au-dessus de sa route après engagement sous le vent',inc[0]?.slice(0,2)+'','0,17')}
{const b=set([[0,-80,100],[2,-86,100]],{leg:1});b[0].to=62;go(2.5);T('17 ne s’applique pas s’ils étaient déjà engagés',inc.some(i=>i[1]==='17'),false)}
// 31 et 44
{const b=set([[4,-175.5,-46]]);go(4);T('31 bouée du bord',inc[0]?.[1],'31')}
{const b=set([[-28,4,-46]],{leg:1});go(3);T('31 bouée de départ hors de son bord : rien',inc.length,0)}
{const b=set([[-28,4,-46,{started:false}]],{t:-20});go(3);T('31 bouée de départ avant de partir',inc[0]?.[1],'31')}
{const b=set([[-28,4,-46,{started:false}]],{t:-290});go(3);T('31 avant le préparatoire : pas en course',inc.length,0)}
{const b=set([[0,40,44,{started:false}],[14,40,-44,{started:false}]],{t:-290});go(6);T('contact avant le préparatoire : pas de pénalité',inc.length+boats[0].pen+boats[1].pen,0)}
// balayages : la même rencontre avec et sans la manœuvre ; si elle seule crée l'incident, c'est elle la faute
function sweep(name,mkList,man,rules,opt){let n=0,bad={};
  for(let dx=-6;dx<=6;dx+=1)for(let dy=-6;dy<=6;dy+=1)for(const tm of[.8,1.4,2]){
    const run=m=>{set(mkList(dx,dy),opt);if(overlapped(...boats)&&touch(...boats))return null;let t=0;go(tm);if(inc.length)return null;const t1=G.t;if(m)boats[0].to=man;go(m?3.5:8);if(inc[0]&&m)inc[0][4]=inc[0][3]-t1;return inc[0]||0};
    if(run(false)!==0)continue;const r=run(true);if(!r)continue;n++;if(r[0]===1&&r[4]>=2.9)continue; // l'autre a eu 3 s pour réagir : à lui de s'écarter
    const k=r[0]+':'+r[1];if(!(r[0]===0&&rules.includes(r[1])))bad[k]=(bad[k]||0)+1}
  const nb=Object.values(bad).reduce((a,b)=>a+b,0);T(`${name} (${n} rencontres)`,n>=5&&nb/n<=.05?'ok':JSON.stringify(bad),'ok')}
sweep('15/13 virement sous l’étrave',(x,y)=>[[20+x,-80+y,44],[28,-79,-44]],-46,['13','15','10']); // 10 : le choc a lieu avant le bout au vent
sweep('16.1 lof sur un bateau qui passait devant',(x,y)=>[[10,-80,-44],[-2+x,-86+y,44]],-8,['16','13']);
sweep('16.2 abattée sur un bâbord qui passe derrière',(x,y)=>[[12,-85,-44],[-1+x,-82+y,58]],-85,['16']);
sweep('15 empannage devant un autre',(x,y)=>[[12+x,-80+y,170],[2,-80,165]],-130,['15','16'],{leg:1});
// passages serrés : un prioritaire qui évite n'est une faute que si les coques se seraient touchées
function serre(name,mk2,range,opt,man){let nF=0,nP=0,bad=[];
  const barre=(t,q)=>man?Math.max(-1,Math.min(1,n180(man(t,q)-boats[0].h)/6)):0;
  for(const q of range){
    set(mk2(q),opt);let hit=false; // témoin : l'autre garde sa route, sans arbitrage
    for(let i=0;i<160&&!hit;i++){phys(boats[1],0,.05);phys(boats[0],barre(i*.05,q),.05);G.t+=.05;hit=touch(...boats)}
    set(mk2(q),opt);
    for(let i=0;i<160&&!inc.length;i++){interactions(.05);const o=boats[1];phys(o,G.t<o.avoidT?Math.max(-1,Math.min(1,n180(o.avoid-o.h)/12)):0,.05);phys(boats[0],barre(i*.05,q),.05);G.t+=.05}
    const f=inc.some(i=>i[0]===0);hit?nF++:nP++;if(f!==hit)bad.push(q+(f?' puni à tort':' oublié'))}
  T(`${name} (${nF} fautes, ${nP} passages)`,nF&&nP&&!bad.length?'ok':nF+'/'+nP+' '+bad.join(', '),'ok')}
const R1=Array.from({length:49},(_,i)=>-12+i*.5);
serre('serré : croisement au près, bâbord contre tribord',q=>[[0,-80,44],[26,-80+q,-44]],R1);
serre('serré : au portant, bords opposés',q=>[[0,-80,165],[14,-80+q,-150]],R1,{leg:1});
const R2=Array.from({length:51},(_,i)=>+(1+i*.1).toFixed(1));
serre('serré : bâbord abat au dernier moment pour passer derrière',q=>[[0,-80,44],[26,-80,-44]],R2,{},(t,q)=>t<q?44:100);
serre('serré : au vent, il lofe au dernier moment',q=>[[0,-85,-95],[0,-80,-95]],R2,{},(t,q)=>t<q?-110:-85);
// pénalité au choix : deux tours (livre) ou un seul (instructions de course)
for(const [v,want] of [['2',720],['1',360]]){const b=set([[0,-80,44],[60,-80,-44]],{cfg:{pen:v}});givePen(b[0],p2());T(`44.1 réglage ${v} tour(s)`,b[0].pen,want);
  let turned=0;for(let i=0;i<2000&&b[0].pen>0;i++){const h=b[0].h;phys(b[0],1,.05);turned+=Math.abs(n180(b[0].h-h))}T(`44.2 ${v} tour(s) effectué(s)`,Math.round(turned/360)+'/'+b[0].pen,v+'/0')}
print(`${okN} cas justes sur ${okN+ko.length}`);ko.forEach(k=>print('  ✗ '+k));
