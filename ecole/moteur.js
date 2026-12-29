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
function vue(titre,html,ret,cl){tais();redis=null;$('titre').textContent=titre.replace(/(^|\s)-(?=[a-zà-ÿ])/g,'$1\u2011');document.title=titre+' – École Misbah';retour=ret;$('ret').hidden=!ret&&!dans;$('ret').setAttribute('aria-label',ret?'Retour':'Retour à la bibliothèque');pg.innerHTML=`<div class="c ${cl||''}">${html}</div>`;pg.scrollTop=0;$('son').hidden=!cours;peintSon();return pg.firstChild}
const adr=h=>{try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(e){}};
const NIVX={Primaire:{h:'primaire',i:'1-6',m:'#17694a',d:'De la 1re à la 6e année'},Secondaire:{h:'secondaire',i:'S1',m:'#1f4f86',d:'1re secondaire'}};
function accueil(){cours=null;an=null;adr('');
 vue('École Misbah',Object.keys(NIVX).map(g=>`<button type="button" class="mat niv" style="--m:${NIVX[g].m}" data-g="${g}"><i aria-hidden="true">${NIVX[g].i}</i><div><b>${g}</b><span class="petit">${NIVX[g].d}</span></div></button>`).join('')+pied(),null);
 pg.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>niveau(b.dataset.g))}
function niveau(g){cours=null;an=null;adr(NIVX[g].h);
 vue(g,`<div class="annees">${ANNEES.filter(a=>a.g===g).map(a=>`<button type="button" data-a="${a.id}"><b>${T(a.n)}</b><span>${g==='Primaire'?'année':'secondaire'}</span></button>`).join('')}</div>${g==='Secondaire'?'<p class="petit" style="margin-top:14px">Les autres années arrivent bientôt.</p>':''}`+pied(),accueil);
 pg.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>annee(b.dataset.a))}
const pied=()=>`<div class="bas petit"><b>Pour les parents.</b> Les leçons suivent les notions enseignées au Québec, sans remplacer l’école. Elles ont été écrites pour Misbah et n’ont pas encore été relues par un enseignant. Les étoiles restent sur cet appareil.</div>`;
const mat=id=>MAT[id.split('-')[0]];
const total=id=>Object.values(P[id]||{}).reduce((a,b)=>a+b,0);
function annee(id){an=ANNEES.find(a=>a.id===id);if(!an)return accueil();cours=null;adr(id);
 vue(an.t,an.c.map(c=>`<button type="button" class="mat" style="--m:${mat(c).m}" data-c="${c}"><i aria-hidden="true">${mat(c).i}</i><div><b>${mat(c).t}</b><span class="petit">${total(c)?`${total(c)} étoile${total(c)>1?'s':''} gagnée${total(c)>1?'s':''}`:'Leçons et exercices'}</span></div></button>`).join('')+(an.s?`<button type="button" class="mat" style="--m:#8a5a10" data-c1><i aria-hidden="true">C1</i><div><b>Situations d’apprentissage</b><span class="petit">Résoudre une situation-problème : versions élève et enseignant</span></div></button>`:'')+pied(),()=>niveau(an.g));const c1=pg.querySelector('[data-c1]');if(c1)c1.onclick=()=>situations(an.s);
 pg.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>ouvre(b.dataset.c))}
const charge=id=>LIV[id]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=id+'.js';s.onload=ok;s.onerror=no;document.head.append(s)});
async function ouvre(id){try{await charge(id)}catch(e){return void vue('Cours','<p>Ce cours n’a pas pu s’ouvrir. Connectez-vous à Internet, puis réessayez.</p>',()=>annee(an.id))}
 an=ANNEES.find(a=>a.c.includes(id));cid=id;cours=LIV[id];document.documentElement.style.setProperty('--m',mat(id).m);liste()}
function liste(){adr(cid);let g='';const s=P[cid]||{},E=epreuves(cid),ligneE=e=>{const b=notes()[cid+'/'+e.id];return `<button type="button" class="lec" data-ep="${E.indexOf(e)}"><i aria-hidden="true">${e.exam?'🎓':'✎'}</i><span>${T(e.exam?e.t:'Mini-test')}</span>${b===undefined?'':`<b>${b} %</b>`}</button>`};
 const d=vue(`${mat(cid).t}, ${an.t}`,cours.lecons.map((l,i)=>(l.g!==g?`<h2>${g=l.g}</h2>`:'')+`<button type="button" class="lec" data-l="${i}"><i aria-hidden="true"${[...l.i].length>3?' class="pt"':''}>${l.i}</i><span>${T(l.t)}</span>${etoiles(s[l.id]||0)}</button>`+(cours.lecons[i+1]&&cours.lecons[i+1].g===g?'':E.filter(e=>e.g===g).map(ligneE).join(''))).join('')+(E.length?'<h2>Examens</h2>'+E.filter(e=>e.exam).map(ligneE).join(''):'')+`<button type="button" class="go b" data-r>Révision : un peu de tout</button>`,()=>annee(an.id));
 d.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>lecon(+b.dataset.l));d.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>epreuve(E[+b.dataset.ep]));d.querySelector('[data-r]').onclick=()=>quiz(null)}
/* Version imprimable. Android : la feuille passe au service d'impression du téléphone (imprimante ou « Enregistrer au format PDF »), sans Internet.
   Ailleurs : un PDF préparé d'avance par outils/ecole-pdf.js, dans ecole/pdf. */
const IMP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 8V3h10v5M7 17H4V9.5L5.5 8h13L20 9.5V17h-3M7 14h10v7H7z"/></svg>';
const boutonPdf=n=>nat?`<button type="button" class="go b imp" data-p>${IMP}Version imprimable (PDF)</button>`:`<a class="go b imp" href="pdf/${n}.pdf" target="_blank" rel="noopener">${IMP}Version imprimable (PDF)</a>`;
const branchePdf=(d,t,f)=>{const b=d.querySelector('button[data-p]');if(b)b.onclick=async()=>{tais();b.disabled=true;try{await hote.Capacitor.nativePromise('ShareApp','print',{title:'Misbah - '+t,html:page(t,f())})}catch(e){b.insertAdjacentHTML('afterend','<p class="petit" role="alert">L’impression n’a pas pu s’ouvrir sur ce téléphone.</p>')}b.disabled=false}};
const page=(t,h)=>`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(t)}</title><link rel="stylesheet" href="../fonts.css"><link rel="stylesheet" href="ecole.css"></head><body class="feuille">${h}</body></html>`;
const nomd='<p class="nomd">Nom : ______________________________ &nbsp; Date : ______________</p>';
/* Une leçon sur papier : ce qu'il faut retenir, dix exercices regroupés par consigne, puis le corrigé sur une page à part */
const feuille=(id,l)=>papier(id,l.t,tire(l,10),`<h3>Je retiens</h3><div class="ret">${l.e.map(([t,v])=>`<div>${v?`<div class="vis">${v}</div>`:''}<p>${T(t)}</p></div>`).join('')}</div><h3>Je m’exerce</h3>`);
const feuilleE=(id,e)=>{const qs=tireE(e),m=qs.reduce((a,q)=>a+q.p2,0);return papier(id,e.t,qs,`<p><b>Résultat : ______ / ${m}</b></p>${e.exam?`<p>Partie A : ${e.n} questions de 3 points. Partie B : 4 ${LIV[id].pb||'problèmes'} de 10 points.${LIV[id].pb?'':' Laisse des traces de tes calculs.'}${e.red?` Partie C : ${LIV[id].pc||'production écrite'}, à faire noter à part.`:''} Durée : environ 1 h 15.</p><h3>Partie A</h3>`:'<p>1 point par question.</p>'}`,e.exam,e.red)};
const papier=(id,titre,tous,intro,exam,red)=>{const a=ANNEES.find(x=>x.c.includes(id)),qs=tous.filter(q=>!q.dv),devs=tous.filter(q=>q.dv),G=[],texte=v=>/class="lecture"/.test(v||''),cs=q=>T(q.q.replace(/^Touche les/,'Écris les').replace(/mots en couleur/g,'mots soulignés').replace(/(mot|verbe|groupe|nom|adjectif|participe) en couleur/g,'$1 souligné'));
 qs.forEach(q=>{const k=texte(q.v)?q.v:q.q,g=G.find(g=>g.k===k);g?g.l.push(q):G.push({k,l:[q]})});let n=0;const R=[];
 const ex=(q,seul)=>{R.push(q);const lg=q.o?0:Math.max(0,...(q.c||[]).concat(q.r).map(x=>String(x).replace(/[{}*]/g,'').length));
  return `<div class="exo"><b class="no">${++n}.</b><div>${seul?`<p class="cs">${cs(q)}</p>`:''}${q.v&&!texte(q.v)?`<div class="vis">${q.v}</div>`:''}${q.o?`<p class="mel">${MELD(q.o).map(x=>`<span>${T(x)}</span>`).join('')}</p><div class="lg"></div>${q.o.join(' ').length>45?'<div class="lg"></div>':''}`:q.p?'<p class="rp">Réponse : _______________</p>':`<ul class="cx${lg>16?' un':''}">${MEL([q.r,...q.c.slice(0,3)]).map(x=>`<li>${T(x)}</li>`).join('')}</ul>`}</div></div>`};
 /* les questions seules qui se suivent partagent les deux colonnes */
 const corps=G.reduce((o,g)=>{const p=o[o.length-1];if(g.l.length===1&&!texte(g.l[0].v)&&p&&p.s)p.l.push(...g.l);else o.push({l:[...g.l],s:g.l.length===1&&!texte(g.l[0].v)});return o},[]).map(g=>{const t=texte(g.l[0].v),m=!t&&!g.s;return `${t?`<div class="txl">${g.l[0].v}</div>`:''}${m?`<p class="cs">${cs(g.l[0])}</p>`:''}<div class="exos">${g.l.map(q=>ex(q,!m)).join('')}</div>`}).join('');
 const partB=devs.length?`<h3${exam?' class="page"':''}>Partie B : ${LIV[id].pb||'problèmes'}</h3>${devs.map(q=>{R.push(q);return `<div class="exo"><b class="no">${++n}.</b><div><p class="cs">${T(q.q)}</p>${q.v?`<div class="vis">${q.v}</div>`:''}${'<div class="lg"></div>'.repeat(q.dv)}</div></div>`}).join('')}`:'';
 return `<div class="fiche"><p class="petit">${mat(id).t}, ${a.t}${a.g==='Primaire'?' du primaire':''}</p><h2>${T(titre)}</h2>${nomd}${intro}${corps}${partB}${red?`<h3 class="page">Partie C : ${LIV[id].pc||'production écrite'}</h3><p class="cs">${T(red.t)}</p>${'<div class="lg"></div>'.repeat(20)}<p><b>Pour l’adulte qui corrige</b></p><ul class="cx un">${red.c.map(y=>`<li>${T(y)}</li>`).join('')}</ul>`:''}<div class="page"><h2>Corrigé : ${T(titre)}</h2><ol class="cor">${R.map(q=>`<li><b>${T(q.o?q.o.join(q.sep||' '):q.r)}</b>${q.x?`<br>${T(q.x)}`:''}</li>`).join('')}</ol><p class="petit">École Misbah. Écrit pour Misbah, pas encore relu par un enseignant.</p></div></div>`};
const feuilleC1=(s,n,prof)=>`<div class="fiche">${prof?ficheP(s,n):ficheE(s,n,true)}</div>`;
/* Situations-problèmes (compétence 1) : version élève et version enseignant */
const bloc=x=>Array.isArray(x)?`<ul>${x.map(y=>`<li>${T(y)}</li>`).join('')}</ul>`:x[0]==='<'?x[1]==='d'?x:`<div class="vis">${x}</div>`:x.split('\n').map(y=>`<p>${T(y)}</p>`).join('');
const blocs=l=>l.map(([t,...b])=>`<h3>${T(t)}</h3>${b.map(bloc).join('')}`).join('');
const NIV=['A','B','C','D','E'],CRI=[['Compréhension de la situation-problème',[40,32,24,16,8],['Toutes les étapes ; toutes les données et contraintes sont prises en compte','Les principales étapes ; la plupart des contraintes','Les principales étapes ; certaines contraintes','Quelques étapes ; peu de contraintes','Des étapes commencées, sans tri des données']],['Mobilisation des concepts et processus',[40,32,24,16,8],['Bons concepts ; solution exacte ou erreurs mineures rares','La plupart des concepts ; quelques erreurs mineures','Principaux concepts ; quelques erreurs importantes','Démarche partielle, avec des erreurs importantes','Concepts qui ne conviennent pas ; plusieurs erreurs']],['Explicitation de la solution',[20,16,12,8,4],['Traces claires, complètes et structurées','Traces claires ; certaines étapes sont implicites','Traces incomplètes ou peu organisées','Traces confuses, éléments isolés','Très peu de traces']]];
const grilleC1=()=>`<h3>Grille d’évaluation, sur 100</h3>${CRI.map(([c,p,d])=>`<table class="gc"><tr><th colspan="2">${c}</th></tr>${d.map((x,i)=>`<tr><td><b>${NIV[i]}</b> ${p[i]}</td><td>${T(x)}</td></tr>`).join('')}</table>`).join('')}`;
const ficheE=(s,n,cah)=>`<h2>${s.i} ${n}. ${T(s.t)}</h2>${cah?nomd:''}<p>${T(s.mise)}</p><h2 class="t2">Document de référence</h2>${blocs(s.ref)}<h2 class="t2">Ta tâche</h2><p>Remets :</p>${bloc(s.dem)}<p>Laisse des traces claires de tous tes calculs.</p>${cah?`<h2 class="t2 saut">Cahier de l’élève</h2>${s.cahier.map(([t,x])=>`<section><h3>${T(t)}</h3>${typeof x==='number'?'<div class="lg"></div>'.repeat(x):`<div class="vis">${x}</div>`}</section>`).join('')}`:''}`;
const ficheP=(s,n)=>`<h2>${s.i} ${n}. ${T(s.t)}</h2><p class="petit">Version enseignant</p><h3>Déroulement</h3>${bloc(['Préparation : lire la situation avec le groupe et expliquer les mots difficiles, sans donner de démarche.','Réalisation : 2 heures, plus 30 minutes au besoin, en travail individuel.','Matériel : calculatrice, règle, matériel de manipulation et aide-mémoire écrit à la main.'])}<h3>Notions mobilisées</h3>${bloc(s.nt)}<h2 class="t2">Solution</h2>${blocs(s.cor)}<h3>Autres solutions acceptées</h3>${bloc(s.acc)}<h3>Erreurs fréquentes</h3>${bloc(s.er)}<h3>Questions pour relancer l’élève</h3>${bloc(s.rl)}<div class="page">${grilleC1()}<p class="petit">Grille résumée d’après les critères et les points du ministère de l’Éducation du Québec. Situation écrite pour Misbah : ce n’est pas une épreuve officielle et aucun enseignant ne l’a encore relue.</p></div>`;
async function situations(id){try{await charge(id)}catch(e){return void vue('Situations','<p>Cette page n’a pas pu s’ouvrir. Connectez-vous à Internet, puis réessayez.</p>',()=>annee(an.id))}
 cours=null;adr(id);const d=vue('Situations d’apprentissage, '+an.t,`<p>Dix situations-problèmes pour préparer l’épreuve de fin d’année en maths. Chacune demande jusqu’à 2 heures, avec une calculatrice, une règle et du papier.</p>${LIV[id].sit.map((s,i)=>`<button type="button" class="lec" data-l="${i}"><i aria-hidden="true">${s.i}</i><span>${i+1}. ${T(s.t)}</span></button>`).join('')}`+pied(),()=>annee(an.id));
 d.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>situation(id,+b.dataset.l))}
function situation(id,i,prof){const s=LIV[id].sit[i];adr(id+'/'+s.id+(prof?'/prof':''));
 const d=vue(s.t,`<div class="ong"><button type="button" aria-pressed="${!prof}" data-v="0">Élève</button><button type="button" aria-pressed="${!!prof}" data-v="1">Enseignant</button></div><div class="fiche">${prof?ficheP(s,i+1):ficheE(s,i+1)}</div><div>${prof?'':`<h2 class="t2">Je vérifie mes résultats</h2><p>Finis d’abord ton travail sur papier. Écris ensuite tes réponses.</p>${s.rep.map(([l,,u],k)=>`<label class="rv"><span>${T(l)}</span><input inputmode="decimal" autocomplete="off" data-r="${k}"><em>${u}</em></label>`).join('')}<button type="button" class="go" data-ok>Vérifier</button><p id="av" aria-live="polite"></p>`}${boutonPdf(id+'-'+s.id+(prof?'-enseignant':'-eleve'))}</div>`,()=>situations(id));branchePdf(d,s.t,()=>feuilleC1(s,i+1,prof));
 d.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>situation(id,i,b.dataset.v==='1'));
 const ok=d.querySelector('[data-ok]'),sz=x=>{x=x.replace(/[\s\u00a0$]/g,'').replace('.',',');return /,/.test(x)?x.replace(/,?0+$/,''):x};
 if(ok)ok.onclick=()=>{let n=0;d.querySelectorAll('[data-r]').forEach(e=>{const j=sz(e.value)===sz(s.rep[e.dataset.r][1]);n+=j;e.className=e.value.trim()?j?'bon':'faux':'';e.setAttribute('aria-invalid',!!e.value.trim()&&!j)});d.querySelector('#av').textContent=n===s.rep.length?'Bravo ! Tous ces résultats sont exacts.':`${n} résultat${n>1?'s':''} exact${n>1?'s':''} sur ${s.rep.length}. Reprends tes calculs pour les autres.`}}
/* Explication */
function lecon(i,k=0){const l=cours.lecons[i],[t,v]=l.e[k],der=k===l.e.length-1;adr(cid+'/'+l.id);
 const d=vue(l.t,`<div class="ex"><div class="vis">${v||''}</div><p class="txt">${T(t)}</p></div><div class="bas"><div class="pts" aria-hidden="true">${l.e.map((_,j)=>`<i class="${j<=k?'on':''}"></i>`).join('')}</div><button type="button" class="go" data-s>${der?'Je m’exerce':'Suite'}</button>${der?'':'<button type="button" class="go b" data-x>Passer aux exercices</button>'}${boutonPdf(cid+'-'+l.id)}</div>`,()=>k?lecon(i,k-1):liste());branchePdf(d,l.t,()=>feuille(cid,l));
 d.querySelector('[data-s]').onclick=()=>der?quiz(i):lecon(i,k+1);const x=d.querySelector('[data-x]');if(x)x.onclick=()=>quiz(i);
 redis=()=>dis(t,l.l);auto()}
/* Exercices */
const norme=q=>{if(!Array.isArray(q))return q;const o=typeof q[q.length-1]==='object'?q[q.length-1]:{},r=q.filter(x=>typeof x!=='object').map(String);return {q:r[0],r:r[1],c:r.slice(2),...o}};
function tire(l,n,d=0,sauf=()=>false){if(Array.isArray(l.q))return MEL(l.q.map(norme).filter(q=>!sauf(q))).slice(0,n).map(q=>({...q,l:q.l||l.l}));
 const s=new Set(),o=[];for(let k=0;o.length<n&&k<300;k++){const q=norme(l.q((o.length+d+(sauf===Z?k:0))%N)),c=q.q+(q.v||'')+q.r+(q.o||'');if(sauf(q)||s.has(c)&&k<250)continue;s.add(c);o.push({...q,l:q.l||l.l})}return o}
/* Mini-tests (un par thème, sur 10) et examens (20 questions de 3 points, 4 problèmes de 10 points) : cours avec tests:true. Une seule réponse par question, le corrigé à la fin. */
const Z=q=>!!q.o;
const epreuves=id=>{const c=LIV[id];if(!c.tests)return [];return [...[...new Set(c.lecons.map(l=>l.g))].map((g,k)=>({id:'test-'+(k+1),t:'Mini-test : '+g,g,ls:c.lecons.filter(l=>l.g===g),n:10,p:1})),...(c.ex||[]).map(e=>({...e,exam:true,ls:c.lecons.filter(l=>e.g.includes(l.g)||e.l.includes(l.id)),n:20,p:3}))]};
const tireE=e=>{const L=MEL(e.ls),o=[],vu=new Set();for(let k=0;o.length<e.n&&k<e.n*20;k++){const l=L[k%L.length],q=tire(l,1,R(0,N-1),Z)[0],c=q&&q.q+(q.v||'')+q.r;if(q&&!vu.has(c)){vu.add(c);o.push({...q,le:l,p2:e.p})}}
 o.sort((a,b)=>cours0(e).indexOf(a.le)-cours0(e).indexOf(b.le));return o.concat(MEL(e.dev||[]).slice(0,e.dev?4:0).map(q=>({...norme(q),p2:10})))},cours0=e=>e.ls;
const notes=()=>P.notes||(P.notes={});
function epreuve(e){const id=cid,cle=id+'/'+e.id,b=notes()[cle];adr(cle);const nb=e.n+(e.dev?4:0);
 const d=vue(e.t,`<h2>${T(e.t)}</h2><p>${e.exam?`${e.n} questions de 3 points et 4 ${LIV[id].pb||'problèmes'} de 10 points, pour un total de 100. Prévois du papier et environ 1 h 15.${e.red?' La version imprimable contient aussi une production écrite.':''}`:`${nb} questions, 1 point chacune.`}</p><p>Une seule réponse par question. Le corrigé vient à la fin, et les questions changent à chaque essai.</p>${b===undefined?'':`<p>Ton meilleur résultat : <b>${b} %</b></p>`}<button type="button" class="go" data-go>Commencer</button>${boutonPdf(id+'-'+e.id)}`,()=>liste());d.querySelector('[data-go]').onclick=()=>passe(e);branchePdf(d,e.t,()=>feuilleE(id,e))}
function passe(e){const qs=tireE(e),rep=[];let k=0;const max=qs.reduce((a,q)=>a+q.p2,0);
 const pose=()=>{const q=qs[k],d=vue(e.t,`<div class="barre" role="progressbar" aria-valuemin="0" aria-valuemax="${qs.length}" aria-valuenow="${k}"><i style="width:${k/qs.length*100}%"></i></div><p class="petit">Question ${k+1} sur ${qs.length}, ${q.p2} point${q.p2>1?'s':''}</p><div class="vis">${q.v||''}</div><p class="qu">${T(q.q)}</p><div id="z"></div>`,()=>epreuve(e)),z=d.querySelector('#z');
  const suite=x=>{rep.push(x);k++;k<qs.length?pose():fin()};
  if(q.p)pave(z,String(q.r),x=>suite(x));else{const c=MEL([q.r,...q.c.slice(0,3)].map(String));z.innerHTML=boutonsR(c);z.querySelectorAll('button').forEach(b=>b.onclick=()=>suite(b.dataset.v))}
  redis=()=>dis(q.d||q.q,q.l)};
 const fin=()=>{const ok=qs.map((q,i)=>q.p?sz(rep[i])===sz(String(q.r).replace(/\s/g,'')):rep[i]===String(q.r)),pts=qs.reduce((a,q,i)=>a+(ok[i]?q.p2:0),0),n=Math.round(pts/max*100),cle=cid+'/'+e.id;notes()[cle]=Math.max(notes()[cle]||0,n);garde();
  const d=vue(e.t,`<h2>${n>=80?'Très beau résultat !':n>=60?'C’est réussi.':'Continue à t’exercer.'}</h2><p class="note">${pts} / ${max}</p><h3>Corrigé</h3><ol class="cor">${qs.map((q,i)=>`<li class="${ok[i]?'ok':'non'}"><p>${T(q.q)}</p>${q.v?`<div class="vis">${q.v}</div>`:''}<p>${ok[i]?'':`Ta réponse : ${T(rep[i])}<br>`}<b>${ok[i]?'Exact : ':'Bonne réponse : '}${T(q.r)}</b></p>${q.x&&!ok[i]?`<p>${T(q.x)}</p>`:''}</li>`).join('')}</ol><button type="button" class="go" data-e>Nouvel essai</button><button type="button" class="go b" data-t>Toutes les leçons</button>`,()=>liste());
  d.querySelector('[data-e]').onclick=()=>passe(e);d.querySelector('[data-t]').onclick=liste};
 pose()}
const sz=x=>/,/.test(x)?x.replace(/,?0+$/,''):x;
const boutonsR=c=>{const lg=Math.max(...c.map(x=>x.replace(/[{}*]/g,'').length));return `<div class="rep${lg>16?' un':lg<7?' gros':''}">${c.map(x=>`<button type="button" data-v="${esc(x)}">${T(x)}</button>`).join('')}</div>`};
/* Pavé de nombres ; valide(s, efface) reçoit la réponse tapée */
function pave(z,r,valide){let s='';const ex=[...new Set(r.replace(/[\d\s]/g,''))];z.innerHTML=`<div class="saisie" aria-live="polite">&nbsp;</div><div class="pave">${[1,2,3,4,5,6,7,8,9,ex[0]||'',0,'⌫',...ex.slice(1)].map(x=>x===''?'<span></span>':`<button type="button" data-k="${x}"${x==='⌫'?' aria-label="Effacer"':''}>${x}</button>`).join('')}<button type="button" class="ok">Valider</button></div>`;const a=z.firstChild,voir=x=>{s=x;a.textContent=s||'\u00a0'};
 z.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(z.fini)return;const x=b.dataset.k;voir(x==='⌫'?s.slice(0,-1):s.length<12?s+x:s)});z.querySelector('.ok').onclick=()=>{if(!z.fini&&s)valide(s,voir)}}
function quiz(i){const l=i===null?null:cours.lecons[i],qs=l?tire(l,N):MEL(MEL(cours.lecons).slice(0,10).map(l=>tire(l,1,R(0,N-1))[0]));let k=0,bons=0;
 const pose=()=>{const q=qs[k];let rates=0,fini=false;
  const d=vue(l?l.t:'Révision',`<div class="barre" role="progressbar" aria-valuemin="0" aria-valuemax="${qs.length}" aria-valuenow="${k}"><i style="width:${k/qs.length*100}%"></i></div><div class="vis">${q.v||''}</div><p class="qu">${T(q.q)}</p><div id="z"></div><div id="av" aria-live="polite"></div>`,()=>liste()),z=d.querySelector('#z'),av=d.querySelector('#av');
  const suite=ok=>{fini=true;if(ok&&!rates)bons++;const m=ok?rates?'Oui, c’est ça.':UN(['Bravo !','Très bien !','Exact !','Bien joué !']):'La bonne réponse : '+(q.o?q.o.join(q.sep||' '):q.r);
   av.innerHTML=`<div class="avis${ok?' bien':''}"><b>${T(m)}</b>${q.x?`<p>${T(q.x)}</p>`:''}<button type="button" class="go">${k<qs.length-1?'Continuer':'Voir mes étoiles'}</button></div>`;
   const b=av.querySelector('.go');b.onclick=()=>{k++;k<qs.length?pose():bilan()};b.focus({preventScroll:true});av.scrollIntoView({block:'end'});if(lirait()&&q.l!=='en')dis(m+' '+(ok&&!rates?'':q.x||''))};
  const encore=()=>{av.innerHTML='<div class="avis"><b>Presque. Essaie encore.</b></div>';av.scrollIntoView({block:'end'});if(lirait())dis('Presque. Essaie encore.')};
  if(q.o){z.innerHTML=`<div class="ligne" aria-live="polite"></div><div class="ordre">${MELD(q.o).map(x=>`<button type="button" data-v="${esc(x)}">${T(x)}</button>`).join('')}</div>`;let p=0;const lg=z.firstChild;
   z.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(fini)return;if(b.dataset.v===String(q.o[p])){lg.insertAdjacentHTML('beforeend',`<span>${T(q.o[p])}</span>`);b.disabled=true;p++;z.querySelectorAll('.faux').forEach(x=>x.classList.remove('faux'));if(p===q.o.length)suite(true)}else{b.classList.add('faux');rates++;if(rates>2){lg.innerHTML=q.o.map(x=>`<span>${T(x)}</span>`).join('');z.lastChild.hidden=true;suite(false)}}})}
  else if(q.p){const r=String(q.r);pave(z,r,(x,voir)=>{if(sz(x)===sz(r.replace(/\s/g,''))){z.fini=true;z.lastChild.hidden=true;suite(true)}else if(++rates>1){z.fini=true;z.lastChild.hidden=true;voir(r);suite(false)}else{voir('');encore()}})}
  else{const c=MEL([q.r,...q.c.slice(0,3)].map(String));z.innerHTML=boutonsR(c);
   const f=()=>z.querySelectorAll('button').forEach(b=>{b.disabled=true;if(b.dataset.v===String(q.r))b.classList.add('bon')});
   z.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(fini||b.disabled)return;if(b.dataset.v===String(q.r)){f();suite(true)}else{b.classList.add('faux');b.disabled=true;if(++rates>1||c.length<3){f();suite(false)}else encore()}})}
  redis=()=>dis(q.d||q.q,q.l);auto()};
 const bilan=()=>{const n=bons>=qs.length*.85?3:bons>=qs.length*.6?2:1;let av=0;if(l){const s=P[cid]||(P[cid]={});av=s[l.id]||0;s[l.id]=Math.max(av,n);garde()}
  const m=n===3?'Magnifique !':n===2?'Très beau travail !':'Bon effort !',t=`${bons} bonne${bons>1?'s':''} réponse${bons>1?'s':''} du premier coup sur ${qs.length}.`,sv=l&&cours.lecons[i+1];
  const d=vue(l?l.t:'Révision',`<h2>${m}</h2>${etoiles(n,true)}<p>${t}${n<3?' Recommence pour gagner plus d’étoiles : les questions changent.':''}</p>${sv?'<button type="button" class="go" data-n>Leçon suivante</button>':''}<button type="button" class="go b" data-e>Recommencer</button>${l?boutonPdf(cid+'-'+l.id):''}<button type="button" class="go b" data-t>Toutes les leçons</button>`,()=>liste(),'fin');if(l)branchePdf(d,l.t,()=>feuille(cid,l));
  if(sv)d.querySelector('[data-n]').onclick=()=>lecon(i+1);d.querySelector('[data-e]').onclick=()=>quiz(i);d.querySelector('[data-t]').onclick=liste;redis=()=>dis(m+' '+t);auto()};
 pose()}
/* mélange qui ne tombe jamais sur l'ordre correct */
const MELD=l=>{let m=MEL(l);for(let k=0;k<20&&m.join('|')===l.join('|');k++)m=MEL(l);return m};
// Dans Misbah, la flèche de la première page ramène à la bibliothèque
const recule=()=>{if(retour)retour();else if(dans){tais();parent.postMessage('ecole-ferme',location.origin==='null'?'*':location.origin)}};$('ret').onclick=recule;
addEventListener('keydown',e=>{if(e.key==='Escape')recule()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)tais()});addEventListener('pagehide',tais);
if(web)try{speechSynthesis.getVoices()}catch(e){}
(async()=>{const [a,b,c]=location.hash.slice(1).split('/'),sa=ANNEES.find(x=>x.s===a);if(sa){an=sa;await situations(a);const i=LIV[a]?LIV[a].sit.findIndex(s=>s.id===b):-1;if(i>=0)situation(a,i,c==='prof');return}if(ANNEES.some(x=>x.c.includes(a))){an=ANNEES.find(x=>x.c.includes(a));await ouvre(a);const i=cours?cours.lecons.findIndex(l=>l.id===b):-1,e=cours&&epreuves(a).find(e=>e.id===b);if(i>=0)lecon(i);else if(e)epreuve(e)}else if(a){const g=Object.keys(NIVX).find(g=>NIVX[g].h===a);g?niveau(g):annee(a)}else accueil()})();
window.__ecole={LIV,ANNEES,norme,tire,ouvre,charge,page,feuille,feuilleC1,epreuves,feuilleE};
})();
