/* Petits dessins partagés par les cours. Chaque fonction renvoie du HTML. */
const V=(()=>{
const svg=(w,h,d,l)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${l||'dessin'}" font-family="system-ui,sans-serif">${d}</svg>`;
const B='#1f4f86',C='#8fb6e0',O='#e2a92b',T='#1f2a25';
const objets=(e,n,par=5)=>{let r='';for(let i=0;i<n;i+=par)r+=`<div>${(e+' ').repeat(Math.min(par,n-i))}</div>`;return `<div style="letter-spacing:.08em">${r}</div>`};
/* boîtes de dix */
const dix=(n,m=0)=>{const t=n+m,k=Math.max(1,Math.ceil(t/10));let d='';for(let b=0;b<k;b++)for(let i=0;i<10;i++){const x=b*166+4+(i%5)*30,y=4+(i>4)*30,j=b*10+i;d+=`<rect x="${x}" y="${y}" width="30" height="30" fill="#fff" stroke="#8a7a4a" stroke-width="1.5"/>`+(j<t?`<circle cx="${x+15}" cy="${y+15}" r="10.5" fill="${j<n?B:O}"/>`:'')}return svg(k*166-8,68,d,'boîte de dix')};
/* matériel en base dix */
const blocs=n=>{const M=Math.floor(n/1000),c=Math.floor(n/100)%10,z=Math.floor(n/10)%10,u=n%10;let x=4,d='';
 for(let i=0;i<M;i++){d+=`<path d="M${x} 26l22-22h80v80l-22 22h-80zM${x} 26h80v80M${x+80} 26l22-22" fill="${C}" stroke="${B}" stroke-width="2"/><text x="${x+40}" y="74" font-size="20" font-weight="700" text-anchor="middle" fill="${B}">1000</text>`;x+=112}
 for(let i=0;i<c;i++){d+=`<rect x="${x}" y="6" width="100" height="100" fill="${C}" stroke="${B}"/>`;for(let k=1;k<10;k++)d+=`<path d="M${x+k*10} 6v100M${x} ${6+k*10}h100" stroke="${B}" stroke-width=".7"/>`;x+=c>3?34:108}
 if(c>3)x+=74;
 for(let i=0;i<z;i++){d+=`<rect x="${x}" y="6" width="12" height="100" fill="${C}" stroke="${B}"/>`;for(let k=1;k<10;k++)d+=`<path d="M${x} ${6+k*10}h12" stroke="${B}"/>`;x+=18}
 if(z)x+=8;for(let i=0;i<u;i++)d+=`<rect x="${x+(i%3)*18}" y="${92-Math.floor(i/3)*20}" width="13" height="13" fill="${O}" stroke="#8a5a10"/>`;
 return svg(x+(u?56:4),112,d,'blocs')};
/* droite numérique */
const droite=(a,b,pas=1,cache=[],etq=x=>x)=>{const n=Math.round((b-a)/pas),W=330,s=(W-40)/n;let d=`<path d="M6 30h${W-14}" stroke="${T}" stroke-width="2.5"/><path d="M${W-6} 30l-9-5v10z" fill="${T}"/>`;
 for(let i=0;i<=n;i++){const v=+(a+i*pas).toFixed(3),x=18+i*s,h=cache.includes(v);d+=`<path d="M${x} 22v16" stroke="${T}" stroke-width="2"/>`;const e=etq(v);if(h)d+=`<circle cx="${x}" cy="58" r="13" fill="${O}"/><text x="${x}" y="64" font-size="17" font-weight="700" text-anchor="middle">?</text>`;else if(e!=='')d+=`<text x="${x}" y="62" font-size="${n>11?12:16}" text-anchor="middle" fill="${T}">${e}</text>`}return svg(W,76,d,'droite numérique')};
const F={'carré':'<rect x="25" y="15" width="90" height="90"/>','rectangle':'<rect x="8" y="30" width="124" height="62"/>','triangle':'<path d="M70 12L126 104H14z"/>','cercle':'<circle cx="70" cy="60" r="47"/>','losange':'<path d="M70 6l40 54-40 54-40-54z"/>','pentagone':'<path d="M70 10l52 38-20 60H38L18 48z"/>','hexagone':'<path d="M42 12h56l28 48-28 48H42L14 60z"/>','trapèze':'<path d="M42 22h52l34 80H12z"/>','parallélogramme':'<path d="M42 26h90l-34 70H8z"/>'};
const figure=(n,c=C)=>svg(140,120,`<g fill="${c}" stroke="${B}" stroke-width="3" stroke-linejoin="round">${F[n]}</g>`,'figure');
const L=`fill="none" stroke="${B}" stroke-width="2.5" stroke-linejoin="round"`,P=`stroke-dasharray="5 5"`;
const S={'cube':`<path d="M20 45l24-26h62v62l-24 26z" fill="#c5daf0"/><path d="M20 45h62v62H20z" fill="${C}"/><path d="M20 45h62v62H20zM20 45l24-26h62v62l-24 26M82 45l24-26" ${L}/>`,
 'boule':`<defs><radialGradient id="bl" cx=".35" cy=".3"><stop offset="0" stop-color="#eaf3fc"/><stop offset="1" stop-color="${C}"/></radialGradient></defs><circle cx="66" cy="62" r="46" fill="url(#bl)" stroke="${B}" stroke-width="2.5"/>`,
 'cylindre':`<path d="M24 28v66c0 18 84 18 84 0V28" fill="${C}"/><ellipse cx="66" cy="28" rx="42" ry="14" fill="#c5daf0"/><path d="M24 28v66c0 18 84 18 84 0V28M24 28a42 14 0 1 0 84 0a42 14 0 1 0-84 0" ${L}/>`,
 'cône':`<path d="M66 8L22 96c0 16 88 16 88 0z" fill="${C}"/><path d="M66 8L22 96c0 16 88 16 88 0z" ${L}/><path d="M22 96c0-14 88-14 88 0" ${L} ${P}/>`,
 'pyramide':`<path d="M66 10L14 88l58 20 48-32z" fill="${C}"/><path d="M66 10L72 108l48-32z" fill="#c5daf0"/><path d="M66 10L14 88l58 20 48-32zM66 10l6 98" ${L}/><path d="M14 88l50-28 56 16M66 10l-2 50" ${L} ${P} stroke-width="1.5"/>`,
 'prisme':`<path d="M10 104l30-52 30 52z" fill="${C}"/><path d="M40 52l54-28 30 52-54 28z" fill="#c5daf0"/><path d="M10 104l30-52 30 52zM40 52l54-28 30 52-54 28" ${L}/>`};
const solide=n=>svg(132,120,S[n],'solide');
const horloge=(h,m=0)=>{let d=`<circle cx="75" cy="75" r="70" fill="#fff" stroke="${B}" stroke-width="5"/>`;for(let i=1;i<=12;i++){const a=i*Math.PI/6;d+=`<text x="${75+55*Math.sin(a)}" y="${81-55*Math.cos(a)}" font-size="16" font-weight="600" text-anchor="middle">${i}</text>`}for(let i=0;i<60;i++){const a=i*Math.PI/30,r=i%5?66:63;d+=`<path d="M${75+r*Math.sin(a)} ${75-r*Math.cos(a)}L${75+69*Math.sin(a)} ${75-69*Math.cos(a)}" stroke="${T}"/>`}
 const g=(a,l,w,c)=>`<path d="M75 75L${75+l*Math.sin(a)} ${75-l*Math.cos(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;return svg(150,150,d+g((h%12+m/60)*Math.PI/6,29,7,T)+g(m*Math.PI/30,46,4,'#b0402f')+`<circle cx="75" cy="75" r="5" fill="${T}"/>`,'horloge')};
/* diagramme à bandes : [[nom, nombre], …] */
const bandes=(l,max,pas=1,titre='')=>{max=max||Math.max(...l.map(x=>x[1]));const H=150,W=54+l.length*62,y=v=>24+H-v/max*H;let d=titre?`<text x="${W/2}" y="13" font-size="14" font-weight="700" text-anchor="middle">${titre}</text>`:'';for(let v=0;v<=max;v+=pas)d+=`<path d="M32 ${y(v)}H${W-4}" stroke="#d9cba0"/><text x="26" y="${y(v)+5}" font-size="13" text-anchor="end">${v}</text>`;
 l.forEach(([n,v],i)=>{d+=`<rect x="${44+i*62}" y="${y(v)}" width="40" height="${24+H-y(v)}" fill="${[B,O,'#3c8a62','#a8484e','#7a5aa0'][i%5]}"/><text x="${64+i*62}" y="${24+H+20}" font-size="${/^[a-zà-ÿ]/i.test(n)?13:22}" text-anchor="middle">${n}</text>`});return svg(W,24+H+32,d+`<path d="M32 24V${24+H}H${W-4}" fill="none" stroke="${T}" stroke-width="2"/>`,'diagramme à bandes')};
/* fraction n/d d'un rectangle ou d'un disque */
const frac=(n,d,rond)=>{if(rond){let p='';for(let i=0;i<d;i++){const a=i*2*Math.PI/d,b=(i+1)*2*Math.PI/d;p+=d===1?`<circle cx="62" cy="62" r="56" fill="${n?C:'#fff'}" stroke="${B}" stroke-width="2.5"/>`:`<path d="M62 62L${62+56*Math.sin(a)} ${62-56*Math.cos(a)}A56 56 0 ${b-a>Math.PI?1:0} 1 ${62+56*Math.sin(b)} ${62-56*Math.cos(b)}Z" fill="${i<n?C:'#fff'}" stroke="${B}" stroke-width="2.5"/>`}return svg(124,124,p,'fraction')}
 let r='';const w=240/d;for(let i=0;i<d;i++)r+=`<rect x="${4+i*w}" y="4" width="${w}" height="60" fill="${i<n?C:'#fff'}" stroke="${B}" stroke-width="2.5"/>`;return svg(248,68,r,'fraction')};
/* objet mesuré avec une règle en cm */
const regle=(n,max=10,a=0)=>{const s=30;let d=`<rect x="${12+a*s}" y="6" width="${n*s}" height="16" rx="5" fill="${O}" stroke="#8a5a10"/><rect x="2" y="30" width="${max*s+20}" height="38" rx="4" fill="#fff" stroke="${B}" stroke-width="2"/>`;for(let i=0;i<=max;i++){d+=`<path d="M${12+i*s} 30v13" stroke="${T}" stroke-width="2"/><text x="${12+i*s}" y="60" font-size="14" text-anchor="middle">${i}</text>`;if(i<max)for(let k=1;k<10;k++)d+=`<path d="M${12+i*s+k*s/10} 30v${k===5?9:6}" stroke="${T}" stroke-width=".7"/>`}return svg(max*s+24,72,d,'règle')};
const cubes=n=>{let d=`<rect x="4" y="4" width="${n*28}" height="15" rx="6" fill="${O}" stroke="#8a5a10"/>`;for(let i=0;i<n;i++)d+=`<rect x="${4+i*28}" y="28" width="28" height="28" fill="${C}" stroke="${B}" stroke-width="2"/>`;return svg(n*28+8,60,d,'cubes')};
const rangees=(e,r,c)=>`<div class="grille" style="grid-template-columns:repeat(${c},auto)">${(`<span>${e}</span>`).repeat(r*c)}</div>`;
const table=(l,tete=true)=>`<table>${l.map(r=>r.map(x=>String(x).replace(/(\d) (?=\d{3}|[$%])/g,'$1\u00a0'))).map((r,i)=>`<tr>${r.map(x=>tete&&!i?`<th>${x}</th>`:`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const fin=t=>String(t).replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const mot=t=>`<span class="mot">${fin(t)}</span>`,lire=t=>`<div class="lecture">${fin(t)}</div>`;
const NU=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'],ND=['','','vingt','trente','quarante','cinquante','soixante','soixante','quatre-vingt','quatre-vingt'];
/* nombre en toutes lettres, jusqu'à 999 999 */
const nom=n=>{if(n>=1000){const k=Math.floor(n/1000),r=n%1000;return (k>1?nom(k).replace(/(cent|vingt)s$/,'$1')+' ':'')+'mille'+(r?' '+nom(r):'')}if(n>=100){const c=Math.floor(n/100),r=n%100;return (c>1?NU[c]+' ':'')+(c>1&&!r?'cents':'cent')+(r?' '+nom(r):'')}if(n<20)return NU[n];const d=Math.floor(n/10),u=n%10;if(d===7||d===9)return ND[d]+(n===71?' et ':'-')+NU[10+u];if(!u)return ND[d]+(d===8?'s':'');return ND[d]+(u===1&&d<8?' et un':'-'+NU[u])};
/* opération posée, chiffres alignés */
const pose=(a,b,o,r='')=>{const w=Math.max(...[a,b,r].map(x=>String(x).length));return `<div style="display:inline-block;font:700 32px/1.3 ui-monospace,Menlo,Consolas,monospace;text-align:right;white-space:pre">  ${String(a).padStart(w)}\n${o} ${String(b).padStart(w)}<div style="border-top:3px solid #1f2a25">${r===''?'&nbsp;':String(r).padStart(w)}</div></div>`};
const uniq=(l,r)=>[...new Set(l)].filter(x=>x!==r&&x>=0).slice(0,3);
/* 4235 → 4 235 */
const nb=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
const fr=(n,d)=>`<span class="fr"><span>${n}</span><span>${d}</span></span>`;
/* quadrillage : f(x,y) donne la couleur d'une case ; axe = colonne de la ligne rouge ; noms = lettres et chiffres */
const cases=(w,h,f,{c=32,axe=0,noms=false}={})=>{const g=noms?24:4;let d='';for(let y=0;y<h;y++)for(let x=0;x<w;x++)d+=`<rect x="${g+x*c}" y="${g+y*c}" width="${c}" height="${c}" fill="${f(x,y)||'#fff'}" stroke="${B}" stroke-width="1.2"/>`;
 if(noms){for(let x=0;x<w;x++)d+=`<text x="${g+x*c+c/2}" y="17" font-size="15" text-anchor="middle">${'ABCDEFGHIJ'[x]}</text>`;for(let y=0;y<h;y++)d+=`<text x="12" y="${g+y*c+c/2+5}" font-size="15" text-anchor="middle">${y+1}</text>`}
 if(axe)d+=`<path d="M${g+axe*c} ${g-4}v${h*c+8}" stroke="#c0392b" stroke-width="4"/>`;return svg(g+w*c+4,g+h*c+6,d,'quadrillage')};
/* plan cartésien : points {A:[x,y]} */
const repere=(pts,w=6,h=5)=>{const c=38,X=x=>28+x*c,Y=y=>14+(h-y)*c;let d='';for(let x=0;x<=w;x++)d+=`<path d="M${X(x)} ${Y(0)}V${Y(h)}" stroke="${x?'#c9b98a':T}" stroke-width="${x?1:2.5}"/><text x="${X(x)}" y="${Y(0)+20}" font-size="15" text-anchor="middle">${x}</text>`;
 for(let y=0;y<=h;y++)d+=`<path d="M${X(0)} ${Y(y)}H${X(w)}" stroke="${y?'#c9b98a':T}" stroke-width="${y?1:2.5}"/>`+(y?`<text x="14" y="${Y(y)+5}" font-size="15" text-anchor="middle">${y}</text>`:'');
 for(const k in pts){const [x,y]=pts[k];d+=`<circle cx="${X(x)}" cy="${Y(y)}" r="6.5" fill="#c0392b"/><text x="${X(x)+15}" y="${Y(y)-8}" font-size="18" font-weight="700" text-anchor="middle" fill="${B}">${k}</text>`}return svg(X(w)+26,Y(0)+28,d,'plan cartésien')};
const angle=(a,rot=0,car=false)=>{const p=(t,l)=>{t=(t+rot)*Math.PI/180;return `${(80+l*Math.cos(t)).toFixed(1)} ${(80-l*Math.sin(t)).toFixed(1)}`};return svg(160,160,`<path d="M${p(0,72)}L80 80L${p(a,72)}" fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`+(car?`<path d="M${p(0,18)}L${p(45,25.5)}L${p(90,18)}" fill="none" stroke="#c0392b" stroke-width="2.5"/>`:`<path d="M${p(0,24)}A24 24 0 0 0 ${p(a,24)}" fill="none" stroke="#c0392b" stroke-width="2.5"/>`),'angle')};
/* réponse et mauvais choix numériques, avec l'espace des milliers */
const choix=(r,l)=>({r:nb(r),c:uniq(l,r).map(nb)});
const rect=(a,b,u='cm',ec=22)=>{const w=a*ec,h=b*ec;return svg(w+92,h+38,`<rect x="8" y="26" width="${w}" height="${h}" fill="${C}" stroke="${B}" stroke-width="3"/><text x="${8+w/2}" y="18" font-size="16" font-weight="700" text-anchor="middle">${a} ${u}</text><text x="${16+w}" y="${32+h/2}" font-size="16" font-weight="700">${b} ${u}</text>`,'rectangle')};
/* diagramme à ligne brisée : [[nom, nombre], …] */
const ligne=(l,max,pas=1,titre='')=>{const H=150,p=52,W=56+l.length*p,y=v=>24+H-v/max*H,x=i=>58+i*p;let d=titre?`<text x="${W/2}" y="13" font-size="14" font-weight="700" text-anchor="middle">${titre}</text>`:'';for(let v=0;v<=max;v+=pas)d+=`<path d="M36 ${y(v)}H${W-4}" stroke="#d9cba0"/><text x="30" y="${y(v)+5}" font-size="13" text-anchor="end">${v}</text>`;
 d+=`<path d="M${l.map((a,i)=>x(i)+' '+y(a[1])).join('L')}" fill="none" stroke="${B}" stroke-width="3"/>`+l.map((a,i)=>`<circle cx="${x(i)}" cy="${y(a[1])}" r="5" fill="#c0392b"/><text x="${x(i)}" y="${24+H+19}" font-size="13" text-anchor="middle">${a[0]}</text>`).join('');return svg(W,24+H+28,d+`<path d="M36 24V${24+H}H${W-4}" fill="none" stroke="${T}" stroke-width="2"/>`,'diagramme à ligne brisée')};
/* nombre à virgule : dec(3.5,2) → 3,50 */
const dec=(x,k)=>{const [a,b]=(k===undefined?String(+x.toFixed(6)):x.toFixed(k)).replace('-','−').split('.');return a.replace(/\B(?=(\d{3})+$)/g,'\u00a0')+(b?','+b:'')};
/* choix de nombres à virgule */
const choixd=(r,l,k)=>({r:dec(r,k),c:[...new Set(l.map(x=>dec(x,k)))].filter(x=>x!==dec(r,k)).slice(0,3)});
/* plan à quatre quadrants, de −n à n ; poly : listes de points à relier */
const plan4=(pts,n=5,poly=[])=>{const c=150/n,X=x=>160+x*c,Y=y=>160-y*c;let d='';for(let k=-n;k<=n;k++)d+=`<path d="M${X(k)} 10V310M10 ${Y(k)}H310" stroke="${k?'#dccfa6':T}" stroke-width="${k?1:2.5}"/>`+(k&&(n<7||k%2===0)?`<text x="${X(k)}" y="${Y(0)+16}" font-size="12" text-anchor="middle">${k<0?'−'+-k:k}</text><text x="${X(0)-6}" y="${Y(k)+4}" font-size="12" text-anchor="end">${k<0?'−'+-k:k}</text>`:'');
 poly.forEach((p,i)=>d+=`<path d="M${p.map(a=>X(a[0])+' '+Y(a[1])).join('L')}Z" fill="${[C,O][i%2]}" fill-opacity=".7" stroke="${B}" stroke-width="2"/>`);
 for(const k in pts){const [x,y]=pts[k];d+=`<circle cx="${X(x)}" cy="${Y(y)}" r="5.5" fill="#c0392b"/><text x="${X(x)+13}" y="${Y(y)-8}" font-size="17" font-weight="700" text-anchor="middle" fill="${B}">${k}</text>`}return svg(320,320,d,'plan cartésien')};
/* diagramme circulaire : [[nom, pourcentage], …] */
const camembert=l=>{let a=0,d='',lg='';l.forEach(([n,p],i)=>{const b=a+p/50*Math.PI,q=t=>`${(75+66*Math.sin(t)).toFixed(1)} ${(75-66*Math.cos(t)).toFixed(1)}`,k=[B,O,'#3c8a62','#a8484e','#7a5aa0'][i%5];d+=`<path d="M75 75L${q(a)}A66 66 0 ${p>50?1:0} 1 ${q(b)}Z" fill="${k}" stroke="#fff" stroke-width="2"/>`;lg+=`<rect x="160" y="${16+i*30}" width="16" height="16" fill="${k}"/><text x="183" y="${29+i*30}" font-size="15">${n}</text>`;a=b});return svg(300,150,d+lg,'diagramme circulaire')};
return {plan4,camembert,choix,choixd,dec,rect,ligne,nom,pose,uniq,nb,fr,cases,repere,angle,svg,objets,dix,blocs,droite,figure,solide,horloge,bandes,frac,regle,cubes,rangees,table,mot,lire,FIG:Object.keys(F),SOL:Object.keys(S),B,C,O,T}})();
/* Hasard */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),UN=l=>l[R(0,l.length-1)],MEL=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=R(0,i);[l[i],l[j]]=[l[j],l[i]]}return l};
/* trois mauvaises réponses proches d'un nombre */
const PRES=(r,e=3,min=0,n=3)=>{const s=new Set();let k=0;while(s.size<n&&k++<200){const x=r+R(-e-Math.floor(k/40),e+Math.floor(k/40));if(x!==r&&x>=min)s.add(x)}return [...s]};
/* Aides des cours de français : phrases à compléter, à observer, textes à lire, conjugaison */
const FR=(()=>{const trou=(q,l)=>l.map(([p,r,...c])=>{let x='';if(c[c.length-1]&&typeof c[c.length-1]==='object')x=c.pop().x+' ';return [q,r,...c,{v:V.mot(p.replace(/… ?,/g,'…,').replace(/… ?\.(?!\.)/g,'…\u00a0.')),d:q+' '+p,x:x+(n=>n>2?r.split(', ').reduce((t,z)=>t.replace('…','**'+z+'**'),p):p.replace('…','**'+r+'**'))(p.split('…').length).replace(/\*\* (?=[.,])/g,'**')}]});
const lecture=(t,...q)=>q.map(([a,...r])=>[a,...r,{v:V.lire(t.replace(/\*\*(.+?)\*\*/,'<b>$1</b>')),d:a}]);
const dans=(q,l)=>l.map(([p,r,...c])=>[q,r,...c,{v:V.mot(p),d:q+' '+p}]);

/* mots entre ** en couleur ; vue : une question posée sur chaque phrase */
const enc=t=>t.replace(/\*\*(.+?)\*\*/g,'<b style="color:#c9961c">$1</b>');
const vue=(q,l)=>l.map(([p,...r])=>{const y=typeof r[r.length-1]==='object'?r.pop():{};return [q,...r,{v:V.mot(enc(p)),d:q+' '+p.replace(/\*\*/g,''),...y}]});
/* irréguliers : présent, radical de l'imparfait, du futur, participe passé, du subjonctif (je / nous), avec être */
const I={'être':['suis es est sommes êtes sont','ét','ser','été'],avoir:['ai as a avons avez ont','av','aur','eu'],aller:['vais vas va allons allez vont','all','ir','allé',1],faire:['fais fais fait faisons faites font','fais','fer','fait'],dire:['dis dis dit disons dites disent','dis','dir','dit'],prendre:['prends prends prend prenons prenez prennent','pren','prendr','pris'],venir:['viens viens vient venons venez viennent','ven','viendr','venu',1],voir:['vois vois voit voyons voyez voient','voy','verr','vu'],pouvoir:['peux peux peut pouvons pouvez peuvent','pouv','pourr','pu'],vouloir:['veux veux veut voulons voulez veulent','voul','voudr','voulu'],devoir:['dois dois doit devons devez doivent','dev','devr','dû'],savoir:['sais sais sait savons savez savent','sav','saur','su'],mettre:['mets mets met mettons mettez mettent','mett','mettr','mis'],partir:['pars pars part partons partez partent','part','partir','parti',1]};
const SJ={'être':'sois sois soit soyons soyez soient',avoir:'aie aies ait ayons ayez aient',aller:'aille ailles aille allions alliez aillent',faire:'fasse fasses fasse fassions fassiez fassent',pouvoir:'puisse puisses puisse puissions puissiez puissent',savoir:'sache saches sache sachions sachiez sachent',vouloir:'veuille veuilles veuille voulions vouliez veuillent'};
const PS={'être':'fu',avoir:'eu',faire:'fi',dire:'di',prendre:'pri',venir:'vin',voir:'vi',pouvoir:'pu',vouloir:'voulu',devoir:'du',savoir:'su',mettre:'mi',partir:'parti'};
const col=(r,t)=>/^[aoâ]/.test(t)?r.replace(/g$/,'ge').replace(/c$/,'ç')+t:r+t;
/* six personnes : je, tu, il, nous, vous, ils */
const conj=(v,t)=>{const i=I[v],er=!i&&v.endsWith('er'),r=v.slice(0,-2),ai=['ais','ais','ait','ions','iez','aient'],pr=i?i[0].split(' '):(er?['e','es','e','ons','ez','ent']:['is','is','it','issons','issez','issent']).map(e=>col(r,e));
 if(t==='présent')return pr;if(t==='imparfait')return ai.map(e=>col(i?i[1]:er?r:r+'iss',e));const f=i?i[2]:v;
 if(t==='futur simple')return ['ai','as','a','ons','ez','ont'].map(e=>f+e);if(t==='conditionnel présent')return ai.map(e=>f+e);if(t==='futur proche')return conj('aller','présent').map(a=>a+' '+v);
 const pp=i?i[3]:er?r+'é':r+'i',ac=k=>pp+(i&&i[4]&&k>2?'s':'');
 if(t==='passé composé')return conj(i&&i[4]?'être':'avoir','présent').map((a,k)=>a+' '+ac(k));if(t==='plus-que-parfait')return conj(i&&i[4]?'être':'avoir','imparfait').map((a,k)=>a+' '+ac(k));
 if(t==='subjonctif présent')return SJ[v]?SJ[v].split(' '):['e','es','e'].map(e=>pr[5].slice(0,-3)+e).concat(conj(v,'imparfait').slice(3,5),pr[5]);
 if(t==='passé simple')return er||v==='aller'?['ai','as','a','âmes','âtes','èrent'].map(e=>col(r,e)):(b=>v==='venir'?['vins','vins','vint','vînmes','vîntes','vinrent']:[b+'s',b+'s',b+'t',b.slice(0,-1)+(b.endsWith('i')?'îmes':'ûmes'),b.slice(0,-1)+(b.endsWith('i')?'îtes':'ûtes'),b+'rent'])(i?PS[v]:r+'i')};
const etreV=v=>!!(I[v]&&I[v][4]);
/* question de conjugaison ; per : personnes permises ; autres : temps qui servent de pièges */
const verbe=(vs,t,autres=[],per=[0,1,2,3,4,5])=>{const v=UN(vs),comp=/composé|parfait$/.test(t)&&t!=='imparfait'&&etreV(v),k=UN(comp?[2,5]:per),f=conj(v,t),r=f[k],que=t.startsWith('subj'),p=['je','tu',comp?'il':UN(['il','elle','on']),'nous','vous',comp?'ils':UN(['ils','elles'])][k],
 pre=que?(k===0||k===1||k===3||k===4?'Il faut que '+p:'Il faut qu’'+p):p[0].toUpperCase()+p.slice(1),dev=k===0&&/^[aeiouêéh]/.test(r)?pre.slice(0,-1)+'’':pre+' ',c=[...new Set([...MEL(autres).map(a=>conj(v,a)[k]),...MEL(f)])].filter(x=>x!==r).slice(0,3);
 return {q:`Conjugue le verbe ${v} : ${t}.`,v:V.mot(dev+'…'),r,c,x:`On écrit « ${dev}**${r}** ».`}};
const tableau=(...l)=>{const P=['je','tu','il','nous','vous','ils'];return V.table([l.map(x=>new Set(l.map(y=>y[0])).size<l.length?`${x[0]}<br>${x[1]}`:x[0]),...P.map((p,k)=>l.map(([v,t])=>{const f=conj(v,t)[k];return !k&&/^[aeiouêéh]/.test(f)?'j’'+f:p+' '+f}))])};
return {enc,vue,trou,dans,lecture,conj,verbe,tableau}})();
