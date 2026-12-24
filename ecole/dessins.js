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
const table=(l,tete=true)=>`<table>${l.map((r,i)=>`<tr>${r.map(x=>tete&&!i?`<th>${x}</th>`:`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const fin=t=>String(t).replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const mot=t=>`<span class="mot">${fin(t)}</span>`,lire=t=>`<div class="lecture">${fin(t)}</div>`;
return {svg,objets,dix,blocs,droite,figure,solide,horloge,bandes,frac,regle,cubes,rangees,table,mot,lire,FIG:Object.keys(F),SOL:Object.keys(S),B,C,O,T}})();
/* Hasard */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),UN=l=>l[R(0,l.length-1)],MEL=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=R(0,i);[l[i],l[j]]=[l[j],l[i]]}return l};
/* trois mauvaises réponses proches d'un nombre */
const PRES=(r,e=3,min=0,n=3)=>{const s=new Set();let k=0;while(s.size<n&&k++<200){const x=r+R(-e-Math.floor(k/40),e+Math.floor(k/40));if(x!==r&&x>=min)s.add(x)}return [...s]};
