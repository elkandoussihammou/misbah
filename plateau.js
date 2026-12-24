/* Échecs et dames : règles et adversaire, sans affichage. Chargé par la page (règles) et par un Worker (réflexion du téléphone).
   Cases : 0 = en haut à gauche, 63 = en bas à droite (vue des blancs). Camp : 1 = blancs, -1 = noirs.
   Chaque jeu offre : debut(), coups(p), joue(p, c) -> nouvelle position, cle(p), fin(p, clés) -> null | {g: camp gagnant | 0, m: motif}, pense(p, niveau, clés) */
(function(G){'use strict';
const horloge=()=>Date.now(),STOP={};
// Recherche commune : alpha-bêta, profondeur croissante, dans un temps limité
function cherche(J,p,niveau,cles){const C=J.coups(p);if(C.length<2)return C[0]||null;
 const [pmax,temps,hasard]=[[1,300,90],[3,700,25],[24,1600,0]][niveau],fin=horloge()+temps,vues=new Map;(cles||[]).forEach(k=>vues.set(k,(vues.get(k)||0)+1));
 const T=new Map;let n=0;const suite=[];
 const val=(q,d,a,b,h)=>{if(!(++n&511)&&horloge()>fin)throw STOP;const k=J.cle(q);if(vues.has(k)||suite.includes(k)||J.nulle(q))return 0;
  const M=J.coups(q);if(!M.length)return J.mat(q)?h-1e5:0;
  if(d<=0&&!J.force(q,M))return J.calme(q,a,b,M,()=>{if(!(++n&511)&&horloge()>fin)throw STOP});
  const t=T.get(k);if(t&&t.d>=d){if(t.f===0)return t.v;if(t.f>0&&t.v>=b)return t.v;if(t.f<0&&t.v<=a)return t.v}
  J.trie(q,M,t&&t.c);suite.push(k);let m=-1e9,mc=null;const a0=a;
  try{for(const c of M){const v=-val(J.joue(q,c),d-1,-b,-a,h+1);if(v>m){m=v;mc=c}if(v>a)a=v;if(a>=b)break}}finally{suite.pop()}
  if(Math.abs(m)<9e4){if(T.size>3e5)T.clear();T.set(k,{d,v:m,f:m<=a0?-1:m>=b?1:0,c:J.id(mc)})}return m};
 // Au niveau facile et moyen, un peu de hasard rend le jeu humain
 J.trie(p,C);let notes=C.map(c=>({c,v:0,b:Math.random()*hasard}));let mieux=notes[0].c;
 try{for(let d=1;d<=pmax;d++){let a=-1e9;for(const x of notes){x.t=-val(J.joue(p,x.c),d-1,-1e9,hasard?1e9:-a,1);if(x.t>a)a=x.t}
   notes.forEach(x=>{x.v=x.t});notes.sort((x,y)=>y.v+y.b-x.v-x.b);mieux=notes[0].c;if(notes[0].v>9e4)break}}catch(e){if(e!==STOP)throw e;
   // Profondeur non terminée : garde le meilleur coup déjà confirmé
 }return mieux}

/* ---------- Échecs ---------- p = {b: 64 cases, t: trait, r: droits de roque (1 K, 2 Q, 4 k, 8 q), e: case en passant | -1, h: demi-coups sans prise ni pion}
   Pièces : 1 pion, 2 cavalier, 3 fou, 4 tour, 5 dame, 6 roi (négatif pour les noirs) */
const VP=[0,100,320,330,500,900,0],DN=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],DF=[[-1,-1],[-1,1],[1,-1],[1,1]],DT=[[-1,0],[1,0],[0,-1],[0,1]],DR=DF.concat(DT);
const TABLES=[null,
 [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
 [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
 [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
 [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
 [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
 [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]],
 ROIFIN=[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50];
const vise=(i,ds)=>ds.map(([a,b])=>[(i>>3)+a,(i&7)+b]).filter(([r,c])=>r>=0&&c>=0&&r<8&&c<8).map(([r,c])=>r*8+c),
 rayons=(i,ds)=>ds.map(([a,b])=>{const o=[];let r=(i>>3)+a,c=(i&7)+b;while(r>=0&&c>=0&&r<8&&c<8){o.push(r*8+c);r+=a;c+=b}return o}).filter(o=>o.length);
const X=[...Array(64).keys()],SN=X.map(i=>vise(i,DN)),SR=X.map(i=>vise(i,DR)),RF=X.map(i=>rayons(i,DF)),RT=X.map(i=>rayons(i,DT)),RD=X.map(i=>rayons(i,DR)),
 PB=X.map(i=>vise(i,[[-1,-1],[-1,1]])),PN=X.map(i=>vise(i,[[1,-1],[1,1]]));
// La case i est-elle attaquée par le camp s ?
function attaque(b,i,s){for(const j of s>0?PN[i]:PB[i])if(b[j]===s)return true;for(const j of SN[i])if(b[j]===2*s)return true;for(const j of SR[i])if(b[j]===6*s)return true;
 for(const R of RF[i])for(const j of R){const q=b[j];if(q){if(q===3*s||q===5*s)return true;break}}for(const R of RT[i])for(const j of R){const q=b[j];if(q){if(q===4*s||q===5*s)return true;break}}return false}
const roi=(b,s)=>b.indexOf(6*s);
const E={debut:()=>({b:[-4,-2,-3,-5,-6,-3,-2,-4,...Array(8).fill(-1),...Array(32).fill(0),...Array(8).fill(1),4,2,3,5,6,3,2,4],t:1,r:15,e:-1,h:0}),
 // coup = [départ, arrivée, promotion | 0]
 joue(p,[a,z,m]){const b=p.b.slice(),q=b[a],s=p.t,pris=b[z];let r=p.r,e=-1;b[a]=0;b[z]=m?m*s:q;
  if(q===s){if(z===p.e)b[z+8*s]=0;if(Math.abs(z-a)===16)e=(a+z)/2}
  if(q===6*s){if(z-a===2){b[z-1]=b[z+1];b[z+1]=0}else if(a-z===2){b[z+1]=b[z-2];b[z-2]=0}r&=s>0?12:3}
  for(const i of [a,z])r&=i===63?14:i===56?13:i===7?11:i===0?7:15;
  // La case en passant ne compte que si un pion peut vraiment y prendre
  if(e>=0&&!(s>0?PB:PN)[e].some(i=>b[i]===-s))e=-1;
  return {b,t:-s,r,e,h:q===s||pris?0:p.h+1}},
 brut(p,prises){const {b,t:s}=p,C=[],pion=(a,z)=>{const l=z>>3;if(l===0||l===7)for(const m of prises?[5]:[5,4,3,2])C.push([a,z,m]);else C.push([a,z,0])};
  for(let i=0;i<64;i++){const q=b[i]*s;if(q<=0)continue;
   if(q===1){const f=i-8*s;if(!b[f]&&(!prises||f<8||f>55)){pion(i,f);if(!prises&&(i>>3)===(s>0?6:1)&&!b[f-8*s])C.push([i,f-8*s,0])}for(const j of s>0?PB[i]:PN[i])if(b[j]*s<0||j===p.e)pion(i,j)}
   else if(q===2||q===6){for(const j of q===2?SN[i]:SR[i])if(prises?b[j]*s<0:b[j]*s<=0)C.push([i,j,0]);
    if(q===6&&!prises){const L=s>0?56:0,k=s>0?p.r&3:p.r>>2;if(i===L+4&&k&&!attaque(b,i,-s)){if(k&1&&!b[L+5]&&!b[L+6]&&!attaque(b,L+5,-s))C.push([i,L+6,0]);if(k&2&&!b[L+3]&&!b[L+2]&&!b[L+1]&&!attaque(b,L+3,-s))C.push([i,L+2,0])}}}
   else for(const R of (q===3?RF:q===4?RT:RD)[i])for(const j of R){if(b[j]*s>0)break;if(!prises||b[j])C.push([i,j,0]);if(b[j])break}}return C},
 coups(p,prises){return E.brut(p,prises).filter(c=>{const b=E.joue(p,c).b;return !attaque(b,roi(b,p.t),-p.t)})},
 echec:p=>attaque(p.b,roi(p.b,p.t),-p.t),mat:p=>E.echec(p),
 cle:p=>String.fromCharCode(...p.b.map(x=>x+7),p.t+2,p.r+1,p.e+2),id:c=>c[0]*512+c[1]*8+c[2],
 pauvre(p){let n=0;const f=[];for(let i=0;i<64;i++){const q=Math.abs(p.b[i]);if(q===1||q>3&&q<6)return false;if(q===2)n++;if(q===3)f.push((i+(i>>3))&1)}return n+f.length<2||!n&&f.every(x=>x===f[0])},
 nulle:p=>p.h>=100||E.pauvre(p),
 fin(p,cles){if(!E.coups(p).length)return E.echec(p)?{g:-p.t,m:'mat'}:{g:0,m:'pat'};if(E.pauvre(p))return {g:0,m:'pauvre'};if(p.h>=100)return {g:0,m:'cinquante'};const k=E.cle(p);if(cles.filter(x=>x===k).length>2)return {g:0,m:'trois'};return null},
 note(p){let v=0,m=0;for(let i=0;i<64;i++){const q=Math.abs(p.b[i]);if(q>1&&q<6)m+=VP[q]}const fin=m<2600,pb=[0,0,0,0,0,0,0,0],pn=pb.slice();let fb=0,fn=0;
  for(let i=0;i<64;i++){const q=p.b[i];if(!q)continue;const a=Math.abs(q),j=q>0?i:i^56;let x=VP[a]+(a===6&&fin?ROIFIN:TABLES[a])[j];if(a===1){(q>0?pb:pn)[i&7]++;if(fin)x+=(6-(j>>3))*8}if(a===3)q>0?fb++:fn++;v+=q>0?x:-x}
  if(fb>1)v+=30;if(fn>1)v-=30;for(let c=0;c<8;c++){if(pb[c]>1)v-=15*(pb[c]-1);if(pn[c]>1)v+=15*(pn[c]-1)}return v*p.t+8},
 gain:(p,c)=>{const v=Math.abs(p.b[c[1]]);return (v?VP[v]*10-VP[Math.abs(p.b[c[0]])]/10+1000:0)+(c[2]?VP[c[2]]*9:0)},
 trie(p,M,mieux){const g=new Map(M.map(c=>[c,E.id(c)===mieux?1e6:E.gain(p,c)]));M.sort((x,y)=>g.get(y)-g.get(x))},
 force:p=>false,
 // Termine les échanges avant de juger la position
 calme(p,a,b,M,tic){tic();const v=E.note(p);if(v>=b)return v;if(v>a)a=v;const C=E.brut(p,true);E.trie(p,C);let m=v;for(const c of C){if(v+VP[Math.abs(p.b[c[1]])]+(c[2]?800:0)+200<a)continue;const q=E.joue(p,c);if(attaque(q.b,roi(q.b,p.t),-p.t))continue;const x=-E.calme(q,-b,-a,null,tic);if(x>m)m=x;if(x>a)a=x;if(a>=b)break}return m}};
E.pense=(p,n,k)=>cherche(E,p,n,k);

/* ---------- Dames, règles espagnoles (les mêmes au Maroc) ---------- p = {b, t, h}. 1 = pion, 2 = dame.
   On joue sur les cases où ligne + colonne est pair : la grande diagonale part du coin en bas à droite.
   Le pion avance et prend vers l'avant seulement. La dame va aussi loin qu'elle veut. Prise obligatoire : le plus de pièces, puis, à égalité, le plus de dames.
   Les pièces prises sont retirées à la fin de la rafle et ne se sautent pas deux fois. Le pion qui arrive au bout devient dame et le coup s'arrête. */
const D={debut(){const b=Array(64).fill(0);for(let i=0;i<64;i++)if(((i>>3)+(i&7))%2===0){if(i<24)b[i]=-1;if(i>39)b[i]=1}return {b,t:1,h:0}},
 // coup = {c: [départ, étapes…, arrivée], x: [cases prises]}
 coups(p){const {b,t:s}=p,P=[];let max=0;
  const rafle=(i,q,c,x)=>{let suite=false;for(const R of RF[i]){const avant=R[0]<i;if(q===1&&avant!==(s>0))continue;let k=0;if(q===2)while(k<R.length&&!b[R[k]])k++;
    const v=R[k];if(v===undefined||b[v]*s>=0||x.includes(v))continue;for(let j=k+1;j<R.length&&!b[R[j]];j++){suite=true;rafle(R[j],q,c.concat(R[j]),x.concat(v));if(q===1)break}}
   if(!suite&&x.length){P.push({c,x});if(x.length>max)max=x.length}};
  for(let i=0;i<64;i++){const q=b[i]*s;if(q>0){b[i]=0;rafle(i,q,[i],[]);b[i]=q*s}}
  if(P.length){const M=P.filter(m=>m.x.length===max),d=m=>m.x.filter(i=>Math.abs(b[i])===2).length,md=Math.max(...M.map(d)),vus=new Set;
   return M.filter(m=>d(m)===md).filter(m=>{const k=m.c.join();return !vus.has(k)&&vus.add(k)})}
  const C=[];for(let i=0;i<64;i++){const q=b[i]*s;if(q>0)for(const R of RF[i]){if(q===1&&(R[0]<i)!==(s>0))continue;for(const j of R){if(b[j])break;C.push({c:[i,j],x:[]});if(q===1)break}}}return C},
 joue(p,m){const b=p.b.slice(),s=p.t,a=m.c[0],z=m.c[m.c.length-1],q=b[a];b[a]=0;for(const i of m.x)b[i]=0;b[z]=q===s&&(z>>3)===(s>0?0:7)?2*s:q;return {b,t:-s,h:m.x.length||q===s?0:p.h+1}},
 mat:()=>true,cle:p=>String.fromCharCode(...p.b.map(x=>x+3),p.t+2),id:m=>m.c.join()+'x'+m.x.join(),nulle:p=>p.h>=80,
 fin(p,cles){if(!p.b.some(q=>q*p.t>0))return {g:-p.t,m:'prises'};if(!D.coups(p).length)return {g:-p.t,m:'bloque'};if(p.h>=80)return {g:0,m:'quarante'};const k=D.cle(p);if(cles.filter(x=>x===k).length>2)return {g:0,m:'trois'};return null},
 note(p){let v=0,n=0,m=0;for(let i=0;i<64;i++){const q=p.b[i];if(!q)continue;const s=q>0?1:-1,l=s>0?7-(i>>3):i>>3,c=i&7;n++;m+=s*(q*s===2?3:1);v+=s*(q*s===2?330+(3-Math.abs(3.5-(i>>3)))*4+((i>>3)===c?25:0):100+l*4+(l===0?9:0)+(c>1&&c<6?3:0))}
  // En avance, simplifier est un avantage
  return (v+(n?m*24/n:0))*p.t},
 gain:(p,m)=>m.x.length*10+(p.b[m.c[0]]===p.t&&(m.c[m.c.length-1]>>3)===(p.t>0?0:7)?8:0),
 trie(p,M,mieux){const g=new Map(M.map(c=>[c,D.id(c)===mieux?1e6:D.gain(p,c)]));M.sort((x,y)=>g.get(y)-g.get(x))},
 force:(p,M)=>M[0].x.length>0,calme:p=>D.note(p)};
D.pense=(p,n,k)=>cherche(D,p,n,k);
G.PLATEAU={ec:E,da:D};
if(typeof WorkerGlobalScope!=='undefined'&&G instanceof WorkerGlobalScope)G.onmessage=e=>{const {n,jeu,p,niveau,cles}=e.data;G.postMessage({n,c:G.PLATEAU[jeu].pense(p,niveau,cles)})};
})(typeof self!=='undefined'?self:globalThis);
