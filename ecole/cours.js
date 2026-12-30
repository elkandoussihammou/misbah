/* Années prêtes : id, nom, cours (fichiers <id>.js), s : situations-problèmes. Une matière par lettre : maths, francais, sciences, anglais. */
const ANNEES=[
 {id:'p1',g:'Primaire',n:'1re',t:'1re année',c:['maths-1','sciences-1','francais-1']},
 {id:'p2',g:'Primaire',n:'2e',t:'2e année',c:['maths-2','sciences-2','francais-2']},
 {id:'p3',g:'Primaire',n:'3e',t:'3e année',c:['maths-3','sciences-3','francais-3']},
 {id:'p4',g:'Primaire',n:'4e',t:'4e année',c:['maths-4','sciences-4','francais-4']},
 {id:'p5',g:'Primaire',n:'5e',t:'5e année',c:['maths-5','sciences-5','francais-5']},
 {id:'p6',g:'Primaire',n:'6e',t:'6e année',c:['maths-6','sciences-6','francais-6'],s:'c1-6'},
 {id:'s1',g:'Secondaire',n:'1re',t:'1re secondaire',c:['maths-s1','sciences-s1','francais-s1','anglais-s1']},
 {id:'s2',g:'Secondaire',n:'2e',t:'2e secondaire',c:['maths-s2','sciences-s2','francais-s2','anglais-s2']},
 {id:'s3',g:'Secondaire',n:'3e',t:'3e secondaire',c:['maths-s3','sciences-s3','francais-s3','anglais-s3']},
 {id:'s4',g:'Secondaire',n:'4e',t:'4e secondaire',c:['maths-s4','sciences-s4','francais-s4','anglais-s4']},
];
const MAT={maths:{t:'Maths',i:'123',m:'#1f4f86'},francais:{t:'Français',i:'Abc',m:'#8a2f35'},sciences:{t:'Sciences',i:'🔬',m:'#17694a'},anglais:{t:'Anglais',i:'Hi!',m:'#5b3a7a'}};
/* cours qui ont un fichier exa-<cours>.js (examens en plus) */
const EXAS=['sciences-2','sciences-1','sciences-3','sciences-4','sciences-5','sciences-6','maths-s1','maths-s2','maths-s3','maths-s4','sciences-s1','sciences-s2','sciences-s3','sciences-s4','francais-s1','francais-s2','francais-s3','francais-s4','anglais-s1','anglais-s2','anglais-s3','anglais-s4','maths-1','maths-2','maths-3','maths-4','maths-5','maths-6','francais-1','francais-2','francais-3','francais-4','francais-5','francais-6','francais-5','francais-4','francais-3','francais-2','francais-1'];
/* cours qui ont un fichier def-<cours>.js (problèmes et défis) */
const DEFS=['sciences-2','sciences-1','sciences-3','sciences-4','sciences-5','sciences-6','maths-s4','maths-s3','maths-s2','maths-s1','sciences-s4','sciences-s3','sciences-s2','sciences-s1','francais-s4','francais-s3','francais-s2','francais-s1','maths-6','maths-5','maths-4','maths-3','maths-2','maths-1','francais-6','francais-5','francais-4','francais-3','francais-2','francais-1'];
