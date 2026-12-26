// Le tournoi de match racing : classement (C10.5, C11) et enchaînement. Lancer : tests/lancer.sh tournoi.js
let okN=0,ko=[];function T(n,g,w){if(String(g)===String(w))okN++;else ko.push(`${n} : obtenu ${g}, attendu ${w}`)}
const rk=rs=>{tnNew();saved.tn.lot=[3,2,1,0,4,5,6,7];return tnRank([0,1,2,3],rs)};
T('points',rk([[0,1,0],[2,3,2],[0,2,0],[1,3,1],[0,3,0],[1,2,2]]),'0,2,1,3');
T('deux à égalité : le match entre eux',rk([[0,1,1],[2,3,2],[0,2,0],[1,3,1],[0,3,0],[1,2,2]]).slice(-1),'3');
T('deux à égalité, 0 a battu 1',rk([[0,1,0],[2,3,3],[0,2,2],[1,3,1],[0,3,3],[1,2,2]]),'3,2,0,1');
T('trois à égalité en boucle : sans le premier match',rk([[0,1,0],[2,3,2],[0,2,2],[1,3,1],[0,3,0],[1,2,1]])[0],'1');
{let win={},pl={},n=0,bad=0,j=0;for(let k=0;k<3000;k++){tnNew();const g=saved.tn.g.flat().slice().sort()+'';if(g!=='0,1,2,3,4,5,6,7')bad++;let m=0;const p=k%3?.65:1;
  while(tnNext()){const x=tnNext();if(!(x.o>0&&x.o<8))bad++;if(saved.tn.ph==='demi'&&!saved.tn.df.some(d=>d.includes(0)&&d.includes(x.o)))bad++;tnDone(Math.random()<p);if(++m>7){bad++;break}}
  const t=saved.tn;if(t.ch==null||p===1&&(t.ch!==0||m!==6))bad++;if(p<1){n++;j+=m;pl[t.pl]=(pl[t.pl]||0)+1;win[t.ch]=(win[t.ch]||0)+1}}
 T('3000 tournois complets, sans blocage',bad,0);print('avec 65 % de matchs gagnés : '+(j/n).toFixed(1)+' matchs, '+Object.entries(pl).map(([a,b])=>a+' '+Math.round(100*b/n)+' %').join(', ')+' | titres '+Object.entries(win).map(([a,b])=>tnN(+a)+' '+Math.round(100*b/n)+' %').join(', '))}
print(`${okN} cas justes sur ${okN+ko.length}`);ko.forEach(k=>print('  ✗ '+k));
