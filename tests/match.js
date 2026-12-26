// Cas de référence du match racing (annexe C, 2025-2028). Lancer : tests/lancer.sh match.js
let okN=0,ko=[],ev=[];
openCard=()=>{};{const o=onUmp;onUmp=e=>{ev.push(e.s+(e.s==='P'?boats[e.b].id+':'+e.rule+(e.c?':annulée':''):e.s==='B'||e.s==='N'?boats[e.b].id:''));o(e)}}
showEnd=()=>{};
function T(name,got,want){if(String(got)===String(want))okN++;else ko.push(`${name} : obtenu ${got}, attendu ${want}`)}
function set(list,{leg=0,t=60,started=t>=0,cfg={}}={}){saved.duel={spi:'oui',...cfg};reset({cfg:duelCfg()});G.log=[];Object.assign(G,{t,paused:false,mP:1,mE:1,wd:0});CFG.gust='non';
  G.sig={mw:1,mp:1,me:1,one:1,ten:1,go:t>=0,bh:1,ba:1};ev=[];
  list.forEach(([x,y,h,o={}],i)=>{const b=boats[i],[fx,fy]=FW(h);Object.assign(b,{x,y,h,ra:h,tack:h>=0?'P':'S',v:polar(Math.abs(h))*SPD,started,leg,entered:1,epy:y,px:x,py:y,pbx:x,pby:y,player:1,inp:0,...o});b.mg=b.gybeT;b.hist=[];for(let k=4;k;k--)b.hist.push({x:x-fx*b.v*k*.5,y:y-fy*b.v*k*.5,h,tack:b.tack,wd:0})})}
const cmd=[null,null];playerCmd=b=>{const c=cmd[b.id];if(b.auto)return b.auto.dir;return c==null?0:typeof c==='function'?c(b):Math.max(-1,Math.min(1,n180(c-b.h)/6))};
const go=(s,f)=>{for(let i=0;i<s/.05&&!G.done;i++){if(f)f(i*.05);step(.05)}},free=()=>{cmd[0]=cmd[1]=null};
const now=()=>{const r=rights(boats[0],boats[1],pairOf(boats[0],boats[1]));return r.keep.id+':'+r.rule};
const far=[60,-100,-60];
// C2 : priorités propres au match racing
set([[0,-60,120],[2,-66,120]],{leg:1});step(.05);T('C2.4 zone de deux longueurs',ZONE/L,2);
set([[5,-114,-44],[-6,-114,44]]);interactions(.05);T('C2.9 bords opposés au près : la règle 18 s’applique dans la zone',now(),'1:18');
set([[0,-80,165],[6,-80,165]],{leg:1});boats[0].gybeT=G.t;T('C2.6 celui qui empanne s’écarte (13.2)',now(),'0:13');
{const f=fwd({h:100});set([[-9,-79,100,{v:6.2}],[0,-83,100,{v:3.2,sk:.6}]],{leg:1});cmd[0]=100;go(4);cmd[0]=60;go(3);T('C2.8 pas de règle 17',G.mi?.rule==='17',false);free()}
// C6 : réclamer
const X=()=>set([[0,-60,44],[17,-60,-44]]);
X();go(9);T('sans réclamation, pas de pénalité',ev+' '+boats[0].mp,'N0 0');
X();go(9,t=>{if(G.mi&&!G.uq&&!G.mi.jd)raiseY(boats[1])});T('C6.1 pavillon Y : le fautif est pénalisé',ev[0]+ev[1]+boats[0].mp,'YP0:101');
X();go(9,t=>{if(G.mi&&!G.uq&&!G.mi.jd)raiseY(boats[0])});T('le fautif réclame lui-même : il est pénalisé',ev[1],'P0:10');
set([[0,-60,44],far]);raiseY(boats[0]);go(3);T('C5.1 rien à juger : vert et blanc',ev+'','Y,G');
set([[0,-60,44],far]);raiseY(boats[0]);go(3);raiseY(boats[0]);T('pas de réclamations à répétition',ev.length,2);
// passages serrés : faute seulement si les coques se seraient touchées
{let bad=[],n=[0,0];for(let q=-12;q<=12;q+=.5){const mk2=()=>set([[0,-60,44],[26,-60+q,-44]]);mk2();let hit=false;for(let i=0;i<160&&!hit;i++){for(const b of boats)phys(b,0,.05);hit=touch(...boats)}
  mk2();let dodge=false;go(7,()=>{const c=cpa(boats[1],boats[1].h,boats[1].v,boats[0]);if(!dodge&&c.t<1&&c.d<2.4&&!G.mi)dodge=true;cmd[1]=dodge?0:null});free();const f=!!G.mi&&G.mi.f===0;n[+hit]++;if(f!==hit)bad.push(q+(f?' à tort':' oublié'))}
  T(`passage serré, un joueur s’écarte devant l’autre (${n[1]} fautes, ${n[0]} passages)`,n[0]&&n[1]&&bad.length<=2?'ok':bad.join(', '),'ok')}
// C7 : pénalités
set([[0,-60,44,{mp:1}],far]);mrPen(boats[1],{rule:'10'});T('C7.2(e) une pénalité s’annule de chaque côté',[boats[0].mp,boats[1].mp,ev],'0,0,P1:10:annulée');
set([[0,-60,44,{mp:2}],far]);mrPen(boats[0],{rule:'10'});T('C6.5 troisième pénalité : pavillon noir',ev+' '+G.win+G.why,'B0 1noir');
set([[0,-60,44,{mp:1}],far]);doPen(boats[0]);go(7);T('C7.2(a)(1) au près : empanner puis lofer',ev+' '+boats[0].mp+' '+(Math.abs(rel(boats[0].h))<53),'C 0 true');
set([[0,-60,44,{mp:1}],far]);cmd[0]=-44;go(4);free();T('au près, virer ne compte pas',boats[0].mp+''+ev,'1');
set([[0,-60,170,{mp:1}],far],{leg:1});doPen(boats[0]);go(8);T('C7.2(a)(2) au portant : virer puis abattre',ev+' '+boats[0].mp,'C 0');
set([[0,-60,170,{mp:1,spi:1,spiOn:true}],far],{leg:1});boats[0].auto={dir:-1,rem:270};go(6);T('C7.3(a) spi en l’air : ne compte pas',boats[0].mp,1);
set([[0,-85,170,{mp:1,spi:1,spiOn:true}],[60,-110,60]],{leg:1});doPen(boats[0]);go(12);T('le bouton affale le spi, puis fait la pénalité',boats[0].mp,0);
set([[3,-116,100,{mp:1}],far]);boats[0].auto={dir:1,rem:230};go(5);T('C7.3(b) pas dans la zone d’une bouée',boats[0].mp,1);
set([[0,20,44,{mp:1}],far],{t:-30,started:false});doPen(boats[0]);go(3);T('C7.3(c) pas avant le départ',boats[0].mp,1);
for(const [d,n] of [[1,'droite'],[-1,'gauche']])for(const [h,leg] of [[44,0],[-44,0],[170,1]]){set([[0,-70,h,{mp:1}],far],{leg});let a=0,p=boats[0].h;cmd[0]=()=>a<360?d:0;go(7,()=>{a+=Math.abs(n180(boats[0].h-p));p=boats[0].h});free();T(`un tour complet à la main compte (${n}, ${h}°)`,boats[0].mp,0)}
{set([[0,20,44,{mp:1}],far],{t:-30,started:false});const q=[penSay(boats[0])];set([[0,-60,44,{mp:1}],far]);q.push(penSay(boats[0]));set([[0,-70,170,{mp:1,spi:1,spiOn:true}],far],{leg:1});q.push(penSay(boats[0]));set([[3,-116,100,{mp:1}],far]);q.push(penSay(boats[0]));T('la consigne affichée suit la situation',q.map((x,i)=>x.includes(['après le départ','tour complet','affale le spi','éloigne-toi'][i])),'true,true,true,true')}
set([[0,-60,170,{mp:1}],far],{leg:1});boats[0].auto={dir:-1,rem:190};go(12);T('pénalité mal faite : elle reste',ev+' '+boats[0].mp,'X 1');
set([[0,-100,44,{mp:2}],far],{cfg:{len:'long'}});cmd[0]=b=>Math.sin(G.t)*.01;go(36);free();T('C7.3(c) deux en attente : une au plus vite, sinon une de plus',ev[0]+G.why,'B0noir');
// arrivée
const fin={leg:3};
set([[0,-8,180],[60,-60,170]],fin);go(4);T('arrivée sans pénalité',G.win+G.why,'0ligne');
set([[0,-8,180,{mp:1}],[60,-60,170]],fin);go(4);T('C7.2(d) pas d’arrivée avec une pénalité',[G.done,boats[0].finBack,boats[0].fin],'false,1,');
mrPen(boats[1],{rule:'10'});T('C2.1 pénalité annulée après la ligne : arrivée retenue',G.win+G.why,'0ligne');
set([[0,-8,180,{mp:1}],[60,-60,170,{sk:.1}]],fin);go(4);doPen(boats[0]);go(6);cmd[0]=b=>aiCmd(b);boats[0].fx=0;go(60);free();T('il fait sa pénalité, remonte et recoupe la ligne',G.win+''+boats[0].mp,'00');
// C4 et C3.2 : entrée et rappel
{const run=(f,s)=>{saved.duel={};reset({cfg:duelCfg()});G.paused=false;G.log=[];ev=[];boats[1].player=1;boats[0].inp=boats[1].inp=0;f();go(s)};
 run(()=>{},25);T('C4 entrée normale des deux côtés',boats.map(b=>b.entered)+' '+ev,'1,1 ');
 run(()=>{boats[0].x=-30},7);T('C4.1 dedans au signal préparatoire',ev[0],'P0:C4');
 run(()=>{cmd[0]=-20},70);free();T('C4.2 pas entré à temps',ev[0]+' '+boats[1].mp,'P0:C4 0');
 run(()=>{cmd[0]=170},70);free();T('C4.2 entré par l’extérieur',ev[0],'P0:C4')}
set([[60,8,-44],[-20,40,90]],{t:5,started:false});go(4);T('C3.2(a)(2) prolongement coupé après le départ : rappel',boats[0].ocs,true);
set([[50,-3,90],[-20,30,90]],{t:-.1,started:false});G.sig.go=0;go(.3);T('C3.2(a)(1) au-dessus du prolongement au départ : rappel',boats[0].ocs,true);
set([[4,-115.5,-46],far]);go(4);T('C8.2 bouée touchée : pénalité sans réclamation',ev[0],'P0:31');
print(`${okN} cas justes sur ${okN+ko.length}`);ko.forEach(k=>print('  ✗ '+k));
