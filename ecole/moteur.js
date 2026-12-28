/* L'école de Misbah : moteur des cours.
   Un cours : COURS('maths-1',{auto:true, lecons:[{id,g:groupe,t:titre,i:signe,e:[[texte,dessin],…],q:banque ou fonction}]}).
   Une question : ['Question','bonne réponse','mauvaise',…,{x:explication,v:dessin}] ou {q,v,r,c:[mauvaises],x} ;
   {q,r,p:true} : réponse tapée au pavé ; {q,o:[…]} : à remettre dans l'ordre. Texte : **gras**, {3/4} pour une fraction, « _ _ » pour un trou.
   l:'en' sur une leçon : la voix lit en anglais. Progrès dans localStorage « zgenda-ecole ». */
const LIV={};const COURS=(id,o)=>{LIV[id]=o};
(()=>{const $=i=>document.getElementById(i),N=8,CLE='zgenda-ecole',pg=$('page');
let P={};try{P=JSON.parse(localStorage.getItem(CLE))||{}}catch(e){}
const garde=()=>{try{localStorage.setItem(CLE,JSON.stringify(P))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const T=s=>esc(String(s).replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/ ([×÷]) /g,'\u00a0$1\u00a0').replace(/ ([=+−]) (?=[\d{?])/g,' $1\u00a0').replace(/(^|\s)-(?=[a-zà-ÿ])/g,'$1\u2011').replace(/(\d) (?=\d{3}(?!\d)|[$%])/g,'$1\u00a0').replace(/\((−?\d+), (−?\d+)\)/g,'($1,\u00a0$2)')).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\{([^{}\/]+)\/([^{}\/]+)\}/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
/* Voix */
const dans=parent!==window;let hote=null;try{if(parent!==window&&parent.__dire)hote=parent}catch(e){}
const nat=!!(hote&&hote.Capacitor&&hote.Capacitor.isNativePlatform&&hote.Capacitor.isNativePlatform()),web='speechSynthesis' in window;
const oral=(s,en)=>{s=String(s).replace(/\*\*/g,'').replace(/<[^>]+>/g,' ').replace(/\{([^{}\/]+)\/([^{}\/]+)\}/g,en?'$1 over $2':'$1 sur $2').replace(/(_ ?)+/g,' … ').replace(/[\p{Extended_Pictographic}\u200d\ufe0f]/gu,' ');
 if(!en)s=s.replace(/(\d)\s(?=\d{3}\b)/g,'$1').replace(/\s[−-]\s(?=[\d…?(])/g,' moins ').replace(/−(?=\d)/g,'moins ').replace(/\s\+\s/g,' plus ').replace(/×/g,' fois ').replace(/÷/g,' divisé par ').replace(/\s=\s/g,' égale ').replace(/\s<\s/g,' est plus petit que ').replace(/\s>\s/g,' est plus grand que ').replace(/²/g,' au carré').replace(/³/g,' au cube').replace(/√/g,'racine carrée de ').replace(/\bcm\b/g,'centimètres');
 return s.replace(/\s+/g,' ').trim()};
let tour=0;
const tais=()=>{tour++;try{if(nat)hote.__sayStop();else if(web)speechSynthesis.cancel()}catch(e){}};
function dis(t,l){tais();const en=l==='en',s=oral(t,en),k=tour;if(!s)return;const b=en?'en-CA':'fr-CA';
 try{if(nat)return void hote.__dire(s,en?'en-US':'fr-FR');if(!web)return;setTimeout(()=>{if(k!==tour)return;const u=new SpeechSynthesisUtterance(s),v=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith(b.slice(0,2)));u.lang=b;u.rate=.88;const x=v.find(v=>v.lang.replace('_','-')===b)||v[0];if(x)u.voice=x;speechSynthesis.speak(u)},60)}catch(e){}}
const muet=()=>P.muet===1;
const lirait=()=>!muet()&&(P.muet===0||(cours&&cours.auto));
/* Son activé : lecture automatique pour les petits ; plus tard, seulement au bouton */
const peintSon=()=>{$('son').textContent=lirait()?'🔊':'🔇';$('son').setAttribute('aria-label',lirait()?'Couper la lecture automatique':'Lire à voix haute');$('son').setAttribute('aria-pressed',lirait())};
$('son').onclick=()=>{P.muet=lirait()?1:0;garde();peintSon();if(muet())tais();else if(redis)redis()};
let redis=null,cours=null,cid='',an=null;
const auto=()=>{if(redis&&lirait())redis()};
/* Vues */
let retour=null;
const etoile=on=>`<svg viewBox="0 0 24 24" class="${on?'on':'off'}" aria-hidden="true"><path d="M12 1.5l3.1 3h4.4v4.4l3 3.1-3 3.1v4.4h-4.4l-3.1 3-3.1-3H4.5v-4.4l-3-3.1 3-3.1V4.5h4.4z"/></svg>`;
const etoiles=(n,g)=>`<span class="et${g?' gr':''}" role="img" aria-label="${n} étoile${n>1?'s':''} sur 3">${[0,1,2].map(i=>etoile(i<n)).join('')}</span>`;
function vue(titre,html,ret,cl){tais();redis=null;$('titre').textContent=titre.replace(/(^|\s)-(?=[a-zà-ÿ])/g,'$1\u2011');document.title=titre+' – L’école de Misbah';retour=ret;$('ret').hidden=!ret&&!dans;$('ret').setAttribute('aria-label',ret?'Retour':'Retour à la bibliothèque');pg.innerHTML=`<div class="c ${cl||''}">${html}</div>`;pg.scrollTop=0;$('son').hidden=!cours;peintSon();return pg.firstChild}
const adr=h=>{try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(e){}};
function accueil(){cours=null;an=null;adr('');const g=[...new Set(ANNEES.map(a=>a.g))];
 vue('L’école de Misbah',g.map(x=>`<h2>${x}</h2><div class="annees">${ANNEES.filter(a=>a.g===x).map(a=>`<button type="button" data-a="${a.id}"><b>${T(a.n)}</b><span>${x==='Primaire'?'année':'secondaire'}</span></button>`).join('')}</div>`).join('')+(ANNEES.length<10?'<p class="petit" style="margin-top:14px">Les autres années arrivent bientôt.</p>':'')+pied(),null);
 pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>annee(b.dataset.a))}
const pied=()=>`<div class="bas petit"><b>Pour les parents.</b> Les leçons suivent les notions enseignées au Québec, sans remplacer l’école. Elles ont été écrites pour Misbah et n’ont pas encore été relues par un enseignant. Les étoiles restent sur cet appareil.</div>`;
const mat=id=>MAT[id.split('-')[0]];
const total=id=>Object.values(P[id]||{}).reduce((a,b)=>a+b,0);
function annee(id){an=ANNEES.find(a=>a.id===id);if(!an)return accueil();cours=null;adr(id);
 vue(an.t,an.c.map(c=>`<button type="button" class="mat" style="--m:${mat(c).m}" data-c="${c}"><i aria-hidden="true">${mat(c).i}</i><div><b>${mat(c).t}</b><span class="petit">${total(c)?`${total(c)} étoile${total(c)>1?'s':''} gagnée${total(c)>1?'s':''}`:'Leçons et exercices'}</span></div></button>`).join('')+(an.s?`<button type="button" class="mat" style="--m:#8a5a10" data-c1><i aria-hidden="true">C1</i><div><b>Situations d’apprentissage</b><span class="petit">Résoudre une situation-problème : versions élève et enseignant</span></div></button>`:'')+pied(),accueil);const c1=pg.querySelector('[data-c1]');if(c1)c1.onclick=()=>situations(an.s);
 pg.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>ouvre(b.dataset.c))}
const charge=id=>LIV[id]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=id+'.js';s.onload=ok;s.onerror=no;document.head.append(s)});
async function ouvre(id){try{await charge(id)}catch(e){return void vue('Cours','<p>Ce cours n’a pas pu s’ouvrir. Connectez-vous à Internet, puis réessayez.</p>',()=>annee(an.id))}
 an=ANNEES.find(a=>a.c.includes(id));cid=id;cours=LIV[id];document.documentElement.style.setProperty('--m',mat(id).m);liste()}
function liste(){adr(cid);let g='',n=0;const s=P[cid]||{};
 const d=vue(`${mat(cid).t}, ${an.t}`,cours.lecons.map((l,i)=>(l.g!==g?`<h2>${g=l.g}</h2>`:'')+`<button type="button" class="lec" data-l="${i}"><i aria-hidden="true">${l.i}</i><span>${T(l.t)}</span>${etoiles(s[l.id]||0)}</button>`).join('')+`<button type="button" class="go b" data-r>Révision : un peu de tout</button>`,()=>annee(an.id));
 d.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>lecon(+b.dataset.l));d.querySelector('[data-r]').onclick=()=>quiz(null)}
/* Situations-problèmes (compétence 1) : version élève et version enseignant, à l'écran ou sur papier (window.print) */
const bloc=x=>Array.isArray(x)?`<ul>${x.map(y=>`<li>${T(y)}</li>`).join('')}</ul>`:x[0]==='<'?x[1]==='d'?x:`<div class="vis">${x}</div>`:x.split('\n').map(y=>`<p>${T(y)}</p>`).join('');
const blocs=l=>l.map(([t,...b])=>`<h3>${T(t)}</h3>${b.map(bloc).join('')}`).join('');
const NIV=['A','B','C','D','E'],CRI=[['Compréhension de la situation-problème',[40,32,24,16,8],['Toutes les étapes ; toutes les données et contraintes sont prises en compte','Les principales étapes ; la plupart des contraintes','Les principales étapes ; certaines contraintes','Quelques étapes ; peu de contraintes','Des étapes commencées, sans tri des données']],['Mobilisation des concepts et processus',[40,32,24,16,8],['Bons concepts ; solution exacte ou erreurs mineures rares','La plupart des concepts ; quelques erreurs mineures','Principaux concepts ; quelques erreurs importantes','Démarche partielle, avec des erreurs importantes','Concepts qui ne conviennent pas ; plusieurs erreurs']],['Explicitation de la solution',[20,16,12,8,4],['Traces claires, complètes et structurées','Traces claires ; certaines étapes sont implicites','Traces incomplètes ou peu organisées','Traces confuses, éléments isolés','Très peu de traces']]];
const grilleC1=()=>`<h3>Grille d’évaluation, sur 100</h3>${CRI.map(([c,p,d])=>`<table class="gc"><tr><th colspan="2">${c}</th></tr>${d.map((x,i)=>`<tr><td><b>${NIV[i]}</b> ${p[i]}</td><td>${T(x)}</td></tr>`).join('')}</table>`).join('')}`;
const ficheE=(s,n,cah)=>`<h2>${s.i} ${n}. ${T(s.t)}</h2>${cah?'<p class="nomd">Nom : ______________________________ &nbsp; Date : ______________</p>':''}<p>${T(s.mise)}</p><h2 class="t2">Document de référence</h2>${blocs(s.ref)}<h2 class="t2">Ta tâche</h2><p>Remets :</p>${bloc(s.dem)}<p>Laisse des traces claires de tous tes calculs.</p>${cah?`<h2 class="t2 saut">Cahier de l’élève</h2>${s.cahier.map(([t,x])=>`<section><h3>${T(t)}</h3>${typeof x==='number'?'<div class="lg"></div>'.repeat(x):`<div class="vis">${x}</div>`}</section>`).join('')}`:''}`;
const ficheP=(s,n)=>`<h2>${s.i} ${n}. ${T(s.t)}</h2><p class="petit">Version enseignant</p><h3>Déroulement</h3>${bloc(['Préparation : lire la situation avec le groupe et expliquer les mots difficiles, sans donner de démarche.','Réalisation : 2 heures, plus 30 minutes au besoin, en travail individuel.','Matériel : calculatrice, règle, matériel de manipulation et aide-mémoire écrit à la main.'])}<h3>Notions mobilisées</h3>${bloc(s.nt)}<h2 class="t2">Solution</h2>${blocs(s.cor)}<h3>Autres solutions acceptées</h3>${bloc(s.acc)}<h3>Erreurs fréquentes</h3>${bloc(s.er)}<h3>Questions pour relancer l’élève</h3>${bloc(s.rl)}<div class="page">${grilleC1()}<p class="petit">Grille résumée d’après les critères et les points du ministère de l’Éducation du Québec. Situation écrite pour Misbah : ce n’est pas une épreuve officielle et aucun enseignant ne l’a encore relue.</p></div>`;
async function situations(id){try{await charge(id)}catch(e){return void vue('Situations','<p>Cette page n’a pas pu s’ouvrir. Connectez-vous à Internet, puis réessayez.</p>',()=>annee(an.id))}
 cours=null;adr(id);const d=vue('Situations d’apprentissage, '+an.t,`<p>Dix situations-problèmes pour préparer l’épreuve de fin d’année en maths. Chacune demande jusqu’à 2 heures, avec une calculatrice, une règle et du papier.</p>${LIV[id].sit.map((s,i)=>`<button type="button" class="lec" data-l="${i}"><i aria-hidden="true">${s.i}</i><span>${i+1}. ${T(s.t)}</span></button>`).join('')}`+pied(),()=>annee(an.id));
 d.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>situation(id,+b.dataset.l))}
function situation(id,i,prof){const s=LIV[id].sit[i];adr(id+'/'+s.id+(prof?'/prof':''));
 const d=vue(s.t,`<div class="ong ecran"><button type="button" aria-pressed="${!prof}" data-v="0">Élève</button><button type="button" aria-pressed="${!!prof}" data-v="1">Enseignant</button></div><div class="fiche">${prof?ficheP(s,i+1):`<div class="ecran">${ficheE(s,i+1)}</div><div class="papier">${ficheE(s,i+1,true)}</div>`}</div><div class="ecran">${prof?'':`<h2 class="t2">Je vérifie mes résultats</h2><p>Finis d’abord ton travail sur papier. Écris ensuite tes réponses.</p>${s.rep.map(([l,,u],k)=>`<label class="rv"><span>${T(l)}</span><input inputmode="decimal" autocomplete="off" data-r="${k}"><em>${u}</em></label>`).join('')}<button type="button" class="go" data-ok>Vérifier</button><p id="av" aria-live="polite"></p>`}${nat?'':'<button type="button" class="go b" data-p>Imprimer</button>'}</div>`,()=>situations(id));
 d.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>situation(id,i,b.dataset.v==='1'));const p=d.querySelector('[data-p]');if(p)p.onclick=()=>print();
 const ok=d.querySelector('[data-ok]'),sz=x=>{x=x.replace(/[\s\u00a0$]/g,'').replace('.',',');return /,/.test(x)?x.replace(/,?0+$/,''):x};
 if(ok)ok.onclick=()=>{let n=0;d.querySelectorAll('[data-r]').forEach(e=>{const j=sz(e.value)===sz(s.rep[e.dataset.r][1]);n+=j;e.className=e.value.trim()?j?'bon':'faux':'';e.setAttribute('aria-invalid',!!e.value.trim()&&!j)});d.querySelector('#av').textContent=n===s.rep.length?'Bravo ! Tous ces résultats sont exacts.':`${n} résultat${n>1?'s':''} exact${n>1?'s':''} sur ${s.rep.length}. Reprends tes calculs pour les autres.`}}
/* Explication */
function lecon(i,k=0){const l=cours.lecons[i],[t,v]=l.e[k],der=k===l.e.length-1;adr(cid+'/'+l.id);
 const d=vue(l.t,`<div class="ex"><div class="vis">${v||''}</div><p class="txt">${T(t)}</p></div><div class="bas"><div class="pts" aria-hidden="true">${l.e.map((_,j)=>`<i class="${j<=k?'on':''}"></i>`).join('')}</div><button type="button" class="go" data-s>${der?'Je m’exerce':'Suite'}</button>${der?'':'<button type="button" class="go b" data-x>Passer aux exercices</button>'}</div>`,()=>k?lecon(i,k-1):liste());
 d.querySelector('[data-s]').onclick=()=>der?quiz(i):lecon(i,k+1);const x=d.querySelector('[data-x]');if(x)x.onclick=()=>quiz(i);
 redis=()=>dis(t,l.l);auto()}
/* Exercices */
const norme=q=>{if(!Array.isArray(q))return q;const o=typeof q[q.length-1]==='object'?q[q.length-1]:{},r=q.filter(x=>typeof x!=='object').map(String);return {q:r[0],r:r[1],c:r.slice(2),...o}};
function tire(l,n){if(Array.isArray(l.q))return MEL(l.q).slice(0,n).map(norme).map(q=>({...q,l:q.l||l.l}));
 const s=new Set(),o=[];for(let k=0;o.length<n&&k<300;k++){const q=norme(l.q(o.length)),c=q.q+(q.v||'')+q.r+(q.o||'');if(s.has(c)&&k<250)continue;s.add(c);o.push({...q,l:q.l||l.l})}return o}
function quiz(i){const l=i===null?null:cours.lecons[i],qs=l?tire(l,N):MEL(MEL(cours.lecons).slice(0,10).map(l=>tire(l,1)[0]));let k=0,bons=0;
 const pose=()=>{const q=qs[k];let rates=0,fini=false;
  const d=vue(l?l.t:'Révision',`<div class="barre" role="progressbar" aria-valuemin="0" aria-valuemax="${qs.length}" aria-valuenow="${k}"><i style="width:${k/qs.length*100}%"></i></div><div class="vis">${q.v||''}</div><p class="qu">${T(q.q)}</p><div id="z"></div><div id="av" aria-live="polite"></div>`,()=>liste()),z=d.querySelector('#z'),av=d.querySelector('#av');
  const suite=ok=>{fini=true;if(ok&&!rates)bons++;const m=ok?rates?'Oui, c’est ça.':UN(['Bravo !','Très bien !','Exact !','Bien joué !']):'La bonne réponse : '+(q.o?q.o.join(q.sep||' '):q.r);
   av.innerHTML=`<div class="avis${ok?' bien':''}"><b>${T(m)}</b>${q.x?`<p>${T(q.x)}</p>`:''}<button type="button" class="go">${k<qs.length-1?'Continuer':'Voir mes étoiles'}</button></div>`;
   const b=av.querySelector('.go');b.onclick=()=>{k++;k<qs.length?pose():bilan()};b.focus({preventScroll:true});av.scrollIntoView({block:'end'});if(lirait()&&q.l!=='en')dis(m+' '+(ok&&!rates?'':q.x||''))};
  const encore=()=>{av.innerHTML='<div class="avis"><b>Presque. Essaie encore.</b></div>';av.scrollIntoView({block:'end'});if(lirait())dis('Presque. Essaie encore.')};
  if(q.o){z.innerHTML=`<div class="ligne" aria-live="polite"></div><div class="ordre">${MELD(q.o).map(x=>`<button type="button" data-v="${esc(x)}">${T(x)}</button>`).join('')}</div>`;let p=0;const lg=z.firstChild;
   z.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(fini)return;if(b.dataset.v===String(q.o[p])){lg.insertAdjacentHTML('beforeend',`<span>${T(q.o[p])}</span>`);b.disabled=true;p++;z.querySelectorAll('.faux').forEach(x=>x.classList.remove('faux'));if(p===q.o.length)suite(true)}else{b.classList.add('faux');rates++;if(rates>2){lg.innerHTML=q.o.map(x=>`<span>${T(x)}</span>`).join('');z.lastChild.hidden=true;suite(false)}}})}
  else if(q.p){let s='';const r=String(q.r),ex=[...new Set(r.replace(/[\d\s]/g,''))];z.innerHTML=`<div class="saisie" aria-live="polite">&nbsp;</div><div class="pave">${[1,2,3,4,5,6,7,8,9,ex[0]||'',0,'⌫',...ex.slice(1)].map(x=>x===''?'<span></span>':`<button type="button" data-k="${x}"${x==='⌫'?' aria-label="Effacer"':''}>${x}</button>`).join('')}<button type="button" class="ok">Valider</button></div>`;const a=z.firstChild,voir=()=>a.textContent=s||'\u00a0';
   z.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(fini)return;const x=b.dataset.k;s=x==='⌫'?s.slice(0,-1):s.length<12?s+x:s;voir()});
   z.querySelector('.ok').onclick=()=>{if(fini||!s)return;const sz=x=>/,/.test(x)?x.replace(/,?0+$/,''):x;if(sz(s)===sz(r.replace(/\s/g,''))){z.lastChild.hidden=true;suite(true)}else if(++rates>1){z.lastChild.hidden=true;s=r;voir();suite(false)}else{s='';voir();encore()}}}
  else{const c=MEL([q.r,...q.c.slice(0,3)].map(String)),lg=Math.max(...c.map(x=>x.replace(/[{}*]/g,'').length));z.innerHTML=`<div class="rep${lg>16?' un':lg<7?' gros':''}">${c.map(x=>`<button type="button" data-v="${esc(x)}">${T(x)}</button>`).join('')}</div>`;
   const f=()=>z.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.dataset.v===String(q.r))b.classList.add('bon')});
   z.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(fini||b.disabled)return;if(b.dataset.v===String(q.r)){f();suite(true)}else{b.classList.add('faux');b.disabled=true;if(++rates>1||c.length<3){f();suite(false)}else encore()}})}
  redis=()=>dis(q.d||q.q,q.l);auto()};
 const bilan=()=>{const n=bons>=qs.length*.85?3:bons>=qs.length*.6?2:1;let av=0;if(l){const s=P[cid]||(P[cid]={});av=s[l.id]||0;s[l.id]=Math.max(av,n);garde()}
  const m=n===3?'Magnifique !':n===2?'Très beau travail !':'Bon effort !',t=`${bons} bonne${bons>1?'s':''} réponse${bons>1?'s':''} du premier coup sur ${qs.length}.`,sv=l&&cours.lecons[i+1];
  const d=vue(l?l.t:'Révision',`<h2>${m}</h2>${etoiles(n,true)}<p>${t}${n<3?' Recommence pour gagner plus d’étoiles : les questions changent.':''}</p>${sv?'<button type="button" class="go" data-n>Leçon suivante</button>':''}<button type="button" class="go b" data-e>Recommencer</button><button type="button" class="go b" data-t>Toutes les leçons</button>`,()=>liste(),'fin');
  if(sv)d.querySelector('[data-n]').onclick=()=>lecon(i+1);d.querySelector('[data-e]').onclick=()=>quiz(i);d.querySelector('[data-t]').onclick=liste;redis=()=>dis(m+' '+t);auto()};
 pose()}
/* mélange qui ne tombe jamais sur l'ordre correct */
const MELD=l=>{let m=MEL(l);for(let k=0;k<20&&m.join('|')===l.join('|');k++)m=MEL(l);return m};
// Dans Misbah, la flèche de la première page ramène à la bibliothèque
const recule=()=>{if(retour)retour();else if(dans){tais();parent.postMessage('ecole-ferme',location.origin==='null'?'*':location.origin)}};$('ret').onclick=recule;
addEventListener('keydown',e=>{if(e.key==='Escape')recule()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)tais()});addEventListener('pagehide',tais);
if(web)try{speechSynthesis.getVoices()}catch(e){}
(async()=>{const [a,b,c]=location.hash.slice(1).split('/'),sa=ANNEES.find(x=>x.s===a);if(sa){an=sa;await situations(a);const i=LIV[a]?LIV[a].sit.findIndex(s=>s.id===b):-1;if(i>=0)situation(a,i,c==='prof');return}if(ANNEES.some(x=>x.c.includes(a))){an=ANNEES.find(x=>x.c.includes(a));await ouvre(a);const i=cours?cours.lecons.findIndex(l=>l.id===b):-1;if(i>=0)lecon(i)}else if(a)annee(a);else accueil()})();
window.__ecole={LIV,norme,tire,ouvre,charge,ficheE,ficheP};
})();
