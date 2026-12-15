{
'use strict';
/* ========== Datos fijos ========== */
const BOOKS = [
 ['Génesis','gn gen'],['Éxodo','ex exo'],['Levítico','lv lev'],['Números','nm num'],['Deuteronomio','dt deut'],
 ['Josué','jos'],['Jueces','jue jc'],['Rut','rt'],['1 Samuel','1s 1sam 1sa'],['2 Samuel','2s 2sam 2sa'],
 ['1 Reyes','1r 1re 1rey'],['2 Reyes','2r 2re 2rey'],['1 Crónicas','1cr 1cro'],['2 Crónicas','2cr 2cro'],['Esdras','esd'],
 ['Nehemías','neh'],['Ester','est'],['Job','jb'],['Salmos','sal sl salmo'],['Proverbios','pr prov pro'],
 ['Eclesiastés','ec ecl'],['Cantares','cnt cant cantar cantardeloscantares'],['Isaías','is isa'],['Jeremías','jer jr'],['Lamentaciones','lm lam'],
 ['Ezequiel','ez eze'],['Daniel','dn dan'],['Oseas','os'],['Joel','jl'],['Amós','am'],
 ['Abdías','abd'],['Jonás','jon'],['Miqueas','mi miq'],['Nahúm','nah'],['Habacuc','hab'],
 ['Sofonías','sof'],['Hageo','hag'],['Zacarías','zac'],['Malaquías','mal'],
 ['Mateo','mt mat'],['Marcos','mr mc mar'],['Lucas','lc luc'],['Juan','jn'],['Hechos','hch hech'],
 ['Romanos','ro rom'],['1 Corintios','1co 1cor'],['2 Corintios','2co 2cor'],['Gálatas','ga gal'],['Efesios','ef efe'],
 ['Filipenses','fil flp'],['Colosenses','col'],['1 Tesalonicenses','1ts 1tes'],['2 Tesalonicenses','2ts 2tes'],['1 Timoteo','1ti 1tim'],
 ['2 Timoteo','2ti 2tim'],['Tito','tit'],['Filemón','flm'],['Hebreos','he heb'],['Santiago','stg sant'],
 ['1 Pedro','1p 1pe 1ped'],['2 Pedro','2p 2pe 2ped'],['1 Juan','1jn'],['2 Juan','2jn'],['3 Juan','3jn'],
 ['Judas','jud'],['Apocalipsis','ap apoc']
];
const OT = 39;
const APPV = 21;
const NAV = [
 ['inicio','Inicio'],['biblia','Biblia'],['buscar','Búsqueda y concordancia'],['estudios','Estudios doctrinales'],
 ['notas','Notas y marcadores'],['predicaciones','Predicaciones'],['diccionario','Diccionario y Strong'],['atlas','Atlas bíblico'],['cronologia','Cronología'],['personajes','Personajes y genealogías'],['comentarios','Comentario bíblico'],['introducciones','Introducción a los libros'],['nombres','Significado de los nombres'],['videos','Videos'],['asistente','Asistente de investigación'],['recursos','Versiones, fuentes y datos']
];
const BOTTOM = [['inicio','Inicio'],['biblia','Biblia'],['buscar','Buscar'],['notas','Notas'],['mas','Más']];
const ICP = {
 inicio:'<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/>',
 biblia:'<path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5z"/><path d="M12 6v13.5"/>',
 comparar:'<path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
 strong:'<text x="12" y="17" text-anchor="middle" font-size="12.5" fill="currentColor" stroke="none" font-family="Georgia,serif">אΩ</text><rect x="2.5" y="4" width="19" height="16" rx="3"/>',
 buscar:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 diccionario:'<path d="M4 20h16M5 16h14v4H5zM6.5 12h11v4h-11zM8 8h8v4H8z"/>',
 atlas:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18"/>',
 cronologia:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 personajes:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-4 2.7-6 6-6s6 2 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.8 14.1c3 0 5.2 1.9 5.2 5.9"/>',
 estudios:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3.5 2.2 8.5 2.2 12 0v-5M22 9v6"/>',
 predicaciones:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
 asistente:'<rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5"/><circle cx="12" cy="3.5" r="1"/>',
 notas:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7M9 7h4"/>',
 recursos:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
 mas:'<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',
 audio:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 compartir:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
 marcador:'<path d="M6 3h12v18l-6-4-6 4z"/>',
 ajustes:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
 abajo:'<path d="M6 9l6 6 6-6"/>',
 izq:'<path d="M15 5l-7 7 7 7"/>',
 intro:'<path d="M4 4.5h11a3 3 0 0 1 3 3V20H7a3 3 0 0 1-3-3z"/><path d="M18 20a2 2 0 0 0 2-2V6"/><path d="M11 9v.01M11 12v4"/>',
 nombres:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
 videos:'<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor"/>',
 comentarios:'<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
 der:'<path d="M9 5l7 7-7 7"/>',
 play:'<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
 cerrar:'<path d="M6 6l12 12M18 6L6 18"/>'
};
const ic = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICP[n] || ''}</svg>`;
const PENDING = [];
const DISCLAIMER = 'Los estudios son herramientas de investigación. No sustituyen la lectura contextual de las Escrituras ni el discernimiento responsable de la iglesia.';

const STUDIES = [
 {id:'unicidad',title:'La unicidad de Dios',cat:'Unicidad de Dios',
  obj:'Mostrar desde el texto bíblico que Dios es uno, y exponer cómo la fe apostólica unicitaria entiende esa enseñanza.',
  refs:['Dt 6:4-5','Is 44:6','Is 45:21-22','Mr 12:29-30','1 Co 8:6','Ef 4:4-6','Stg 2:19'],
  ctx:'Deuteronomio 6:4 es el Shemá, la confesión central de Israel, pronunciada por Moisés antes de la entrada en Canaán, ante pueblos que adoraban a muchos dioses. Isaías 40–48 contrasta al Dios de Israel con los ídolos de Babilonia durante el exilio. En Marcos 12, ante la pregunta de un escriba sobre el primer mandamiento, Jesús responde citando el Shemá.',
  obs:'Los pasajes usan un lenguaje numérico y excluyente: «uno», «no hay más Dios que yo», «ningún otro fuera de mí». El Nuevo Testamento cita el Shemá sin modificarlo (Marcos 12:29) y lo aplica a la iglesia («un Señor… un Dios y Padre de todos», Efesios 4:5-6).',
  doc:'Desde la postura pentecostal apostólica unicitaria, Dios es uno solo, sin división en personas. Los títulos Padre, Hijo y Espíritu Santo describen al único Dios en su obra y su relación con la humanidad: como Padre y Creador, como Hijo en la encarnación y como Espíritu Santo en su obra en el creyente y en la iglesia. Se subraya que Jesús, al ser preguntado por el mandamiento principal, no redefinió el Shemá, y que la iglesia apostólica siguió confesando un solo Dios.',
  alt:'La doctrina trinitaria, sostenida por la mayoría de las iglesias católica, ortodoxa y protestantes, también afirma que hay un solo Dios, pero entiende que subsiste eternamente en tres personas distintas. La diferencia no está en el número de dioses, sino en cómo se entiende la distinción entre Padre, Hijo y Espíritu Santo.',
  app:'La unicidad de Dios llama a una adoración sin lealtades divididas (Marcos 12:30) y da seguridad: el Dios que habló por los profetas es el mismo que se reveló en Jesucristo.',
  q:['¿Por qué el Shemá era decisivo en un entorno politeísta?','¿Qué añade Isaías 45:21-22 al llamar a Dios «Salvador»?','¿Cómo une Jesús la confesión de un solo Dios con el amor total en Marcos 12:29-30?','¿Qué relación hay entre «un Señor» y «un Dios y Padre» en Efesios 4:5-6?']},
 {id:'cristo',title:'Jesucristo, Dios manifestado en carne',cat:'Deidad y humanidad de Jesucristo',
  obj:'Estudiar los textos que presentan a Jesucristo como Dios manifestado en carne, plenamente Dios y plenamente hombre.',
  refs:['Is 9:6','Jn 1:1','Jn 1:14','Jn 10:30','Jn 14:8-9','Col 2:9','1 Ti 3:16','Tit 2:13'],
  ctx:'Isaías 9 anuncia el nacimiento de un niño en medio de la amenaza asiria. El prólogo de Juan (1:1-18) presenta al Verbo antes de narrar el ministerio de Jesús; Juan 14 forma parte del discurso de despedida en la última cena. Colosenses responde a enseñanzas que ponían en duda la suficiencia de Cristo.',
  obs:'Isaías da al niño los nombres «Dios fuerte» y «Padre eterno». Juan afirma que «el Verbo era Dios» y que «fue hecho carne». A Felipe, que pide ver al Padre, Jesús responde: «El que me ha visto, ha visto al Padre». Colosenses dice que en él «habita toda la plenitud de la divinidad corporalmente», y 1 Timoteo 3:16 que «Dios ha sido manifestado en carne».',
  doc:'La postura apostólica unicitaria enseña que Jesucristo es el único Dios manifestado en carne. En él habita toda la plenitud de la Deidad. Como hombre verdadero nació, oró, sufrió y murió; como Dios perdonó pecados y recibió adoración. El título «Hijo» se refiere sobre todo a la encarnación, y ver a Jesús es ver al Padre (Juan 14:9), porque el Padre es la Deidad que habita en el Hijo.',
  alt:'En la teología trinitaria, el Hijo es la segunda persona eterna de la Trinidad, distinta del Padre, que se encarnó. Ambas posturas afirman la plena deidad y la plena humanidad de Jesucristo; difieren en si el Hijo es una persona eternamente distinta del Padre.',
  app:'Conocer a Jesucristo es conocer a Dios. La oración, la adoración y la obediencia se dirigen a él sin reservas, y su humanidad asegura que comprende nuestras debilidades.',
  q:['¿Qué significan los nombres de Isaías 9:6 en su contexto?','¿Cómo se relacionan Juan 1:1 y Juan 1:14?','¿Qué pedía Felipe y qué le respondió Jesús (Juan 14:8-9)?','¿Por qué es importante la palabra «corporalmente» en Colosenses 2:9?']},
 {id:'bautismo',title:'El bautismo en agua en el nombre de Jesucristo',cat:'Bautismo en agua',
  obj:'Examinar la comisión de bautizar y cómo la cumplió la iglesia apostólica según el libro de los Hechos.',
  refs:['Mt 28:19','Lc 24:47','Hch 2:38','Hch 8:16','Hch 10:48','Hch 19:5','Ro 6:3-4','Col 3:17'],
  ctx:'Mateo 28:19 y Lucas 24:47 recogen la comisión de Jesús resucitado. El libro de los Hechos narra cómo se cumplió: con judíos en Pentecostés (cap. 2), con samaritanos (cap. 8), con gentiles en casa de Cornelio (cap. 10) y con discípulos de Juan en Éfeso (cap. 19).',
  obs:'Mateo 28:19 dice «en el nombre», en singular. En cada relato de Hechos que menciona cómo se bautizó, el texto dice «en el nombre de Jesucristo», «de Jesús» o «del Señor Jesús». En Hechos 19:1-5, personas ya bautizadas por Juan fueron bautizadas de nuevo en el nombre del Señor Jesús. Romanos 6:3-4 relaciona el bautismo con la sepultura y resurrección de Cristo.',
  doc:'La postura apostólica unicitaria entiende que el nombre singular del Padre, del Hijo y del Espíritu Santo es Jesús. Por eso los apóstoles, que oyeron la comisión, bautizaron invocando el nombre de Jesucristo. El bautismo por inmersión, junto con el arrepentimiento, es parte de la respuesta al evangelio para el perdón de los pecados (Hechos 2:38).',
  alt:'La mayoría de las iglesias bautizan recitando las palabras de Mateo 28:19 y entienden las expresiones de Hechos como una descripción de la autoridad con que se bautizaba, no como una fórmula. Muchas tradiciones evangélicas ven el bautismo como testimonio público de una salvación ya recibida por la fe, y no como parte de ella.',
  app:'El bautismo no es un rito vacío: identifica al creyente con la muerte, sepultura y resurrección de Cristo y lo llama a andar en vida nueva (Romanos 6:4).',
  q:['¿Por qué es relevante que Mateo 28:19 diga «el nombre» en singular?','¿Qué tienen en común los relatos de Hechos 2, 8, 10 y 19?','¿Por qué se bautizó de nuevo a los discípulos de Éfeso (Hechos 19:1-5)?','¿Qué imagen usa Romanos 6:3-4 para el bautismo?']},
 {id:'espiritu',title:'El bautismo del Espíritu Santo',cat:'Bautismo del Espíritu Santo',
  obj:'Estudiar la promesa del Espíritu Santo y los relatos de Hechos donde se describe su recepción.',
  refs:['Jl 2:28','Mt 3:11','Hch 1:5','Hch 1:8','Hch 2:1-4','Hch 2:38-39','Hch 8:14-17','Hch 10:44-46','Hch 19:6'],
  ctx:'Joel profetiza un derramamiento del Espíritu «sobre toda carne». Juan el Bautista anuncia a uno que bautizará con Espíritu Santo. En Hechos 1 Jesús promete ese bautismo a los discípulos, y en Hechos 2 Pedro identifica lo ocurrido en Pentecostés con la profecía de Joel.',
  obs:'En Hechos 2, 10 y 19 el texto dice expresamente que quienes recibieron el Espíritu hablaron en lenguas. En Hechos 8 el texto no describe lo que se vio u oyó, aunque indica que la recepción del Espíritu fue perceptible para Simón (8:18). Hechos 2:39 extiende la promesa «a todos los que están lejos».',
  doc:'La postura apostólica unicitaria enseña que el bautismo del Espíritu Santo es la promesa para todo creyente y parte de la experiencia de salvación del Nuevo Testamento (nacer «del agua y del Espíritu», Juan 3:5). La evidencia inicial es hablar en otras lenguas, como en los relatos de Hechos. El Espíritu da poder para testificar (Hechos 1:8) y para una vida santa.',
  alt:'Otros pentecostales coinciden en las lenguas como evidencia inicial, pero entienden el bautismo del Espíritu como una experiencia posterior a la salvación. Muchas iglesias evangélicas enseñan que todo creyente recibe el Espíritu al creer, sin señal necesaria. La postura cesacionista sostiene que el don de lenguas cesó con la era apostólica.',
  app:'La promesa sigue vigente (Hechos 2:39). Se busca con fe, arrepentimiento y oración, y se vive en poder para testificar y en santidad.',
  q:['¿Cómo conecta Pedro lo ocurrido en Pentecostés con Joel 2:28?','¿Qué elemento común aparece en Hechos 2:4, 10:46 y 19:6?','¿Qué indica Hechos 8:18 sobre la recepción del Espíritu en Samaria?','¿A quiénes alcanza la promesa según Hechos 2:39?']},
 {id:'nombre',title:'El nombre de Jesucristo',cat:'Nombre de Jesucristo',
  obj:'Estudiar qué significa el nombre de Jesús en la Escritura y por qué ocupa un lugar central en la fe y la práctica apostólica.',
  refs:['Mt 1:21','Jn 5:43','Jn 17:6','Jn 14:13-14','Hch 4:12','Fil 2:9-11','Col 3:17'],
  ctx:'En la Biblia, el nombre expresa identidad, carácter y autoridad. Mateo 1:21 explica el nombre que el ángel dio a José. En el Evangelio de Juan, Jesús habla del nombre del Padre y del suyo propio. Hechos 4 ocurre ante el concilio, después de la sanidad del cojo en el nombre de Jesús (Hechos 3:6, 16). Filipenses 2 cierra un himno sobre la humillación y exaltación de Cristo.',
  obs:'El nombre se da con una razón: «porque él salvará á su pueblo de sus pecados» (Mateo 1:21). Jesús dice: «Yo he venido en nombre de mi Padre» (Juan 5:43) y «He manifestado tu nombre» (Juan 17:6). Pedro declara que «no hay otro nombre debajo del cielo… en que podamos ser salvos» (Hechos 4:12). Pablo manda hacer todo «en el nombre del Señor Jesús» (Colosenses 3:17).',
  doc:'La postura apostólica unicitaria enseña que Jesús es el nombre en que Dios se ha revelado para la salvación: el Hijo vino en el nombre del Padre y manifestó ese nombre. Por eso la iglesia apostólica oraba, sanaba, echaba fuera demonios y bautizaba en el nombre de Jesús. Invocar su nombre no es una fórmula mágica, sino apelar a la autoridad y la presencia de Dios revelado en Cristo.',
  alt:'Otras tradiciones entienden «el nombre» en estos pasajes sobre todo como autoridad y representación, y distinguen el nombre de Jesús del nombre del Padre y del Espíritu Santo. Todas las tradiciones cristianas reconocen que Hechos 4:12 afirma la exclusividad de la salvación en Cristo.',
  app:'El nombre de Jesús da confianza en la oración (Juan 14:13-14) y responsabilidad en la conducta: lo que se hace «en su nombre» debe reflejar su carácter.',
  q:['¿Qué relación hay entre el significado del nombre y la misión de Jesús en Mateo 1:21?','¿Qué quiere decir Jesús con venir «en nombre de mi Padre» (Juan 5:43)?','¿En qué contexto pronuncia Pedro Hechos 4:12?','¿Qué cosas hace la iglesia «en el nombre de Jesús» en el libro de los Hechos?']},
 {"id": "arrepentimiento", "title": "El arrepentimiento", "cat": "Arrepentimiento y conversión", "obj": "Entender qué es el arrepentimiento bíblico, por qué es el primer paso del nuevo nacimiento y cómo se vive cada día.", "refs": ["Hch 2:37-38", "Hch 3:19", "Lc 13:3", "2 Co 7:9-10", "Sal 51:1-4", "Lc 15:17-20", "Hch 17:30", "1 Jn 1:9"], "ctx": "Juan el Bautista empezó su ministerio diciendo «arrepentíos» (Mt 3:2), Jesús predicó lo mismo (Mt 4:17), y el primer mandato de Pedro en Pentecostés, cuando la multitud preguntó «¿qué haremos?», fue «arrepentíos» (Hch 2:37-38). En hebreo, la idea principal es shub, «volverse»; en griego, metánoia, «cambio de mente».", "obs": "Los oyentes de Pedro «fueron compungidos de corazón» antes de recibir el mensaje completo (Hch 2:37). Pablo distingue la tristeza «que es según Dios», que obra arrepentimiento para salvación, de la «tristeza del mundo», que obra muerte (2 Co 7:10). El hijo pródigo «volvió en sí», reconoció su pecado y se levantó para volver al padre (Lc 15:17-20).", "doc": "Para la fe pentecostal apostólica, el arrepentimiento es el primer elemento del nuevo nacimiento, según Hechos 2:38: arrepentimiento, bautismo en agua en el nombre de Jesucristo y recepción del Espíritu Santo. No es solo sentir remordimiento: es un cambio de mente y de dirección que nace de la fe en Cristo y del convencimiento del Espíritu (Jn 16:8). Por el arrepentimiento el pecador se aparta del pecado y se vuelve a Dios, quien perdona y limpia (1 Jn 1:9). El creyente también vive en actitud de arrepentimiento cuando falla.", "alt": "Algunas tradiciones evangélicas enseñan que basta con creer y hacer una oración de fe para ser salvo, y ven el bautismo y el Espíritu Santo como pasos posteriores. La Iglesia católica une el arrepentimiento al sacramento de la confesión ante un sacerdote.", "app": "El arrepentimiento verdadero se nota en la vida: deja el pecado, repara el daño cuando es posible y produce «frutos dignos de arrepentimiento» (Lc 3:8).", "secs": [["1. Qué es el arrepentimiento", "Es un cambio profundo en tres partes de la persona. En la mente: reconozco que he pecado contra Dios (Sal 51:4). En el corazón: siento dolor por haber ofendido a Dios, no solo por las consecuencias (2 Co 7:10). En la voluntad: decido dejar el pecado y volverme a Dios (Is 55:7). Si falta alguna de las tres, no es arrepentimiento completo."], ["2. Lo que no es", "No es solo remordimiento: Judas sintió remordimiento, pero no se volvió a Dios (Mt 27:3-5). No es solo miedo al castigo. No es una promesa de mejorar con nuestras fuerzas. No es hacer penitencia para pagar el pecado: el precio lo pagó Cristo."], ["3. Por qué es necesario", "Porque todos pecaron (Ro 3:23) y Dios «manda a todos los hombres en todo lugar que se arrepientan» (Hch 17:30). Jesús advirtió: «si no os arrepintiereis, todos pereceréis igualmente» (Lc 13:3). Sin arrepentimiento no hay perdón (Hch 3:19)."], ["4. Cómo se produce", "Dios toma la iniciativa: su bondad nos guía al arrepentimiento (Ro 2:4). La predicación de la Palabra compunge el corazón (Hch 2:37) y el Espíritu Santo convence de pecado (Jn 16:8). El ser humano responde confesando y apartándose (Pr 28:13)."], ["5. Ejemplos bíblicos", "David, después de su pecado con Betsabé, oró con el Salmo 51. Nínive se arrepintió con ayuno y se apartó de su mal camino, y Dios tuvo misericordia (Jon 3:10). Zaqueo devolvió lo robado (Lc 19:8). Pedro lloró amargamente después de negar a Jesús y fue restaurado (Lc 22:62; Jn 21:15-17)."], ["6. Los frutos", "Confesión sincera. Abandono del pecado. Restitución cuando se puede. Perdón a otros. Cambio de amistades y costumbres que llevan al pecado. Hambre de Dios y de su Palabra."], ["7. El paso siguiente", "Pedro no se detuvo en el arrepentimiento: «y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo» (Hch 2:38). El arrepentimiento abre la puerta a la obediencia completa del evangelio."]], "vida": ["Pide a Dios que te muestre lo que necesitas dejar (Sal 139:23-24) y anótalo en privado.", "Confiesa a Dios cada pecado por nombre, sin excusas.", "Si dañaste a alguien, pide perdón y repara lo que puedas esta semana.", "Aléjate de las ocasiones que te hacen caer.", "Si aún no te has bautizado en el nombre de Jesús ni has recibido el Espíritu Santo, habla con tu pastor."], "memo": "Hch 3:19", "q": ["¿En qué se diferencian el remordimiento de Judas y el arrepentimiento de Pedro?", "¿Qué tres partes de la persona cambian en el arrepentimiento?", "¿Qué papel tiene el Espíritu Santo según Juan 16:8?", "¿Qué frutos de arrepentimiento ves en Zaqueo?", "¿Qué paso de Hechos 2:38 te falta obedecer?"]},
 {id:'dones',title:'Los dones espirituales',cat:'Dones espirituales',
  obj:'Conocer los dones del Espíritu descritos en el Nuevo Testamento, su propósito y su vigencia.',
  refs:['1 Co 12:4-11','1 Co 12:31','1 Co 14:1','Ro 12:6-8','Ef 4:11-12','1 P 4:10','1 Co 13:8-10'],
  ctx:'Pablo escribe a una iglesia de Corinto que tenía dones abundantes pero desorden en su uso (1 Corintios 12–14). Romanos 12 y 1 Pedro 4 tratan los dones en el contexto de la vida comunitaria. Efesios 4 habla de los ministerios dados a la iglesia para su edificación.',
  obs:'1 Corintios 12:8-10 enumera nueve manifestaciones: palabra de sabiduría, palabra de ciencia, fe, dones de sanidades, operaciones de milagros, profecía, discreción de espíritus, géneros de lenguas e interpretación de lenguas. Se dan «para provecho» (12:7) y el Espíritu los reparte «como quiere» (12:11). Pablo manda procurarlos (12:31; 14:1), y en 1 Corintios 13 los coloca bajo la primacía de la caridad (el amor).',
  doc:'La postura pentecostal apostólica unicitaria enseña que los dones del Espíritu siguen vigentes en la iglesia y deben procurarse con amor y orden. Se entiende que «lo que es perfecto» (1 Corintios 13:10) se refiere al estado futuro de la venida del Señor, no al cierre del canon bíblico, por lo que los dones continúan hasta entonces. Su fin es edificar la iglesia, no exaltar a quien los ejerce.',
  alt:'La postura cesacionista sostiene que los dones de revelación y señal (profecía, lenguas, sanidades) cesaron con los apóstoles o con la conclusión del Nuevo Testamento, e identifica «lo perfecto» con la Escritura completa o con la madurez de la iglesia. Otras iglesias aceptan los dones pero no los practican públicamente.',
  app:'Cada creyente ha recibido gracia para servir (1 Pedro 4:10). Busca los dones con el propósito de edificar a otros, y somételos siempre al amor y al orden de 1 Corintios 13–14.',
  q:['¿Qué propósito de los dones se repite en 1 Corintios 12:7 y Efesios 4:12?','¿Por qué Pablo coloca 1 Corintios 13 entre los capítulos 12 y 14?','¿Qué opciones de interpretación hay para «lo que es perfecto» en 1 Corintios 13:10?','¿Qué diferencia hay entre las listas de 1 Corintios 12 y Romanos 12?']},
 {id:'fruto',title:'El fruto del Espíritu',cat:'Fruto del Espíritu',
  obj:'Estudiar el carácter que el Espíritu Santo produce en el creyente y su relación con andar en el Espíritu.',
  refs:['Ga 5:16-17','Ga 5:22-25','Jn 15:4-5','Mt 7:16-20','Ef 5:9'],
  ctx:'En Gálatas 5 Pablo contrasta la libertad cristiana con dos extremos: el legalismo y el libertinaje, y opone las «obras de la carne» (5:19-21) al «fruto del Espíritu». En Juan 15, durante la última cena, Jesús usa la imagen de la vid. En Mateo 7, al final del Sermón del Monte, advierte contra los falsos profetas.',
  obs:'Pablo habla del «fruto» en singular, con nueve rasgos: caridad, gozo, paz, tolerancia, benignidad, bondad, fe, mansedumbre y templanza (Gálatas 5:22-23). Lo une a «andar en el Espíritu» (5:16, 25). Jesús enseña que el fruto depende de permanecer en él: «sin mí nada podéis hacer» (Juan 15:5), y que por los frutos se conoce el árbol (Mateo 7:20).',
  doc:'Desde la fe apostólica, el bautismo del Espíritu Santo no es solo poder para servir, sino el inicio de una vida transformada. El fruto del Espíritu es la evidencia continua de esa vida: los dones muestran el poder de Dios, y el fruto muestra su carácter. Ambos deben ir juntos; un don sin fruto no agrada a Dios (1 Corintios 13:1-3).',
  alt:'Las distintas tradiciones coinciden ampliamente en este tema. Algunas enfatizan el fruto como resultado gradual de la santificación; otras como manifestación inmediata de la nueva naturaleza, que crece con la madurez.',
  app:'El fruto no se fabrica con esfuerzo propio, se cultiva permaneciendo en Cristo. Elige uno de los nueve rasgos en el que necesites crecer y ora por él esta semana.',
  q:['¿Por qué Pablo dice «fruto» y no «frutos»?','¿Qué relación hay entre andar en el Espíritu y no satisfacer la carne (Gálatas 5:16-17)?','¿Qué condición pone Jesús para llevar fruto en Juan 15:4-5?','¿Cómo se relacionan los dones (1 Corintios 12) y el fruto (Gálatas 5)?']},
 {id:'santidad',title:'Santidad y consagración',cat:'Santidad y consagración',
  obj:'Estudiar el llamado bíblico a la santidad, su fundamento en el carácter de Dios y su expresión en la vida del creyente.',
  refs:['Lv 11:44','1 P 1:15-16','He 12:14','Ro 12:1-2','2 Co 7:1','1 Ts 4:3-7'],
  ctx:'Levítico presenta las leyes de pureza que separaban a Israel de las naciones. Pedro cita ese mandato y lo aplica a creyentes dispersos entre pueblos paganos. Romanos 12 comienza la sección práctica de la carta, después de once capítulos de doctrina. 1 Tesalonicenses 4 se dirige a una iglesia joven en una ciudad griega con costumbres sexuales distintas de las cristianas.',
  obs:'El fundamento es el carácter de Dios: «seréis santos, porque yo soy santo» (Levítico 11:44; 1 Pedro 1:16). Hebreos dice que sin santidad «nadie verá al Señor» (12:14). Pablo pide presentar el cuerpo «en sacrificio vivo, santo» y no conformarse «á este siglo» (Romanos 12:1-2). La santificación incluye la pureza sexual y el trato justo al hermano (1 Tesalonicenses 4:3-7) y abarca «carne y espíritu» (2 Corintios 7:1).',
  doc:'La fe pentecostal apostólica unicitaria enseña que la santidad es tanto una obra de Dios en el creyente como un estilo de vida visible: separación del pecado y del espíritu del mundo, y consagración a Dios en el cuerpo, la mente, la conducta, la apariencia y las diversiones. Las normas prácticas de cada iglesia buscan aplicar principios como la modestia (1 Timoteo 2:9-10) y la diferencia entre lo santo y lo profano, y deben enseñarse a partir de esos principios bíblicos.',
  alt:'Muchas iglesias evangélicas enfatizan la santidad interior y la ética, pero dejan las normas de apariencia y costumbres a la conciencia individual. Las tradiciones wesleyanas hablan de una santificación completa como experiencia; las reformadas, de un proceso progresivo que dura toda la vida.',
  app:'La santidad nace de la gratitud por la misericordia de Dios (Romanos 12:1), no del miedo. Pregúntate qué influencias de «este siglo» moldean tu manera de pensar y qué cambio concreto te pide Dios.',
  q:['¿Qué fundamento da Dios para el llamado a la santidad en Levítico 11:44 y 1 Pedro 1:16?','¿Qué significa presentar el cuerpo como «sacrificio vivo» (Romanos 12:1)?','¿Qué áreas concretas menciona 1 Tesalonicenses 4:3-7?','¿Cómo se distingue un principio bíblico de su aplicación en una norma de la iglesia?']},
 {id:'gracia',title:'Salvación y gracia',cat:'Salvación y gracia',
  obj:'Entender la salvación como obra de la gracia de Dios y la respuesta de fe obediente que presenta el Nuevo Testamento.',
  refs:['Ro 3:23-24','Ro 6:23','Ef 2:8-10','Tit 2:11-12','Tit 3:5','Jn 3:5','Mr 16:16','Stg 2:17'],
  ctx:'Romanos 3 concluye que judíos y gentiles están bajo pecado y presenta la justificación en Cristo. Efesios 2 describe el paso de la muerte espiritual a la vida. Tito 2 y 3 unen la gracia con una vida transformada. En Juan 3 Jesús habla con Nicodemo sobre el nuevo nacimiento. Santiago 2 corrige una fe que no se traduce en obras.',
  obs:'Todos pecaron (Romanos 3:23) y son justificados «gratuitamente por su gracia» (3:24). La salvación es «por gracia… por la fe… no por obras» (Efesios 2:8-9), pero tiene como fin las buenas obras (2:10). La gracia enseña a renunciar a la impiedad (Tito 2:11-12). Tito 3:5 menciona «el lavacro de la regeneración» y «la renovación del Espíritu Santo», y Juan 3:5 nacer «de agua y del Espíritu». Santiago dice que la fe sin obras «es muerta» (2:17).',
  doc:'La postura apostólica unicitaria enseña que la salvación es por gracia mediante la fe, y que la fe bíblica es obediente: responde al evangelio con arrepentimiento, bautismo en agua en el nombre de Jesucristo y recepción del Espíritu Santo (Hechos 2:38), que juntos forman el nuevo nacimiento de agua y Espíritu (Juan 3:5). Estos pasos no son obras de mérito humano, sino la respuesta que Dios mismo estableció; el poder salvador es solo de Dios.',
  alt:'En la tradición evangélica más amplia, la salvación ocurre en el momento de creer, y el bautismo y la plenitud del Espíritu son pasos posteriores de obediencia. La tradición católica y la ortodoxa entienden el bautismo como sacramento de regeneración, normalmente administrado con la fórmula trinitaria. Todas afirman que la salvación es por gracia.',
  app:'La gracia no es licencia para pecar, sino poder para vivir de otra manera (Tito 2:12). Agradece lo que Dios hizo y responde con una obediencia que nace de la fe.',
  q:['¿Qué significa ser justificado «gratuitamente» (Romanos 3:24)?','¿Cómo se relacionan Efesios 2:8-9 y 2:10?','¿Qué elementos del nuevo nacimiento aparecen en Juan 3:5 y Tito 3:5?','¿Cómo se armonizan Efesios 2:8-9 y Santiago 2:17?']},
 {id:'iglesia',title:'La iglesia y los ministerios',cat:'Iglesia y ministerios',
  obj:'Estudiar la naturaleza de la iglesia, su vida comunitaria y los ministerios que Dios le ha dado.',
  refs:['Mt 16:18','Hch 2:41-47','1 Co 12:12-13','Ef 2:20','Ef 4:11-12','Hch 20:28','1 Ti 3:1-7','He 10:25'],
  ctx:'En Mateo 16 Jesús responde a la confesión de Pedro. Hechos 2 describe la primera comunidad después de Pentecostés. Pablo usa la imagen del cuerpo para una iglesia dividida (1 Corintios 12). En Hechos 20 se despide de los ancianos de Éfeso, y en 1 Timoteo 3 da instrucciones para elegir líderes.',
  obs:'Jesús dice «edificaré mi iglesia» (Mateo 16:18): la iglesia es suya. La primera iglesia perseveraba «en la doctrina de los apóstoles, y en la comunión, y en el partimiento del pan, y en las oraciones» (Hechos 2:42). Por un Espíritu todos son bautizados «en un cuerpo» (1 Corintios 12:13). Cristo dio apóstoles, profetas, evangelistas, pastores y doctores «para perfección de los santos» (Efesios 4:11-12). El obispo debe ser irreprensible y «apto para enseñar» (1 Timoteo 3:2).',
  doc:'La fe apostólica entiende la iglesia como el cuerpo de los que han nacido de agua y del Espíritu, edificada sobre el fundamento de los apóstoles y profetas, con Jesucristo como piedra angular (Efesios 2:20). La doctrina apostólica es la norma de su enseñanza. Los ministerios de Efesios 4 siguen vigentes para equipar a los santos, y cada miembro tiene una función en el cuerpo.',
  alt:'Las tradiciones difieren en el gobierno de la iglesia (episcopal, presbiteriano, congregacional), en si los ministerios de apóstol y profeta continúan hoy y en los requisitos para ser parte de la iglesia (fe, bautismo, confirmación).',
  app:'La vida cristiana no se vive aislada (Hebreos 10:25). Pregúntate cuál es tu función en el cuerpo y cómo puedes servir en tu congregación.',
  q:['¿Qué cuatro prácticas de Hechos 2:42 siguen siendo esenciales hoy?','¿Qué enseña la imagen del cuerpo sobre la unidad y la diversidad?','¿Para qué da Cristo los ministerios según Efesios 4:12?','¿Qué cualidades de 1 Timoteo 3:1-7 son de carácter y cuáles de capacidad?']},
 {id:'oracion',title:'Oración y ayuno',cat:'Oración y ayuno',
  obj:'Estudiar la enseñanza bíblica sobre la oración y el ayuno como disciplinas de la vida espiritual.',
  refs:['Mt 6:6','Mt 6:16-18','Lc 18:1','Fil 4:6-7','1 Ts 5:17','Is 58:6','Hch 13:2-3','Mr 9:29'],
  ctx:'Mateo 6 forma parte del Sermón del Monte, donde Jesús enseña sobre la limosna, la oración y el ayuno practicados ante Dios y no para ser vistos. Isaías 58 denuncia un ayuno religioso sin justicia. Hechos 13 narra cómo la iglesia de Antioquía apartó a Bernabé y a Saulo.',
  obs:'Jesús dice «cuando oras» y «cuando ayunáis» (Mateo 6:6, 16): da por hecho que sus discípulos lo harán. La oración debe ser constante: «orar siempre, y no desmayar» (Lucas 18:1), «Orad sin cesar» (1 Tesalonicenses 5:17). En Antioquía la dirección del Espíritu llegó mientras ministraban y ayunaban (Hechos 13:2). Nota textual: en Marcos 9:29 la RV1909 dice «oración y ayuno», pero varios manuscritos antiguos no incluyen «y ayuno».',
  doc:'La fe pentecostal apostólica practica la oración diaria, personal y congregacional, y el ayuno como disciplina de consagración, humillación y búsqueda de Dios. El ayuno no compra favores de Dios, sino que dispone al creyente para buscarle, discernir su voluntad y enfrentar la batalla espiritual. Debe ir acompañado de justicia y misericordia (Isaías 58:6).',
  alt:'La mayoría de las tradiciones cristianas practican la oración y reconocen el ayuno; difieren en la frecuencia, la forma (ayunos litúrgicos en fechas fijas o ayunos personales) y la importancia que le dan.',
  app:'Fija un tiempo diario de oración en lo secreto (Mateo 6:6) y considera un ayuno con un propósito definido, unido a un acto concreto de misericordia (Isaías 58).',
  q:['¿Qué corrige Jesús en la manera de orar y ayunar en Mateo 6?','¿Qué tipo de ayuno agrada a Dios según Isaías 58:6?','¿Qué ocurrió mientras la iglesia de Antioquía ayunaba (Hechos 13:2-3)?','¿Cómo cumplir «orad sin cesar» en una vida ocupada?']},
 {id:'evangelizacion',title:'La evangelización',cat:'Evangelización',
  obj:'Estudiar el mandato de anunciar el evangelio, su contenido y el poder que Dios da para cumplirlo.',
  refs:['Mt 28:19-20','Mr 16:15','Lc 24:46-48','Hch 1:8','Ro 1:16','Ro 10:13-15','Hch 8:4-5','2 Ti 4:2'],
  ctx:'Los cuatro textos de la comisión (Mateo 28, Marcos 16, Lucas 24 y Hechos 1) son palabras de Jesús resucitado antes de su ascensión. Hechos 8 narra cómo la persecución en Jerusalén esparció a los creyentes. Romanos 10 trata la responsabilidad de anunciar a Cristo, y 2 Timoteo 4 es parte de la última carta de Pablo.',
  obs:'El alcance es universal: «todos los Gentiles», «todo el mundo», «toda criatura», «todas las naciones», «lo último de la tierra». El contenido incluye la muerte y resurrección de Cristo, y el arrepentimiento y la remisión de pecados «en su nombre» (Lucas 24:46-47). El poder viene del Espíritu Santo (Hechos 1:8). Pablo pregunta: «¿cómo oirán sin haber quien les predique?» (Romanos 10:14). Los creyentes esparcidos, no solo los apóstoles, anunciaban la palabra (Hechos 8:4).',
  doc:'La fe apostólica entiende la evangelización como responsabilidad de cada creyente lleno del Espíritu. El mensaje es el evangelio completo de Hechos 2:38: arrepentimiento, bautismo en el nombre de Jesucristo y don del Espíritu Santo, confirmado con señales cuando Dios quiere (Marcos 16:17-20). Discipular («enseñándoles que guarden todas las cosas», Mateo 28:20) es parte del mandato.',
  alt:'Todas las tradiciones cristianas aceptan la gran comisión. Difieren en el contenido que enfatizan (fe personal, sacramentos, transformación social) y en los métodos.',
  app:'Ora por tres personas concretas con quienes compartir tu fe, y prepárate para explicar con tus palabras y con la Escritura lo que Dios hizo en tu vida.',
  q:['¿Qué elementos comunes tienen los cinco textos de la comisión?','¿Qué contenido del mensaje aparece en Lucas 24:46-48?','¿De dónde viene el poder para testificar según Hechos 1:8?','¿Quiénes evangelizaban en Hechos 8:4 y qué aprendemos de ello?']},
 {"id": "panorama-escatologia", "title": "Panorama de la escatología pentecostal: el orden de los acontecimientos", "cat": "Escatología", "obj": "Ver en conjunto el plan profético de Dios según la enseñanza pentecostal más difundida: desde los postreros días y el derramamiento del Espíritu hasta el arrebatamiento, la tribulación, la venida en gloria, el milenio, el juicio final y la eternidad.", "refs": ["Hch 2:16-17", "1 Ts 4:16-17", "Mt 24:21", "Ap 19:11-16", "Ap 20:4-6", "Ap 20:11-15", "Ap 21:1-4", "2 P 3:9-10"], "ctx": "«Escatología» viene del griego éskhatos, «último», y logos, «estudio»: es la doctrina de las últimas cosas. La profecía bíblica es abundante: Daniel, Ezequiel, Zacarías, el sermón de Jesús en el monte de los Olivos (Mt 24–25; Mr 13; Lc 21), las cartas a los tesalonicenses y el Apocalipsis. El movimiento pentecostal nació a comienzos del siglo XX con una fuerte conciencia de vivir en los últimos tiempos: veía en el derramamiento del Espíritu una señal de que Cristo viene pronto.", "obs": "Pedro explicó Pentecostés con la profecía de Joel: «en los postreros días, dice Dios, derramaré de mi Espíritu sobre toda carne» (Hch 2:17). Los «postreros días» comenzaron entonces y llegarán a su fin con la venida del Señor. El Apocalipsis presenta una secuencia: juicios sobre la tierra (Ap 6–18), la venida de Cristo (Ap 19), mil años de reinado (Ap 20:1-6), la rebelión final y el juicio (Ap 20:7-15) y la nueva creación (Ap 21–22). Pedro explica por qué Dios espera: no quiere que nadie perezca (2 P 3:9).", "doc": "Los Artículos de fe de la Iglesia Pentecostal Unida Internacional confiesan el traslado (arrebatamiento) de los santos, la segunda venida de Cristo, el reinado milenial y el juicio eterno, y permiten diversidad de opiniones sobre el momento del arrebatamiento. La enseñanza más difundida en las iglesias pentecostales apostólicas, y la que sigue este estudio, es premilenial y pretribulacional. El orden es: (1) la era de la iglesia y el derramamiento del Espíritu en los postreros días; (2) el arrebatamiento de la iglesia; (3) en el cielo, el tribunal de Cristo y las bodas del Cordero, mientras en la tierra ocurre la gran tribulación de siete años; (4) la venida de Cristo en gloria con sus santos y la batalla de Armagedón; (5) Satanás atado y el reino milenial de Cristo en la tierra; (6) Satanás suelto por poco tiempo y la rebelión final; (7) el juicio del gran trono blanco; (8) los cielos nuevos y la tierra nueva. En toda esta historia, el que viene, reina y juzga es Jesucristo, el único Dios manifestado en carne: «Yo soy el Alpha y la Omega… el Todopoderoso» (Ap 1:8).", "alt": "Premilenarismo postribulacional: la iglesia pasa por la tribulación y es arrebatada al final, cuando Cristo viene. Mesotribulacional o pre-ira: arrebatamiento en medio o antes de la ira final. Amilenarismo: el milenio es simbólico y representa el reino de Cristo en la era presente; habrá una sola venida seguida del juicio final. Postmilenarismo: el evangelio transformará al mundo y Cristo vendrá después de una era de paz. Preterismo: muchas profecías se cumplieron en el año 70 con la destrucción de Jerusalén.", "app": "La profecía no es para satisfacer la curiosidad ni para fijar fechas, sino para vivir preparados, trabajar en la cosecha y tener esperanza: «Ciertamente, vengo en breve. Amén, sea así. Ven, Señor Jesús» (Ap 22:20).", "secs": [["1. Cómo interpretar la profecía", "Interpretar en sentido normal, salvo cuando el texto indica que usa símbolos; y explicar los símbolos con la misma Biblia (por ejemplo, Ap 1:20 dice que las estrellas son ángeles y los candeleros iglesias; Ap 17:9, 18 explica la mujer y los montes). Distinguir lo que ya se cumplió (como el nacimiento de Cristo en Belén, Mi 5:2) de lo que falta. No fijar fechas (Mt 24:36; Hch 1:7). Mantener el centro: el Apocalipsis es «la revelación de Jesucristo» (Ap 1:1). Y ser humildes: «en parte conocemos, y en parte profetizamos» (1 Co 13:9)."], ["2. Los postreros días y la lluvia del Espíritu", "Los postreros días comenzaron con la primera venida de Cristo y Pentecostés (He 1:2; Hch 2:17). Son el tiempo de la iglesia, de la gracia y de la predicación del evangelio a todas las naciones (Mt 24:14). El derramamiento del Espíritu con lenguas, sanidades y dones es una marca de esta era, y los pentecostales creen que se intensificará antes del fin (Jl 2:23, 28; Stg 5:7-8)."], ["3. Las señales de los tiempos", "Engaño religioso y falsos cristos (Mt 24:4-5, 24), guerras, hambres, pestes y terremotos (Mt 24:6-7), persecución (Mt 24:9), aumento de la maldad y enfriamiento del amor (Mt 24:12), tiempos peligrosos con personas amadoras de sí mismas y del dinero (2 Ti 3:1-5), apostasía (2 Ts 2:3; 1 Ti 4:1), burladores (2 P 3:3-4), aumento de la ciencia y de los viajes (Dn 12:4) y una sociedad despreocupada como en los días de Noé (Mt 24:37-39). Muchos ven también una señal en la restauración de Israel como nación en 1948 (Ez 37:21-22; Mt 24:32-33). Las señales son para velar, no para calcular."], ["4. El arrebatamiento de la iglesia", "Cristo desciende del cielo con voz de mando y trompeta de Dios; los muertos en Cristo resucitan primero; los creyentes vivos son transformados en un instante y arrebatados juntamente con ellos para recibir al Señor en el aire (1 Ts 4:16-17; 1 Co 15:51-52). Es la esperanza bienaventurada (Tit 2:13), inminente y sin aviso, como ladrón en la noche (1 Ts 5:2). La iglesia no está destinada a la ira (1 Ts 5:9; Ap 3:10). (Ver el estudio «La segunda venida de Cristo».)"], ["5. En el cielo: el tribunal de Cristo y las bodas del Cordero", "Después del arrebatamiento, los creyentes comparecen ante el tribunal de Cristo, no para ser condenados, sino para recibir según lo que hicieron (2 Co 5:10; 1 Co 3:12-15). Luego se celebran las bodas del Cordero: la iglesia, vestida de lino fino, que son las acciones justas de los santos, se une con su Señor (Ap 19:7-9). (Ver el estudio «Los juicios finales y el estado eterno».)"], ["6. En la tierra: la gran tribulación", "Siete años que corresponden a la semana setenta de Daniel (Dn 9:27). El anticristo hace un pacto con Israel y a la mitad lo rompe; exige adoración y la marca de la bestia (Ap 13). Dios derrama los juicios de los sellos, las trompetas y las copas (Ap 6–16). Aun entonces muchos se convierten, aunque a costa de la vida (Ap 7:9-14). (Ver el estudio «La gran tribulación».)"], ["7. Armagedón y la venida en gloria", "Las naciones se reúnen contra Jerusalén en el lugar llamado Armagedón (Ap 16:16; Zac 14:2). Entonces Cristo aparece en el cielo sobre un caballo blanco, con los ejércitos celestiales, y su nombre es «Rey de reyes y Señor de señores» (Ap 19:11-16). Todo ojo le verá (Ap 1:7); sus pies se posan sobre el monte de los Olivos (Zac 14:4). La bestia y el falso profeta son lanzados al lago de fuego (Ap 19:20). Israel mira «á mí, á quien traspasaron» (Zac 12:10) y es salvo (Ro 11:26)."], ["8. El milenio", "Satanás es atado y encerrado en el abismo por mil años (Ap 20:1-3). Cristo reina sobre la tierra con sus santos (Ap 20:4-6) desde Jerusalén, con justicia y paz (Is 2:2-4; Is 11:1-9; Zac 14:9). Es el cumplimiento de las promesas hechas a Israel y la demostración de que solo el gobierno de Dios trae verdadera paz. (Ver el estudio «El milenio».)"], ["9. La rebelión final", "Al terminar los mil años Satanás es suelto por poco tiempo y engaña a las naciones (Gog y Magog), que rodean el campamento de los santos; desciende fuego del cielo y los consume, y el diablo es lanzado al lago de fuego para siempre (Ap 20:7-10). Esto muestra que, aun bajo un reinado perfecto, el corazón humano necesita ser transformado: el problema no es solo el ambiente, sino el pecado."], ["10. El juicio final y la eternidad", "Los muertos que no tuvieron parte en la primera resurrección se levantan y son juzgados ante el gran trono blanco según sus obras; el que no se halla inscrito en el libro de la vida es lanzado al lago de fuego, que es la muerte segunda (Ap 20:11-15). Después Dios hace cielos nuevos y tierra nueva, y la nueva Jerusalén desciende: Dios mismo mora con los hombres, enjuga toda lágrima y ya no hay muerte (Ap 21:1-4)."], ["11. Israel en el plan de Dios", "Pablo enseña que Dios no ha desechado a su pueblo: Israel ha sido endurecido en parte «hasta que haya entrado la plenitud de los gentiles; y luego todo Israel será salvo» (Ro 11:1, 25-26). Las promesas a Abraham y a David tienen un cumplimiento futuro (Lc 1:32-33; Hch 1:6-7). Por eso la escatología pentecostal da a Israel un lugar importante en los últimos tiempos, sin olvidar que la salvación es para judíos y gentiles por medio de la fe en Jesucristo (Ro 10:12-13)."], ["12. Línea del tiempo resumida", "Era de la iglesia (postreros días, derramamiento del Espíritu) → arrebatamiento → [cielo: tribunal de Cristo y bodas del Cordero | tierra: gran tribulación de 7 años] → venida en gloria y Armagedón → Satanás atado → milenio (1.000 años) → Satanás suelto y rebelión final → juicio del gran trono blanco → cielos nuevos y tierra nueva, eternidad."]], "vida": ["Lee un capítulo de Apocalipsis por semana, comenzando por Ap 1, con este panorama al lado.", "Desconfía de quien ponga fechas a la venida de Cristo (Mt 24:36).", "Haz una lista de personas por las que vas a orar y a quienes vas a predicar antes de que el Señor venga.", "Examina tu vida a la luz de 1 Juan 3:2-3: la esperanza purifica.", "Ora con la iglesia primitiva: «Maranata», el Señor viene (1 Co 16:22)."], "memo": "Ap 22:20", "q": ["¿Qué significa «escatología»?", "¿Cuándo comenzaron los «postreros días», según Hechos 2:16-17?", "¿Qué principios ayudan a interpretar la profecía sin caer en especulaciones?", "Ordena los acontecimientos: milenio, arrebatamiento, juicio del gran trono blanco, tribulación, venida en gloria, nueva creación.", "¿Qué sucede en el cielo mientras en la tierra ocurre la tribulación?", "¿Qué enseña Romanos 11:25-26 sobre Israel?", "¿Cómo debe vivir hoy quien cree que Cristo viene pronto?"]},
 {id:'escatologia',title:'La segunda venida y la esperanza eterna',cat:'Escatología',
  obj:'Estudiar la promesa de la segunda venida de Jesucristo, la resurrección, el juicio y la esperanza eterna del creyente.',
  refs:['Jn 14:2-3','Hch 1:11','1 Ts 4:16-17','1 Co 15:51-52','Tit 2:13','Mt 24:36','2 P 3:9-10','Ap 20:12','Ap 21:1-4'],
  ctx:'En Juan 14 Jesús consuela a sus discípulos antes de su muerte. Hechos 1:11 son palabras de los ángeles en la ascensión. Pablo escribe a los tesalonicenses, preocupados por los creyentes que habían muerto, y a los corintios, algunos de los cuales negaban la resurrección. Apocalipsis 20–22 presenta en lenguaje visionario el juicio final y la nueva creación.',
  obs:'Jesús promete: «vendré otra vez, y os tomaré á mí mismo» (Juan 14:3). Vendrá «así… como le habéis visto ir al cielo» (Hechos 1:11). Los muertos en Cristo resucitarán primero y los vivos serán «arrebatados» (1 Tesalonicenses 4:16-17) y «transformados» (1 Corintios 15:52). La fecha nadie la sabe (Mateo 24:36). Dios espera porque no quiere «que ninguno perezca» (2 Pedro 3:9). Los muertos son juzgados «según sus obras» (Apocalipsis 20:12), y Dios enjugará toda lágrima (21:4).',
  doc:'La fe pentecostal apostólica unicitaria espera el regreso visible y personal de Jesucristo para levantar a los muertos en Cristo y transformar a los creyentes vivos (el arrebatamiento de la iglesia), seguido del juicio y del estado eterno: vida eterna con Dios para los salvos y condenación para los que rechazan el evangelio. Muchas iglesias de esta tradición enseñan un arrebatamiento antes de la gran tribulación y un reino milenial, aunque los detalles del orden de los acontecimientos se enseñan con distintos énfasis.',
  alt:'Hay varias lecturas del orden de los eventos: premilenarismo (pretribulacional, mesotribulacional o postribulacional), amilenarismo (el milenio como símbolo de la era presente) y postmilenarismo. Todas las tradiciones cristianas históricas confiesan el regreso de Cristo, la resurrección y el juicio.',
  app:'La esperanza de su venida consuela (1 Tesalonicenses 4:18) y llama a vivir en santidad y a evangelizar mientras Dios espera con paciencia (2 Pedro 3:9).',
  q:['¿Qué consuelo da Jesús en Juan 14:2-3?','¿Qué orden de acontecimientos describe 1 Tesalonicenses 4:16-17?','¿Por qué no debemos fijar fechas (Mateo 24:36)?','¿Cómo debe influir la esperanza de Apocalipsis 21:1-4 en la vida diaria?']},
 {id:'hermeneutica',title:'Hermenéutica y exégesis: cómo estudiar la Biblia',cat:'Hermenéutica y exégesis',
  obj:'Aprender principios para interpretar la Escritura con fidelidad: leer en contexto, comparar Escritura con Escritura y distinguir el texto de su interpretación.',
  refs:['2 Ti 2:15','2 Ti 3:16-17','2 P 1:20-21','Neh 8:8','Lc 24:27','Hch 17:11','Is 28:10'],
  ctx:'Pablo escribe a Timoteo, un joven pastor en Éfeso que enfrentaba falsas enseñanzas. Pedro escribe sobre el origen divino de la profecía. Nehemías 8 narra la lectura pública de la ley tras el regreso del exilio. En Lucas 24, Jesús resucitado explica las Escrituras a dos discípulos camino de Emaús. Los de Berea son elogiados por examinar lo que oían.',
  obs:'La Escritura es «inspirada divinamente» (2 Timoteo 3:16) y la profecía no vino «por voluntad humana» (2 Pedro 1:21). El obrero debe trazar bien «la palabra de verdad» (2 Timoteo 2:15). En Nehemías «leían… claramente, y ponían el sentido» (8:8). Jesús explicaba «en todas las Escrituras lo que de él decían» (Lucas 24:27). Los bereanos escudriñaban «cada día las Escrituras, si estas cosas eran así» (Hechos 17:11).',
  doc:'Principios que esta aplicación aplica en todos sus estudios: (1) leer cada pasaje en su contexto inmediato, del libro y de la historia; (2) dejar que la Escritura interprete a la Escritura, sin construir doctrinas sobre versículos aislados; (3) distinguir el texto bíblico, la observación, la interpretación doctrinal, la opinión de un autor y la aplicación; (4) buscar el sentido que el autor quiso dar a sus primeros lectores antes de aplicarlo hoy; (5) depender del Espíritu Santo, que inspiró las Escrituras, para entenderlas, sin presentar una interpretación humana como texto inspirado. Nota: Isaías 28:10 se cita a menudo como método de estudio, pero en su contexto describe una reprensión a líderes de Israel; conviene usarlo con cuidado.',
  alt:'Existen varios métodos: histórico-gramatical, teológico, canónico y redaccional, entre otros. La mayoría de los intérpretes evangélicos coinciden en los principios de contexto, género literario y analogía de la Escritura, aunque llegan a conclusiones diferentes en algunos temas.',
  app:'Antes de enseñar o aplicar un versículo, léelo con al menos un capítulo alrededor y pregúntate: ¿quién habla, a quién, por qué y qué quiso decir entonces?',
  q:['¿Qué significa «trazar bien» la palabra de verdad (2 Timoteo 2:15)?','¿Qué hacían los levitas en Nehemías 8:8 además de leer?','¿Por qué es peligroso construir una doctrina sobre un versículo aislado?','¿Qué dice el contexto de Isaías 28:9-13 sobre el uso habitual del versículo 10?']},
 {"id": "intro-biblia", "title": "Introducción a la Biblia", "cat": "Introducción a la Biblia", "obj": "Conocer qué es la Biblia, cómo está organizada, cómo llegó hasta nosotros y por qué es la autoridad final de la fe y de la vida cristiana.", "refs": ["2 Ti 3:16-17", "2 P 1:20-21", "Sal 119:105", "Sal 119:11", "Is 40:8", "Jn 5:39", "He 4:12", "Lc 24:44-45"], "ctx": "La palabra «Biblia» viene del griego biblía, «libros». Es una colección de 66 libros escritos durante unos 1.500 años, por unos 40 autores de muchos oficios (reyes, pastores, pescadores, un médico, un cobrador de impuestos), en tres idiomas: hebreo, arameo y griego. Aun así tiene un solo tema central: la redención del ser humano por medio de Jesucristo.", "obs": "Pablo afirma que «toda Escritura es inspirada divinamente» (2 Ti 3:16): literalmente, «soplada por Dios». Pedro explica que los profetas hablaron «siendo inspirados del Espíritu Santo» (2 P 1:21). Jesús dijo que las Escrituras «son las que dan testimonio de mí» (Jn 5:39) y abrió el entendimiento de sus discípulos para comprenderlas (Lc 24:45).", "doc": "La fe pentecostal apostólica cree que la Biblia es la Palabra de Dios inspirada, infalible y suficiente: la única regla de fe y conducta. Las experiencias espirituales, los sueños, las profecías y las tradiciones deben examinarse a la luz de la Escritura, y nunca ponerse por encima de ella. La Biblia se lee con el mismo Espíritu que la inspiró: por eso el estudio va unido a la oración.", "alt": "La Iglesia católica y la ortodoxa incluyen además los libros deuterocanónicos (Tobías, Judit, Sabiduría, Eclesiástico, Baruc, 1 y 2 Macabeos y añadidos a Ester y Daniel), que el judaísmo y las iglesias protestantes no aceptan como Escritura inspirada. La Iglesia católica también pone la Tradición y el Magisterio junto a la Escritura como autoridad.", "app": "Quien aprende qué es la Biblia la lee con reverencia, la estudia con orden y la obedece. No basta con oírla: hay que hacerla (Stg 1:22).", "secs": [["1. ¿Qué es la Biblia?", "Es la revelación escrita de Dios al ser humano. Dios se revela en la creación (Sal 19:1) y en la conciencia (Ro 2:15), pero solo en la Escritura nos muestra claramente su plan de salvación, su voluntad y a Jesucristo. La Biblia no es un libro de mitos ni solo de historia o de moral: es Palabra viva que obra en el que cree (He 4:12; 1 Ts 2:13)."], ["2. Inspiración", "Inspiración significa que Dios guió a los escritores por su Espíritu, de tal manera que lo que escribieron es su Palabra, sin anular la personalidad, el estilo ni el vocabulario de cada autor. Por eso Pablo escribe distinto de Juan, pero ambos escriben Palabra de Dios. La inspiración abarca toda la Escritura («toda Escritura», 2 Ti 3:16), y no solo las partes que nos parecen espirituales."], ["3. Divisiones", "Antiguo Testamento, 39 libros: Ley o Pentateuco (5: Génesis a Deuteronomio), Históricos (12: Josué a Ester), Poéticos (5: Job a Cantares), Profetas mayores (5: Isaías a Daniel) y Profetas menores (12: Oseas a Malaquías). Nuevo Testamento, 27 libros: Evangelios (4), Historia (Hechos), Epístolas de Pablo (13: Romanos a Filemón), Epístolas generales (8: Hebreos a Judas) y Profecía (Apocalipsis). Entre Malaquías y Mateo pasaron unos 400 años, llamados «años de silencio»."], ["4. Capítulos y versículos", "Los escritores originales no pusieron capítulos ni versículos. Los capítulos se atribuyen a Esteban Langton (hacia 1227) y los versículos del Nuevo Testamento a Robert Estienne (1551). La primera Biblia completa en español con esas divisiones fue la de Casiodoro de Reina (1569), revisada por Cipriano de Valera (1602): de ahí el nombre Reina-Valera. Son una ayuda para encontrar pasajes, pero conviene leer siempre el contexto completo."], ["5. El canon", "«Canon» significa vara de medir: es la lista de libros reconocidos como inspirados. El canon del Antiguo Testamento es el de la Biblia hebrea, que Jesús llamó «la ley de Moisés, los profetas y los salmos» (Lc 24:44). Los 27 libros del Nuevo Testamento fueron reconocidos por las iglesias por su origen apostólico, su acuerdo con la fe recibida y su uso en todas las congregaciones; Atanasio los enumera exactamente en el año 367."], ["6. Cómo llegó hasta nosotros", "Los originales se copiaron a mano con gran cuidado. Los rollos del mar Muerto (descubiertos desde 1947) incluyen un rollo de Isaías unos mil años más antiguo que los manuscritos hebreos conocidos hasta entonces, y su texto es prácticamente el mismo. Del Nuevo Testamento se conservan miles de manuscritos griegos, más que de cualquier otra obra antigua. Dios ha guardado su Palabra (Is 40:8; Mt 24:35)."], ["7. Tema central: Cristo", "El Antiguo Testamento anuncia a Cristo, los Evangelios lo presentan, Hechos lo predica, las epístolas lo explican y Apocalipsis lo muestra reinando. Jesús es el Verbo de Dios hecho carne (Jn 1:1, 14), y toda la Escritura apunta a Él (Lc 24:27)."], ["8. Cómo estudiarla", "Orar antes de leer. Leer con un plan (por ejemplo, un capítulo del Antiguo y uno del Nuevo Testamento cada día). Observar qué dice el texto, interpretar qué quiso decir a sus primeros lectores y aplicar qué me dice hoy. Comparar Escritura con Escritura. Anotar, memorizar y compartir lo aprendido."]], "vida": ["Separa un tiempo fijo cada día para leer la Biblia, aunque sea corto, y anota lo que Dios te habla.", "Antes de leer, ora: «Señor, abre mis ojos» (Sal 119:18).", "Memoriza un versículo por semana; empieza por 2 Timoteo 3:16.", "Cuando oigas una enseñanza, búscala en la Biblia como los de Berea (Hch 17:11).", "Obedece lo que ya entendiste: la luz crece cuando se camina en ella."], "memo": "2 Ti 3:16-17", "q": ["¿Qué significa que la Escritura es «inspirada divinamente»?", "¿Por qué la Biblia está por encima de las experiencias y las tradiciones?", "¿Cuántos libros tiene cada Testamento y en qué grupos se dividen?", "¿Cómo muestra Lucas 24:27 que Cristo es el centro de toda la Escritura?", "¿Qué plan de lectura vas a empezar esta semana?"]},
 {"id": "ley", "title": "¿Qué era la ley y para qué fue dada?", "cat": "La ley y los pactos", "obj": "Comprender qué era la ley de Moisés, por qué Dios la dio, cómo se cumple en Cristo y qué lugar tiene en la vida del creyente hoy.", "refs": ["Ex 19:5-6", "Ex 20:1-3", "Ga 3:19", "Ga 3:24-25", "Ro 3:20", "Ro 7:12", "Mt 5:17-18", "He 10:1", "Ro 8:3-4", "Jer 31:33"], "ctx": "Tres meses después de salir de Egipto, Israel llegó al monte Sinaí. Allí Dios hizo un pacto con el pueblo y le dio la ley por medio de Moisés (Ex 19–24). La palabra hebrea torá significa «instrucción» o «enseñanza». La ley llena buena parte de Éxodo, Levítico, Números y Deuteronomio, y la tradición judía cuenta en ella 613 mandamientos.", "obs": "Dios dio la ley a un pueblo que ya había redimido de Egipto (Ex 20:2): no para que se salvaran, sino para que vivieran como su pueblo. Pablo dice que la ley «fue añadida a causa de las rebeliones, hasta que viniese la simiente» (Ga 3:19), que fue «nuestro ayo para llevarnos a Cristo» (Ga 3:24) y que por ella «es el conocimiento del pecado» (Ro 3:20). Aun así, la ley es «santa, y el mandamiento santo, justo y bueno» (Ro 7:12).", "doc": "Desde la fe pentecostal apostólica, la ley de Moisés fue un pacto temporal con Israel que preparó el camino para Cristo. Jesús no vino a abrogarla sino a cumplirla (Mt 5:17): cumplió sus exigencias morales con una vida sin pecado, sus sacrificios con su muerte en la cruz y sus figuras con su persona. El creyente no se justifica por obras de la ley sino por la fe en Cristo (Ga 2:16), y no está bajo el pacto del Sinaí sino bajo el nuevo pacto (He 8:13). Sin embargo, la justicia moral que la ley expresa sigue vigente: el Espíritu Santo la escribe en el corazón (Jer 31:33) y la cumple en los que andan conforme al Espíritu (Ro 8:4). La gracia no es licencia para pecar (Ro 6:1-2).", "alt": "Algunos grupos, como los adventistas y movimientos de raíces hebreas, enseñan que el creyente debe guardar el sábado y otras partes de la ley. En el otro extremo, el antinomianismo afirma que la gracia libera de toda norma moral. Muchas tradiciones reformadas dividen la ley en moral, ceremonial y civil, y enseñan que solo la moral sigue vigente.", "app": "Conocer el propósito de la ley libra de dos errores: tratar de ganar la salvación con obras y vivir en desorden diciendo que «estamos en la gracia».", "secs": [["1. Qué era la ley", "Era el conjunto de mandamientos, estatutos y decretos que Dios dio a Israel en el Sinaí. Su centro son los Diez Mandamientos, escritos por el dedo de Dios en tablas de piedra (Ex 31:18). Junto a ellos había leyes de sacrificios y fiestas, leyes de pureza y leyes civiles para la vida de la nación."], ["2. Las tres partes, según una división tradicional", "Moral: lo que refleja el carácter santo de Dios (no matarás, no adulterarás, no hurtarás). Ceremonial: sacrificios, sacerdocio, fiestas, comidas y purificaciones, que eran «sombra de los bienes venideros» (He 10:1; Col 2:16-17). Civil: normas para gobernar a Israel como nación. La Biblia no usa esta división de forma explícita, pero ayuda a entender qué se cumplió en Cristo y qué principio permanece."], ["3. Para qué fue dada", "Revelar la santidad de Dios. Mostrar el pecado: «yo no conocí el pecado sino por la ley» (Ro 7:7). Guardar y apartar a Israel como pueblo hasta que viniera Cristo (Ga 3:23). Ser ayo, el esclavo que llevaba al niño hasta el maestro, para llevarnos a Cristo (Ga 3:24). Anunciar con figuras la obra de Cristo: el cordero, el sacerdote, el tabernáculo y el día de la expiación."], ["4. Lo que la ley no podía hacer", "No podía justificar ni dar vida (Ga 3:21). No podía quitar los pecados: la sangre de toros y machos cabríos no los quita (He 10:4). No podía cambiar el corazón: era «débil por la carne» (Ro 8:3). Por eso hacía falta un nuevo pacto."], ["5. Cristo cumple la ley", "Jesús nació «bajo la ley» (Ga 4:4), la guardó perfectamente y la llevó a su sentido más profundo: no solo no matar, sino no aborrecer; no solo no adulterar, sino no codiciar (Mt 5:21-28). Su sacrificio puso fin a los sacrificios (He 10:12). «El fin de la ley es Cristo, para justicia a todo aquel que cree» (Ro 10:4)."], ["6. El creyente y la ley hoy", "No estamos bajo la ley sino bajo la gracia (Ro 6:14), pero eso no significa vivir sin norma: estamos «bajo la ley de Cristo» (1 Co 9:21). El amor cumple la ley (Ro 13:10), y el Espíritu Santo produce en nosotros la obediencia que la ley pedía (Ro 8:4; Ez 36:27). Los mandamientos morales se repiten en el Nuevo Testamento; el sábado, los sacrificios y las comidas eran sombras ya cumplidas en Cristo (Col 2:16-17)."]], "vida": ["Lee Éxodo 20 y examina tu vida con cada mandamiento: la ley sigue mostrando el pecado.", "Cuando falles, no intentes compensar con obras: corre a Cristo, que cumplió la ley por ti.", "No uses la gracia como excusa para pecar (Ro 6:1-2).", "Pide cada día la llenura del Espíritu: Él escribe la voluntad de Dios en tu corazón.", "Resume tu obediencia en amar a Dios y al prójimo (Mt 22:37-40)."], "memo": "Ga 3:24", "q": ["¿Por qué Dios dio la ley después de redimir a Israel y no antes?", "¿Qué significa que la ley fue nuestro «ayo»?", "¿Qué cosas no podía hacer la ley, según Gálatas 3:21 y Hebreos 10:4?", "¿Cómo cumple el Espíritu Santo la justicia de la ley en el creyente (Ro 8:4)?", "¿Qué diferencia hay entre estar «bajo la ley» y estar «bajo la ley de Cristo»?"]},
 {"id": "tabernaculo", "title": "El tabernáculo explicado", "cat": "El tabernáculo", "obj": "Conocer el tabernáculo de Moisés parte por parte, entender qué enseñaba a Israel y cómo cada parte señala a Jesucristo y al camino del creyente hacia Dios.", "refs": ["Ex 25:8-9", "Ex 40:34-35", "He 8:5", "He 9:11-12", "He 10:19-22", "Jn 1:14", "Jn 14:6", "Mt 27:51"], "ctx": "Después de dar la ley, Dios mandó a Moisés construir un santuario «conforme a todo lo que yo te muestre» (Ex 25:9), para habitar en medio de su pueblo. Fue una tienda desmontable que acompañó a Israel por el desierto y en Canaán hasta que Salomón construyó el templo. Se levantó el primer día del primer mes del segundo año después de la salida de Egipto, y la gloria de Jehová lo llenó (Ex 40:17, 34). Éxodo 25–40 da sus medidas y materiales; la carta a los Hebreos explica su significado.", "obs": "Dios dijo: «harán un santuario para mí, y habitaré en medio de ellos» (Ex 25:8). Hebreos llama al tabernáculo «figura y sombra de las cosas celestiales» (He 8:5) y dice que Cristo entró «una vez para siempre en el santuario» con su propia sangre (He 9:12). Juan escribe que el Verbo «habitó entre nosotros» (Jn 1:14): literalmente, «puso su tienda».", "doc": "Desde la fe pentecostal apostólica, el tabernáculo es una gran figura de Jesucristo y del plan de salvación. Dios, que es uno, quiso habitar con su pueblo; en el tabernáculo lo hizo en figura, y en Cristo lo hizo en realidad: «Dios fue manifestado en carne» (1 Ti 3:16). Cada mueble enseña algo de Cristo y del camino del pecador hacia la presencia de Dios. Muchos maestros pentecostales relacionan el recorrido del atrio al Lugar Santísimo con Hechos 2:38: el altar con la cruz y el arrepentimiento, la fuente con el bautismo en agua, y el Lugar Santo con la vida llena del Espíritu. Esta lectura es una aplicación tipológica, no una enseñanza explícita del texto.", "alt": "Todos los cristianos ven en el tabernáculo figuras de Cristo, pero difieren en cuánto detalle interpretar. Algunos maestros dan sentido a cada color, metal y medida; otros advierten que solo se debe afirmar lo que el Nuevo Testamento explica, sobre todo Hebreos 8–10, y tratar lo demás como aplicación.", "app": "El tabernáculo enseña que Dios quiere habitar con nosotros, que solo se llega a Él por el camino que Él estableció, y que en Cristo el velo ya está rasgado: podemos acercarnos con confianza (He 10:19-22).", "svg": true, "secs": [["Vista general", "El tabernáculo tenía tres áreas. El atrio: un patio de 100 × 50 codos (unos 45 × 22 metros) cercado con cortinas de lino blanco. El Lugar Santo: la primera sala de la tienda, de 20 × 10 codos. El Lugar Santísimo: la sala interior, un cubo de 10 codos por lado. Cuanto más adentro, más santo era el lugar y menos personas podían entrar: al atrio, los israelitas con su ofrenda; al Lugar Santo, los sacerdotes; al Lugar Santísimo, solo el sumo sacerdote, una vez al año (He 9:7)."], ["1. La puerta", "Había una sola entrada, al oriente, con una cortina de azul, púrpura, carmesí y lino torcido (Ex 27:16). Figura: Jesús dijo «yo soy la puerta: el que por mí entrare, será salvo» (Jn 10:9). Hay un solo camino a Dios (Jn 14:6; Hch 4:12)."], ["2. El altar de bronce (altar del holocausto)", "Era lo primero que se encontraba: un altar de madera de acacia cubierto de bronce, de 5 × 5 codos (Ex 27:1-8). Allí se sacrificaban los animales; sin derramamiento de sangre no hay remisión (He 9:22). Figura: la cruz de Cristo, «el Cordero de Dios, que quita el pecado del mundo» (Jn 1:29). Para el creyente: el arrepentimiento y la fe en el sacrificio de Cristo."], ["3. La fuente de bronce (el lavacro)", "Estaba entre el altar y la tienda, hecha con los espejos de bronce de las mujeres (Ex 38:8). Los sacerdotes se lavaban manos y pies antes de ministrar, «para que no mueran» (Ex 30:17-21). Figura: la limpieza por la Palabra y el lavamiento de la regeneración (Ef 5:26; Tit 3:5). Muchos maestros apostólicos la relacionan con el bautismo en agua en el nombre de Jesús (Hch 22:16)."], ["4. El Lugar Santo", "La tienda era de tablas de acacia cubiertas de oro, con cuatro cubiertas: cortinas de lino con querubines, pelo de cabra, pieles de carnero teñidas de rojo y, por fuera, pieles de tejón (Ex 26). Por fuera no tenía belleza; por dentro todo era oro, como Cristo, que no tenía «hermosura» a los ojos humanos (Is 53:2) pero en quien habita la plenitud de Dios (Col 2:9). No había ventanas: la única luz era la del candelero."], ["5. El candelero de oro", "Estaba al sur, hecho de un talento de oro puro labrado a martillo, con siete lámparas que ardían con aceite de oliva puro (Ex 25:31-40; Ex 27:20). Figura: Cristo, la luz del mundo (Jn 8:12), y el Espíritu Santo, representado por el aceite, que da luz al creyente. Las lámparas no debían apagarse: la iglesia debe permanecer llena del Espíritu (Ef 5:18)."], ["6. La mesa de los panes de la proposición", "Estaba al norte: una mesa de acacia cubierta de oro con doce panes, uno por cada tribu, que se renovaban cada sábado (Lv 24:5-9). Figura: Cristo, el pan de vida (Jn 6:35), y la comunión del creyente que se alimenta de la Palabra cada día."], ["7. El altar del incienso", "Estaba delante del velo: un altar pequeño de oro donde se quemaba incienso mañana y tarde (Ex 30:1-8). Figura: la oración de los santos, que sube a Dios como incienso (Sal 141:2; Ap 8:3-4), y la intercesión de Cristo por nosotros (He 7:25)."], ["8. El velo", "Una cortina gruesa de azul, púrpura, carmesí y lino, con querubines bordados, separaba el Lugar Santo del Santísimo (Ex 26:31-33). Al morir Jesús, «el velo del templo se rasgó en dos, de arriba abajo» (Mt 27:51): de arriba abajo, porque lo hizo Dios. Hebreos dice que el velo es «su carne» (He 10:20). Por el cuerpo y la sangre de Cristo el camino a la presencia de Dios quedó abierto."], ["9. El Lugar Santísimo y el arca del pacto", "Contenía solo el arca: un cofre de acacia cubierto de oro, con las tablas de la ley, una urna con maná y la vara de Aarón que reverdeció (He 9:4). Su tapa de oro puro era el propiciatorio, con dos querubines. Allí Dios se manifestaba en su gloria (Ex 25:22). En el Día de la Expiación el sumo sacerdote rociaba sangre sobre el propiciatorio por los pecados del pueblo (Lv 16:14-15). Figura: Cristo es nuestra propiciación (Ro 3:25; 1 Jn 2:2); en Él Dios y el ser humano se encuentran."], ["10. El sacerdocio", "Aarón y sus hijos ministraban en el tabernáculo. Cristo es ahora nuestro sumo sacerdote, que entró en el cielo mismo con su propia sangre (He 9:24). Además, todos los creyentes son «real sacerdocio» (1 P 2:9): podemos ofrecer sacrificios espirituales de alabanza y servicio (He 13:15-16)."], ["11. Del tabernáculo a nosotros", "Dios habitó en el tabernáculo, luego en el templo, después en Cristo («Dios con nosotros», Mt 1:23) y hoy habita por su Espíritu en la iglesia y en cada creyente: «vosotros sois templo de Dios» (1 Co 3:16). Al final, «el tabernáculo de Dios» estará con los hombres para siempre (Ap 21:3)."]], "vida": ["Recorre en oración el camino del tabernáculo: confiesa tu pecado ante la cruz (altar), pide limpieza (fuente), deja que el Espíritu te alumbre (candelero), aliméntate de la Palabra (mesa), ora (incienso) y entra a adorar (Santísimo).", "Mantén tu lámpara encendida: busca la llenura del Espíritu cada día.", "Ten un tiempo diario de oración, como el incienso de la mañana y la tarde.", "Acércate a Dios con confianza: el velo ya está rasgado (He 10:22).", "Cuida tu cuerpo y tu vida como templo de Dios (1 Co 6:19-20)."], "memo": "He 10:19-20", "q": ["¿Por qué el tabernáculo tenía una sola puerta? ¿Qué enseña Juan 10:9?", "¿Qué orden seguía un sacerdote desde la puerta hasta el Lugar Santo, y qué enseña ese orden?", "¿Qué representan el candelero, la mesa y el altar del incienso en la vida del creyente?", "¿Qué significa que el velo se rasgara «de arriba abajo»?", "¿Cómo se cumple hoy Éxodo 25:8 en la iglesia?"]},
 {"id": "segunda-venida", "title": "La segunda venida de Cristo", "cat": "Escatología", "obj": "Estudiar la promesa de la segunda venida de Jesucristo, sus dos fases según la enseñanza pentecostal, las señales que la anuncian y cómo debe vivir el creyente mientras la espera.", "refs": ["Jn 14:1-3", "Hch 1:9-11", "1 Ts 4:13-18", "1 Co 15:51-53", "Mt 24:30-31", "Mt 24:36", "Tit 2:11-13", "Ap 22:20"], "ctx": "Jesús prometió volver la noche antes de su muerte (Jn 14:3). Cuando ascendió, dos ángeles dijeron a los discípulos que vendría «así como le habéis visto ir al cielo» (Hch 1:11). Pablo escribió 1 Tesalonicenses a una iglesia joven que tenía dudas sobre los creyentes que habían muerto, y le explicó cómo será la venida del Señor.", "obs": "La venida de Cristo será personal («el Señor mismo», 1 Ts 4:16), visible (Hch 1:11; Ap 1:7), repentina («en un momento, en un abrir de ojo», 1 Co 15:52) y en fecha desconocida («del día y hora nadie sabe», Mt 24:36). Los muertos en Cristo resucitarán primero, y los vivos serán transformados y «arrebatados» para recibir al Señor en el aire (1 Ts 4:16-17).", "doc": "Los artículos de fe de la Iglesia Pentecostal Unida Internacional incluyen el traslado (arrebatamiento) de los santos, la segunda venida, el milenio y el juicio eterno; esa iglesia permite diversidad de opiniones sobre el momento del arrebatamiento respecto a la tribulación. La enseñanza más difundida, y la que sigue este estudio, es una segunda venida en dos fases. Primero, el arrebatamiento de la iglesia: Cristo viene por los suyos, los muertos en Cristo resucitan, los vivos son transformados y todos son llevados a su encuentro en el aire, antes de la gran tribulación (1 Ts 4:16-17; 1 Ts 5:9; Ap 3:10). Después, la venida en gloria: al final de la tribulación Cristo desciende con sus santos, todo ojo le ve, derrota al anticristo y establece su reino milenial (Zac 14:4-5; Ap 19:11-16). El que viene es Jesús mismo, el Dios Todopoderoso manifestado en carne (Ap 1:7-8; Tit 2:13).", "alt": "Otros cristianos creen en una sola venida al final de la historia, después de la tribulación (postribulacionismo), o en un arrebatamiento a mitad de la tribulación. El amilenialismo, común en las iglesias católica, ortodoxa y reformadas, cree en una sola venida seguida del juicio final y la eternidad, sin un reino terrenal de mil años. Todos coinciden en que Cristo volverá personalmente.", "app": "La esperanza de la venida de Cristo no es para fijar fechas ni vivir con miedo: es para vivir en santidad, trabajar en la obra y consolar a los que lloran (1 Ts 4:18; 1 Jn 3:2-3).", "secs": [["1. Una promesa segura", "La segunda venida se menciona cientos de veces en el Nuevo Testamento. La prometió Jesús (Jn 14:3), la anunciaron los ángeles (Hch 1:11) y la enseñaron los apóstoles (Fil 3:20; Stg 5:8; 2 P 3:10). La última oración de la Biblia es «Amén, sea así. Ven, Señor Jesús» (Ap 22:20)."], ["2. Primera fase: el arrebatamiento", "Viene como ladrón en la noche (1 Ts 5:2): de repente y sin aviso. Cristo no desciende a la tierra, sino que recibe a la iglesia en el aire (1 Ts 4:17). Los muertos en Cristo resucitan con cuerpos incorruptibles, y los creyentes vivos son transformados (1 Co 15:51-53). Es la esperanza bienaventurada de la iglesia (Tit 2:13)."], ["3. Segunda fase: la venida en gloria", "Al final de la tribulación Cristo aparece con poder y gloria; todo ojo le verá (Mt 24:30; Ap 1:7). Viene con sus santos (Jud 14; Zac 14:5), sus pies se posan sobre el monte de los Olivos (Zac 14:4), vence al anticristo y a sus ejércitos (2 Ts 2:8; Ap 19:19-20) y reina sobre la tierra (Ap 20:4)."], ["4. Las señales", "Jesús dio señales para que su pueblo esté atento, no para calcular fechas: engaños y falsos cristos, guerras y rumores de guerras, hambres, pestes y terremotos, persecución, aumento de la maldad y enfriamiento del amor (Mt 24:4-12). Habrá apostasía y burladores (2 Ts 2:3; 2 P 3:3-4). El evangelio será predicado en todo el mundo (Mt 24:14). Los días serán como los de Noé: la gente vivirá despreocupada hasta el último momento (Mt 24:37-39)."], ["5. Lo que sucederá con los creyentes", "Resurrección y transformación (1 Co 15:52). Reunión con el Señor y con los seres queridos que murieron en Cristo (1 Ts 4:17). El tribunal de Cristo, donde se recompensan las obras de los creyentes (2 Co 5:10; 1 Co 3:12-15). Las bodas del Cordero (Ap 19:7-9)."], ["6. Cómo prepararse", "Haber nacido de nuevo del agua y del Espíritu (Jn 3:5). Velar y orar (Lc 21:36). Vivir en santidad: «todo aquel que tiene esta esperanza en él, se purifica» (1 Jn 3:3). Tener aceite en las lámparas, como las vírgenes prudentes (Mt 25:1-13). Trabajar con los talentos que Dios dio (Mt 25:14-30) y predicar el evangelio."]], "vida": ["Pregúntate: si Cristo viniera hoy, ¿estoy listo?", "Busca diariamente la llenura del Espíritu: es el aceite de tu lámpara.", "Pon en orden lo que debas arreglar con Dios y con las personas.", "Habla de Cristo a un familiar o amigo esta semana; el tiempo es corto.", "Consuela con esta esperanza a quien haya perdido a un ser querido en el Señor (1 Ts 4:18)."], "memo": "1 Ts 4:16-17", "q": ["¿Qué cuatro características de la venida de Cristo aparecen en Hechos 1:11, 1 Tesalonicenses 4:16 y 1 Corintios 15:52?", "¿En qué se diferencian el arrebatamiento y la venida en gloria?", "¿Por qué Jesús dio señales si nadie sabe el día ni la hora?", "¿Qué enseña la parábola de las diez vírgenes sobre la preparación?", "¿Cómo cambia tu manera de vivir la esperanza de 1 Juan 3:2-3?"]},
 {"id": "gran-tribulacion", "title": "La gran tribulación", "cat": "Escatología", "obj": "Conocer lo que la Biblia enseña sobre la gran tribulación: su origen profético, su duración, sus personajes y sus juicios, y la esperanza del creyente frente a ella.", "refs": ["Mt 24:21-22", "Dn 9:24-27", "Dn 12:1", "2 Ts 2:3-8", "Ap 13:11-17", "Ap 6:15-17", "Jer 30:7", "1 Ts 5:9"], "ctx": "Jesús habló de una «grande aflicción, cual no fue desde el principio del mundo hasta ahora, ni será» (Mt 24:21). Daniel ya había anunciado un tiempo de angustia «cual nunca fue» (Dn 12:1), y Jeremías lo llamó «tiempo de angustia para Jacob» (Jer 30:7). Apocalipsis 6–19 describe los juicios de ese período.", "obs": "Daniel 9:24-27 habla de «setenta semanas» determinadas sobre Israel; cada semana representa siete años. Después de la semana 69 «se quitará la vida al Mesías» (v. 26), y queda una última semana en la que un príncipe confirma un pacto y a la mitad hace cesar el sacrificio (v. 27). Apocalipsis menciona 42 meses, 1.260 días y «un tiempo, y tiempos, y la mitad de un tiempo» (Ap 11:2-3; Ap 12:14; Ap 13:5): tres años y medio.", "doc": "La Iglesia Pentecostal Unida Internacional permite diversidad de opiniones sobre si la iglesia pasará o no por la tribulación. La enseñanza más difundida en las iglesias pentecostales apostólicas, y la que sigue este estudio, es que la gran tribulación es un período futuro de siete años, la semana setenta de Daniel, que empieza después del arrebatamiento de la iglesia. En la primera mitad el anticristo hace un pacto con Israel; a la mitad lo rompe, se sienta en el templo haciéndose pasar por Dios (2 Ts 2:4) y comienza la persecución más grande de la historia. Dios derrama sus juicios (sellos, trompetas y copas) sobre un mundo que rechazó a Cristo. La iglesia no está destinada a la ira (1 Ts 5:9; Ap 3:10). Muchas personas se salvarán durante la tribulación, pero a costa de su vida (Ap 7:14; Ap 20:4). El período termina con la venida de Cristo en gloria.", "alt": "Algunos intérpretes (preteristas) creen que Mateo 24 se cumplió en la destrucción de Jerusalén en el año 70. Otros piensan que la iglesia pasará por la tribulación, total o parcialmente (postribulacionismo y mediotribulacionismo). Hay quienes entienden los números de Apocalipsis de forma simbólica.", "app": "El estudio de la tribulación no es para causar miedo ni para especular, sino para mover a la iglesia a velar, predicar con urgencia y vivir lista para el arrebatamiento.", "secs": [["1. Qué es", "Un tiempo de juicio sobre el mundo y de prueba para Israel, sin comparación en la historia (Mt 24:21). Su propósito es juzgar el pecado y la rebelión de las naciones (Ap 6:16-17), llevar a Israel a reconocer a su Mesías (Zac 12:10) y preparar la tierra para el reino de Cristo."], ["2. Su duración: la semana setenta", "Daniel recibió 70 semanas de años (490 años) para su pueblo (Dn 9:24). Desde la orden de restaurar Jerusalén hasta el Mesías pasan 69 semanas (Dn 9:25), y después se quita la vida al Mesías (Dn 9:26). La semana 70, de siete años, queda pendiente para el fin. Su mitad (tres años y medio) es la «gran» tribulación propiamente dicha."], ["3. El anticristo", "Es llamado «el hombre de pecado, el hijo de perdición» (2 Ts 2:3) y «la bestia» (Ap 13:1). Será un líder mundial que engañará con señales, blasfemará contra Dios, perseguirá a los santos y exigirá adoración (Ap 13:5-8). Lo acompañará un falso profeta que obligará a todos a recibir una marca en la mano derecha o en la frente para poder comprar y vender (Ap 13:16-17). Recibir esa marca equivale a rechazar a Dios (Ap 14:9-11)."], ["4. Los juicios", "Siete sellos (Ap 6): conquista, guerra, hambre, muerte, mártires, señales en el cielo. Siete trompetas (Ap 8–9; Ap 11:15): catástrofes sobre la tierra, el mar, los ríos y los astros, y plagas de langostas y ejércitos. Siete copas de la ira (Ap 16): llagas, mares y ríos en sangre, calor del sol, tinieblas y la batalla de Armagedón."], ["5. Dios no deja sin testimonio", "En medio de los juicios Dios sigue llamando al arrepentimiento: sella a 144.000 siervos de las tribus de Israel (Ap 7:4), envía dos testigos que profetizan 1.260 días (Ap 11:3) y un ángel que predica «el evangelio eterno» (Ap 14:6). Una gran multitud de todas las naciones sale «de grande tribulación» con ropas lavadas en la sangre del Cordero (Ap 7:9, 14)."], ["6. El fin de la tribulación", "Termina cuando Cristo aparece en gloria, vence a la bestia y al falso profeta, que son lanzados al lago de fuego (Ap 19:19-20), y Satanás es atado por mil años (Ap 20:1-3). Comienza entonces el milenio."]], "vida": ["No vivas con miedo: el creyente fiel espera a Cristo, no al anticristo (Tit 2:13).", "Ora para ser tenido por digno de escapar de todas estas cosas (Lc 21:36).", "No te dejes engañar por señales ni falsos maestros: prueba todo con la Palabra (Mt 24:24; 1 Jn 4:1).", "Predica a tus seres queridos ahora; después será más duro.", "Mantente firme aunque el mundo se burle de tu fe (2 P 3:3-4)."], "memo": "Lc 21:36", "q": ["¿Cómo explica Daniel 9:24-27 la duración de la tribulación?", "¿Qué personajes principales aparecen en Apocalipsis 13?", "¿Qué significa la marca de la bestia y por qué es tan grave recibirla?", "¿Cómo muestra Dios su misericordia aun durante la tribulación?", "¿Qué promesa dan 1 Tesalonicenses 5:9 y Apocalipsis 3:10 a la iglesia fiel?"]},
 {"id": "milenio", "title": "El milenio", "cat": "Escatología", "obj": "Conocer la enseñanza bíblica del reino de mil años de Cristo sobre la tierra: qué es, cómo será, qué sucede al final y qué viene después.", "refs": ["Ap 20:1-6", "Ap 20:7-10", "Is 2:2-4", "Is 11:6-9", "Zac 14:9", "Zac 14:16", "Dn 7:13-14", "Lc 1:32-33"], "ctx": "La palabra «milenio» viene del latín y significa «mil años». Apocalipsis 20 menciona seis veces un período de mil años, en el que Satanás está atado y los santos reinan con Cristo. Los profetas del Antiguo Testamento ya habían descrito un reino de paz y justicia del Mesías sobre la tierra, con Jerusalén como centro (Is 2; Is 11; Is 65; Zac 14).", "obs": "Satanás es atado y encerrado en el abismo «para que no engañe más a las naciones, hasta que mil años sean cumplidos» (Ap 20:3). Los mártires y los fieles «vivieron y reinaron con Cristo mil años» (Ap 20:4). Al final, Satanás es suelto por un poco de tiempo, engaña a las naciones, es vencido con fuego del cielo y lanzado al lago de fuego (Ap 20:7-10).", "doc": "La fe pentecostal apostólica es premilenial: cree que Cristo vendrá antes del milenio y reinará literalmente sobre la tierra durante mil años, desde Jerusalén, junto con sus santos. Será el cumplimiento de las promesas a David (Lc 1:32-33) y a Israel. Jehová será rey sobre toda la tierra, y «en aquel día Jehová será uno, y uno su nombre» (Zac 14:9): el Rey será Jesucristo mismo. Al terminar los mil años viene la última rebelión, el juicio del gran trono blanco y los cielos nuevos y la tierra nueva.", "alt": "El amilenialismo, de la Iglesia católica, la ortodoxa y muchas reformadas, entiende los mil años como un símbolo del reinado actual de Cristo desde el cielo, durante la era de la iglesia. El postmilenialismo enseña que el evangelio transformará gradualmente al mundo y que Cristo volverá después de ese período de paz.", "app": "El milenio muestra que la historia no termina en caos: Cristo reinará y la justicia llenará la tierra. Ser fieles ahora es prepararse para reinar con Él (2 Ti 2:12; Ap 5:10).", "secs": [["1. Qué es el milenio", "Es el reino de Jesucristo sobre la tierra durante mil años, después de su venida en gloria y antes del juicio final (Ap 20:4-6). No es la eternidad todavía: es una etapa del plan de Dios en la que se cumplen las promesas hechas a los profetas."], ["2. Cómo comienza", "Cristo viene con poder, vence al anticristo (Ap 19), y Satanás es atado y encerrado en el abismo (Ap 20:1-3). Los santos resucitados en la primera resurrección reinan con Cristo: «bienaventurado y santo el que tiene parte en la primera resurrección» (Ap 20:6)."], ["3. Cómo será", "Paz entre las naciones: «volverán sus espadas en rejas de arado» (Is 2:4). Justicia: el Rey juzgará con equidad a los pobres (Is 11:4). Cambios en la creación: el lobo morará con el cordero (Is 11:6). Larga vida (Is 65:20). Conocimiento de Dios en toda la tierra «como cubren la mar las aguas» (Is 11:9). Las naciones subirán a Jerusalén a adorar al Rey (Zac 14:16)."], ["4. Quiénes estarán", "Cristo, el Rey de reyes. Los santos glorificados, que reinan con Él (Ap 5:10; Ap 20:4). Israel restaurado (Ro 11:26). Y las personas de las naciones que sobrevivan a la tribulación, que tendrán hijos y poblarán la tierra."], ["5. El final de los mil años", "Satanás es suelto por un poco de tiempo y engaña a las naciones, que rodean el campamento de los santos. Cae fuego del cielo, y el diablo es lanzado al lago de fuego para siempre (Ap 20:7-10). Esto muestra que, aun con un reinado perfecto, el corazón humano sin Dios sigue siendo rebelde."], ["6. Después del milenio", "El juicio del gran trono blanco, donde los muertos son juzgados según sus obras y todo el que no está escrito en el libro de la vida es lanzado al lago de fuego (Ap 20:11-15). Luego, los cielos nuevos y la tierra nueva, la nueva Jerusalén y la morada eterna de Dios con su pueblo (Ap 21–22)."], ["7. Orden general de los acontecimientos (posición pentecostal más común)", "Arrebatamiento de la iglesia → tribunal de Cristo y bodas del Cordero en el cielo, mientras en la tierra transcurre la gran tribulación → venida de Cristo en gloria y batalla de Armagedón → Satanás atado y milenio → última rebelión → juicio del gran trono blanco → cielos nuevos y tierra nueva."]], "vida": ["Vive hoy como ciudadano del reino que viene: con justicia, paz y gozo en el Espíritu Santo (Ro 14:17).", "Sé fiel en lo poco: el Señor promete autoridad a los fieles (Lc 19:17).", "Ora como Jesús enseñó: «venga tu reino» (Mt 6:10).", "Trabaja por la paz y la justicia en tu familia y tu comunidad, como anticipo del reino.", "Asegúrate de que tu nombre esté escrito en el libro de la vida (Lc 10:20)."], "memo": "Ap 20:6", "q": ["¿Cuántas veces menciona Apocalipsis 20 los mil años y qué sucede en ellos?", "¿Qué promesas de Isaías 2 y 11 se cumplirán en el milenio?", "¿Qué enseña Zacarías 14:9 sobre el Rey del milenio?", "¿Por qué crees que Satanás es soltado al final del milenio?", "¿Qué diferencia hay entre el milenio y la eternidad?"]},
 {"id": "homiletica", "title": "Homilética: cómo preparar y predicar un sermón", "cat": "Homilética", "obj": "Aprender los principios básicos de la homilética para preparar y predicar sermones fieles a la Biblia, claros, ordenados y ungidos por el Espíritu Santo.", "refs": ["2 Ti 4:1-2", "2 Ti 2:15", "Neh 8:8", "1 Co 2:1-5", "Hch 2:14", "Hch 2:36-38", "Ro 10:14-15", "Col 4:6"], "ctx": "«Homilética» viene del griego homileo, «conversar» o «hablar con». Es el arte y la ciencia de preparar y predicar sermones. En la Biblia vemos predicación ordenada: Esdras y los levitas leían la ley, ponían el sentido y la explicaban para que el pueblo entendiera (Neh 8:8). El sermón de Pedro en Pentecostés (Hch 2:14-40) tiene introducción, explicación de la Escritura, centro en Cristo y un llamado claro.", "obs": "Pablo manda a Timoteo: «que prediques la palabra; que instes a tiempo y fuera de tiempo; redarguye, reprende, exhorta con toda paciencia y doctrina» (2 Ti 4:2), y a «usar bien la palabra de verdad» (2 Ti 2:15). Él mismo no predicó con «palabras persuasivas de humana sabiduría, sino con demostración del Espíritu y de poder» (1 Co 2:4).", "doc": "En la tradición pentecostal apostólica, la predicación es el medio principal que Dios usa para salvar (Ro 10:14-17; 1 Co 1:21). La preparación y la unción no se oponen: el predicador estudia con diligencia y depende del Espíritu Santo. El mensaje debe ser bíblico, centrado en Jesucristo, fiel a la doctrina apostólica y con un llamado a responder: arrepentimiento, bautismo en el nombre de Jesucristo, recepción del Espíritu Santo y vida santa (Hch 2:38).", "alt": "Algunas corrientes dan más peso a la técnica de oratoria y otras confían solo en la inspiración del momento sin preparar. La homilética bíblica une ambas cosas: estudio cuidadoso y dependencia del Espíritu.", "app": "Todo creyente comunica la Palabra en algún momento: en un culto, en una célula, en la familia o con un amigo. Aprender a ordenar el mensaje ayuda a que otros entiendan y obedezcan.", "secs": [["1. El predicador", "Antes que el sermón está el predicador. Debe ser nacido de nuevo y lleno del Espíritu, tener una vida santa y un testimonio limpio (1 Ti 4:12, 16), ser persona de oración y amar a las personas. El mensaje que más predica es la vida."], ["2. Tipos de sermón", "Temático: desarrolla un tema (por ejemplo, la fe) con varios pasajes. Textual: sale de uno o dos versículos, y las divisiones principales salen del texto (por ejemplo, Juan 3:16). Expositivo: explica un pasaje más largo, versículo por versículo, y sus divisiones salen del pasaje (por ejemplo, Lucas 15:11-32). El expositivo ayuda mucho a que la iglesia conozca la Biblia."], ["3. Pasos para preparar un sermón", "1) Orar y escoger el texto o el tema según la necesidad de la congregación y la dirección de Dios. 2) Leer el pasaje muchas veces, en varias versiones y en su contexto. 3) Estudiar: ¿quién escribe?, ¿a quién?, ¿qué pasaba?, ¿qué significan las palabras clave? 4) Escribir en una frase la idea central (la proposición). 5) Hacer el bosquejo. 6) Buscar ilustraciones y aplicaciones. 7) Preparar la conclusión y el llamado. 8) Repasar y orar de nuevo."], ["4. Partes del sermón", "Título: corto, claro y atractivo. Texto: el pasaje base. Introducción: despierta interés y presenta el tema (breve: 2 a 5 minutos). Proposición: la idea central en una oración. Cuerpo: dos a cuatro puntos principales, cada uno con explicación, ilustración y aplicación. Conclusión: resume, aplica y lleva al llamado. Llamado: invitación concreta a responder a Dios."], ["5. Ejemplo de bosquejo", "Título: «Una nueva oportunidad». Texto: Lucas 15:11-24. Proposición: Dios recibe al que vuelve a Él arrepentido. I. La caída: el hijo que se aleja (v. 11-16). II. El despertar: el hijo que vuelve en sí (v. 17-19). III. El regreso: el hijo que se levanta y vuelve (v. 20-21). IV. La restauración: el padre que recibe y hace fiesta (v. 22-24). Llamado: «Hoy el Padre te espera con los brazos abiertos: arrepiéntete y vuelve a casa»."], ["6. Ilustraciones y aplicación", "Las ilustraciones son ventanas que dejan entrar la luz: historias bíblicas, experiencias reales, comparaciones de la vida diaria. Deben ser verdaderas, breves y servir al punto. La aplicación responde a la pregunta «¿y qué hago con esto?»: debe ser concreta y práctica."], ["7. La predicación", "Hablar con claridad, buen volumen y ritmo. Mirar a la gente. Usar lenguaje sencillo. Respetar el tiempo asignado. Depender del Espíritu: la unción da vida a la palabra preparada. Evitar chistes de mal gusto, ataques personales y doctrinas dudosas. Leer bien el texto bíblico en voz alta."], ["8. Errores comunes", "Sacar el texto de su contexto. Predicar opiniones en lugar de la Palabra. Tener demasiados puntos o ninguno claro. Alargar sin necesidad. No hacer aplicación ni llamado. Predicar lo que el predicador no vive."]], "vida": ["Escoge un pasaje corto (por ejemplo, Salmo 23 o Juan 3:16) y escribe su idea central en una sola frase.", "Haz un bosquejo de tres puntos con ese pasaje y compártelo en tu célula o con tu familia.", "Ora cada día por tu propia vida antes de preparar un mensaje.", "Pide a tu pastor que revise tu bosquejo y te dé sugerencias.", "Escucha predicaciones y anota su estructura: título, texto, puntos y llamado."], "memo": "2 Ti 4:2", "q": ["¿Qué significa «homilética» y qué nos enseña Nehemías 8:8 sobre predicar?", "¿En qué se diferencian el sermón temático, el textual y el expositivo?", "¿Cuáles son las partes de un sermón?", "¿Por qué la preparación y la unción no se oponen?", "¿Qué texto escogerías para tu primer sermón y cuál sería su idea central?"]},
 {"id": "neumatologia", "title": "Neumatología: la doctrina del Espíritu Santo", "cat": "Neumatología", "obj": "Estudiar quién es el Espíritu Santo según la Biblia, cómo obró en el Antiguo Testamento, en la vida de Jesús y en la iglesia, y qué hace hoy en el creyente, desde la fe pentecostal apostólica unicitaria.", "refs": ["Gn 1:2", "Jn 4:24", "Jn 14:16-18", "Ro 8:9-11", "2 Co 3:17", "Jl 2:28-29", "Hch 1:8", "Hch 2:1-4"], "ctx": "«Neumatología» viene del griego pneuma, «espíritu, viento, aliento», y logos, «estudio»: es la parte de la teología que estudia al Espíritu Santo. En hebreo la palabra es rúaj, que también significa viento y aliento. La Biblia menciona al Espíritu desde su segundo versículo (Gn 1:2) hasta su último capítulo (Ap 22:17). Jesús habló extensamente del Espíritu la noche antes de morir (Jn 14–16), y el libro de Hechos muestra su derramamiento sobre la iglesia.", "obs": "Jesús enseña que «Dios es Espíritu» (Jn 4:24). Promete «otro Consolador» y en el mismo pasaje dice: «No os dejaré huérfanos: vendré á vosotros» (Jn 14:16-18). Pablo llama al mismo Espíritu «el Espíritu de Dios» y «el Espíritu de Cristo», y lo identifica con «Cristo en vosotros» (Ro 8:9-10). «El Señor es el Espíritu» (2 Co 3:17). Joel profetizó el derramamiento del Espíritu «sobre toda carne» (Jl 2:28), y Pedro dijo que eso se cumplió en Pentecostés (Hch 2:16-17).", "doc": "La fe pentecostal apostólica unicitaria cree que hay un solo Dios, y que el Espíritu Santo no es una tercera persona distinta del Padre y del Hijo, sino Dios mismo: el único Dios que es Espíritu (Jn 4:24), en su obra y presencia activa. Los Artículos de fe de la Iglesia Pentecostal Unida Internacional confiesan a un solo Dios que se ha revelado como Padre en la creación, como Hijo en la redención y como Espíritu Santo en emanación, es decir, en su obra de habitar y obrar en los creyentes. Por eso el Espíritu Santo es llamado el Espíritu de Dios y el Espíritu de Cristo (Ro 8:9), y Jesús pudo decir del Consolador: «vendré á vosotros» (Jn 14:18). El nombre «Santo» señala su naturaleza moral y la obra que hace: santificar. El Espíritu Santo tiene características personales (enseña, guía, habla, se contrista), no porque sea una persona aparte, sino porque es Dios mismo quien obra. Este mismo Espíritu se recibe en el nuevo nacimiento con la señal inicial de hablar en otras lenguas (Hch 2:4; 10:44-46; 19:6) y capacita al creyente para vivir en santidad, servir con dones y testificar con poder.", "alt": "La doctrina trinitaria, compartida por católicos, ortodoxos y la mayoría de los protestantes (incluidas las Asambleas de Dios), enseña que el Espíritu Santo es la tercera persona de la Trinidad, coigual y coeterna con el Padre y el Hijo. Algunos grupos, como los Testigos de Jehová, lo ven como una fuerza impersonal y niegan que sea Dios. Muchos evangélicos no pentecostales creen que el bautismo del Espíritu ocurre automáticamente al creer y que las lenguas cesaron con los apóstoles (cesacionismo).", "app": "Conocer al Espíritu Santo no es solo aprender una doctrina: es tener comunión con Dios mismo, que vive en el creyente. Quien entiende que el Espíritu es la presencia de Dios en su vida lo busca en oración, lo obedece y cuida de no contristarlo.", "secs": [["1. ¿Quién es el Espíritu Santo?", "La Biblia no presenta al Espíritu como un dios diferente ni como una simple fuerza, sino como Dios mismo. Ananías le mintió al Espíritu Santo y Pedro le dijo: «No has mentido á los hombres, sino á Dios» (Hch 5:3-4). El Espíritu está en todas partes (Sal 139:7-10), conoce todas las cosas (1 Co 2:10-11) y es eterno (He 9:14): son atributos que pertenecen solo a Dios. Como hay un solo Dios (Dt 6:4; Ef 4:4-6, «un Espíritu… un Señor… un Dios»), el Espíritu Santo es el único Dios obrando como Espíritu."], ["2. El Espíritu de Dios y el Espíritu de Cristo", "Romanos 8:9-11 usa como equivalentes «el Espíritu de Dios», «el Espíritu de Cristo» y «Cristo en vosotros». Gálatas 4:6 habla del «Espíritu de su Hijo», y Filipenses 1:19 del «Espíritu de Jesucristo». Jesús prometió «otro Consolador» (Jn 14:16), pero enseguida explicó que no sería otro ser, sino Él mismo en otra forma: «vendré á vosotros» (Jn 14:18), «yo estoy con vosotros todos los días» (Mt 28:20). El Consolador es Jesús, ya no en la carne junto a ellos, sino en Espíritu dentro de ellos (Jn 14:17, «está con vosotros, y será en vosotros»; Col 1:27)."], ["3. Nombres del Espíritu", "Cada nombre revela un aspecto de su obra: Espíritu Santo (Lc 11:13); Espíritu de Dios (Gn 1:2); Espíritu de Cristo (Ro 8:9); Consolador, en griego parakletos, «el que es llamado al lado para ayudar» (Jn 14:26); Espíritu de verdad (Jn 16:13); Espíritu de vida (Ro 8:2); Espíritu de adopción (Ro 8:15); Espíritu de gracia (He 10:29); Espíritu de la promesa (Ef 1:13); Espíritu de gloria (1 P 4:14); Espíritu de sabiduría y de revelación (Ef 1:17)."], ["4. El Espíritu en el Antiguo Testamento", "Participó en la creación (Gn 1:2; Sal 104:30; Job 33:4). Venía sobre personas para tareas específicas: artesanos como Bezaleel (Ex 31:3), jueces como Gedeón y Sansón (Jue 6:34; Jue 14:6), reyes como Saúl y David (1 S 10:10; 1 S 16:13) y los profetas, que hablaron «inspirados del Espíritu Santo» (2 P 1:21). Pero en general venía sobre algunos y podía apartarse (1 S 16:14; Sal 51:11). Los profetas anunciaron un tiempo nuevo en que Dios pondría su Espíritu dentro de su pueblo (Ez 36:26-27) y lo derramaría sobre toda carne (Jl 2:28-29)."], ["5. El Espíritu en la vida de Jesús", "La humanidad de Jesús fue concebida por el Espíritu Santo (Lc 1:35). En su bautismo el Espíritu descendió en forma de paloma (Lc 3:22), y comenzó su ministerio diciendo: «El Espíritu del Señor es sobre mí» (Lc 4:18). Dios lo ungió «de Espíritu Santo y de potencia» (Hch 10:38). Jesús es a la vez el Dios que da el Espíritu (Jn 20:22; Mt 3:11) y el hombre perfecto lleno del Espíritu, ejemplo de la vida que Dios quiere para sus hijos."], ["6. Pentecostés: el Espíritu derramado", "Cincuenta días después de la resurrección, unos ciento veinte discípulos «fueron todos llenos del Espíritu Santo, y comenzaron á hablar en otras lenguas» (Hch 2:4). Pedro explicó que era el cumplimiento de Joel y que la promesa es «para vosotros… y para vuestros hijos, y para todos los que están lejos» (Hch 2:39). Lo mismo ocurrió con los samaritanos (Hch 8:14-17), en casa de Cornelio (Hch 10:44-46) y en Éfeso (Hch 19:1-6). Pentecostés no fue un hecho aislado: es el modelo para la iglesia de todos los tiempos."], ["7. La obra del Espíritu en el mundo", "Jesús dijo que el Espíritu «redargüirá al mundo de pecado, y de justicia, y de juicio» (Jn 16:8). Es Él quien despierta la conciencia del pecador, le muestra su necesidad de Cristo y lo atrae al arrepentimiento. Ninguna persona viene a Dios solo por argumentos: es el Espíritu quien convence. Por eso la predicación debe ir acompañada de oración."], ["8. La obra del Espíritu en el creyente", "Hace nacer de nuevo (Jn 3:5; Tit 3:5). Habita en el creyente, que es templo del Espíritu (1 Co 6:19). Da poder para testificar (Hch 1:8). Guía a toda verdad y recuerda la Palabra (Jn 14:26; Jn 16:13). Da testimonio de que somos hijos de Dios (Ro 8:16). Ayuda en la oración e intercede «con gemidos indecibles» (Ro 8:26). Santifica y da victoria sobre la carne (Ro 8:13; Ga 5:16). Produce su fruto (Ga 5:22-23). Reparte dones para edificar la iglesia (1 Co 12:7-11). Sella al creyente y es las arras, el anticipo, de la herencia futura (Ef 1:13-14), y un día vivificará nuestros cuerpos mortales (Ro 8:11)."], ["9. Ofensas contra el Espíritu", "La Biblia advierte contra resistir al Espíritu (Hch 7:51), contristarlo o entristecerlo con palabras y actitudes (Ef 4:30-31), apagarlo despreciando su obra (1 Ts 5:19-20), mentirle (Hch 5:3), afrentarlo despreciando la sangre de Cristo (He 10:29) y blasfemar contra Él (Mt 12:31-32). Estas advertencias muestran que el Espíritu no es una fuerza que se usa, sino Dios santo que se obedece."], ["10. Ser llenos continuamente", "El bautismo del Espíritu es el comienzo, no el final. Pablo manda: «sed llenos de Espíritu» (Ef 5:18); el verbo griego está en presente: seguir siendo llenos. Los mismos apóstoles, ya llenos en Pentecostés, fueron llenos de nuevo cuando oraron (Hch 4:31). La vida llena del Espíritu se cultiva con oración, alabanza, la Palabra, obediencia y comunión con la iglesia (Ef 5:18-21)."]], "vida": ["Agradece a Dios porque, si has recibido su Espíritu, Él mismo vive en ti (1 Co 6:19).", "Si aún no has recibido el Espíritu Santo, búscalo con fe: la promesa es para ti (Lc 11:13; Hch 2:39).", "Antes de leer la Biblia, pide al Espíritu que te enseñe (Jn 14:26).", "Revisa tus palabras y actitudes: ¿hay algo que contriste al Espíritu? (Ef 4:30-32).", "Ora cada día en el Espíritu para mantenerte lleno (Jud 20; Ef 5:18)."], "memo": "Ro 8:9", "q": ["¿Qué significa la palabra «neumatología»?", "¿Cómo muestran Hechos 5:3-4 y 1 Corintios 2:10-11 que el Espíritu Santo es Dios?", "Según Romanos 8:9-11 y Juan 14:16-18, ¿quién es el Consolador?", "¿Qué diferencia hay entre la obra del Espíritu en el Antiguo Testamento y después de Pentecostés?", "Menciona cinco obras del Espíritu en el creyente.", "¿Qué significa «sed llenos de Espíritu» en Efesios 5:18?"]},
 {"id": "simbolos-espiritu", "title": "Los símbolos del Espíritu Santo", "cat": "Neumatología", "obj": "Conocer los símbolos que la Biblia usa para enseñar cómo obra el Espíritu Santo (viento, fuego, agua, aceite, paloma, sello, arras y lluvia) y qué enseña cada uno para la vida del creyente.", "refs": ["Jn 3:8", "Hch 2:2-3", "Jn 7:37-39", "1 Jn 2:20", "Lc 3:22", "Ef 1:13-14", "Jl 2:23", "Mt 3:11"], "ctx": "La Biblia usa imágenes de la vida diaria para explicar realidades espirituales. Jesús habló del Espíritu como viento a Nicodemo (Jn 3) y como ríos de agua viva en la fiesta de los Tabernáculos (Jn 7), cuando los sacerdotes derramaban agua junto al altar. Juan el Bautista anunció un bautismo «en Espíritu Santo y en fuego» (Mt 3:11), y en Pentecostés se cumplieron el viento y el fuego (Hch 2:2-3).", "obs": "Juan 7:39 explica directamente el símbolo: «Y esto dijo del Espíritu que habían de recibir los que creyesen en él». El viento «de donde quiere sopla… así es todo aquel que es nacido del Espíritu» (Jn 3:8). En Pentecostés vino «un estruendo del cielo como de un viento recio» y se vieron «lenguas repartidas, como de fuego» (Hch 2:2-3): la Biblia dice «como», porque son imágenes de una realidad espiritual.", "doc": "Los símbolos no son el Espíritu, sino ventanas para entender cómo obra Dios por su Espíritu. En la enseñanza pentecostal apostólica ayudan a comprender que la experiencia del Espíritu es real y transformadora: purifica como fuego, da vida como agua, mueve como viento, consagra como aceite y garantiza la redención futura como sello y arras. Al interpretarlos hay que seguir la regla de oro de la hermenéutica: dar a un símbolo el sentido que la misma Biblia le da, sin inventar significados.", "alt": "Algunos intérpretes encuentran tipos del Espíritu en muchos detalles del Antiguo Testamento (por ejemplo, el siervo de Abraham en Génesis 24). Estas lecturas pueden ser útiles como ilustración, pero no deben usarse para fundar doctrinas: la doctrina se basa en pasajes que hablan del Espíritu de forma clara.", "app": "Cada símbolo es una invitación: dejar que el Espíritu sople, purifique, sacie, unja y selle nuestra vida.", "secs": [["1. El viento: poder invisible y soberano", "La misma palabra (rúaj en hebreo, pneuma en griego) significa viento y espíritu. Como el viento, el Espíritu no se ve, pero se ven sus efectos (Jn 3:8). En el valle de los huesos secos el viento trajo vida a un ejército muerto (Ez 37:9-10, 14). En Pentecostés el viento anunció el poder que venía sobre la iglesia (Hch 2:2). Enseña que el Espíritu da vida y no se puede controlar ni manipular."], ["2. El fuego: presencia y purificación", "Dios se manifestó en fuego en la zarza (Ex 3:2) y en el Sinaí (Ex 19:18). Juan anunció un bautismo en Espíritu y fuego (Mt 3:11), y en Pentecostés hubo lenguas como de fuego sobre cada uno (Hch 2:3). El fuego ilumina, calienta, purifica el metal y quema lo inútil (Mal 3:2-3). El Espíritu purifica el corazón y enciende el celo por Dios. Por eso se nos manda no apagarlo (1 Ts 5:19)."], ["3. El agua: vida y limpieza", "Jesús prometió que del interior del creyente correrían ríos de agua viva, y Juan aclara que hablaba del Espíritu (Jn 7:38-39). A la samaritana le ofreció agua que salta para vida eterna (Jn 4:14). Isaías unió las dos imágenes: «derramaré aguas sobre el secadal… mi espíritu derramaré sobre tu generación» (Is 44:3). El agua sacia la sed, da vida y limpia: así obra el Espíritu en el alma."], ["4. El aceite: unción y consagración", "En Israel se ungía con aceite a sacerdotes, reyes y a veces profetas para apartarlos al servicio de Dios (Ex 29:7; 1 S 16:13). Cuando Samuel ungió a David, «el espíritu de Jehová tomó á David» (1 S 16:13). Jesús dijo: «El Espíritu del Señor es sobre mí, por cuanto me ha ungido» (Lc 4:18). Los creyentes tienen «la unción del Santo» (1 Jn 2:20, 27). El aceite también daba luz en el candelero del tabernáculo (Ex 27:20) y en las lámparas de las vírgenes prudentes (Mt 25:4)."], ["5. La paloma: pureza y paz", "En el bautismo de Jesús el Espíritu descendió «en forma corporal, como paloma» (Lc 3:22). La paloma es símbolo de mansedumbre y pureza («sencillos como palomas», Mt 10:16) y recuerda la paloma que anunció a Noé el fin del juicio (Gn 8:11). El Espíritu es manso: no se impone por la fuerza y se aparta del ambiente de contienda."], ["6. El sello: propiedad y seguridad", "Los creyentes fueron «sellados con el Espíritu Santo de la promesa» (Ef 1:13; Ef 4:30). En la antigüedad un sello indicaba que algo era auténtico, que tenía dueño y que estaba protegido. El Espíritu marca al creyente como propiedad de Dios. El sello se conserva caminando en obediencia: no es licencia para pecar (2 Ti 2:19)."], ["7. Las arras: garantía del futuro", "Pablo llama al Espíritu «las arras de nuestra herencia» (Ef 1:14; 2 Co 1:22; 2 Co 5:5). Las arras eran el primer pago que garantizaba el pago completo. El Espíritu que hoy recibimos es un anticipo de la gloria venidera: la resurrección y la vida eterna (Ro 8:11, 23)."], ["8. La lluvia: avivamiento", "En Israel la lluvia temprana caía en otoño, al sembrar, y la tardía en primavera, antes de la cosecha (Dt 11:14). Joel usó esa imagen para anunciar el derramamiento del Espíritu (Jl 2:23, 28), y Santiago la relaciona con la paciencia hasta la venida del Señor (Stg 5:7). Muchos pentecostales ven en Pentecostés la lluvia temprana y en el avivamiento de los últimos tiempos la lluvia tardía, antes de la gran cosecha de almas. Es una aplicación devocional, no una doctrina establecida, pero expresa la esperanza de un gran mover del Espíritu antes de la venida de Cristo."]], "vida": ["Escoge un símbolo y medita en él una semana: ¿qué quiere hacer el Espíritu en ti con esa imagen?", "Pide a Dios que su fuego purifique lo que no le agrada en tu vida.", "Ora por lluvia del Espíritu sobre tu iglesia y tu familia (Zac 10:1).", "Recuerda que estás sellado: vive como propiedad de Dios.", "Comparte Juan 7:37-38 con alguien que tenga sed espiritual."], "memo": "Jn 7:38", "q": ["¿Qué versículo explica directamente que el agua viva es el Espíritu?", "¿Por qué el viento es un buen símbolo del Espíritu, según Juan 3:8?", "¿Qué enseña el fuego sobre la obra del Espíritu en el corazón?", "¿Qué significaba ungir con aceite en Israel y qué significa la unción hoy?", "¿Qué garantizan el sello y las arras?", "¿Qué regla debemos seguir para no inventar significados a los símbolos?"]},
 {"id": "hamartiologia", "title": "Hamartiología: la doctrina del pecado", "cat": "Hamartiología", "obj": "Comprender qué es el pecado según la Biblia, de dónde vino, cómo afectó al ser humano, qué clases de pecado hay y cuál es el único remedio que Dios ha provisto en Jesucristo.", "refs": ["Gn 3:1-7", "Ro 5:12", "Ro 3:23", "1 Jn 3:4", "Stg 4:17", "Is 59:1-2", "Ro 6:23", "1 Jn 1:7-9"], "ctx": "«Hamartiología» viene del griego hamartía, «pecado», y logos, «estudio». Es la parte de la teología que estudia el pecado: su naturaleza, su origen, sus consecuencias y su remedio. Sin entender el pecado no se entiende la cruz: Cristo vino «á salvar á los pecadores» (1 Ti 1:15). Génesis 3 narra la entrada del pecado en la humanidad, y Pablo explica sus consecuencias en Romanos 1–8.", "obs": "El pecado es «transgresión de la ley» (1 Jn 3:4), pero también no hacer el bien que se sabe que hay que hacer (Stg 4:17) y todo lo que no proviene de fe (Ro 14:23). Entró en el mundo «por un hombre… y por el pecado la muerte» (Ro 5:12). Alcanza a todos: «por cuanto todos pecaron, y están destituidos de la gloria de Dios» (Ro 3:23). Separa de Dios (Is 59:2). Su paga es la muerte, pero la dádiva de Dios es vida eterna en Cristo (Ro 6:23).", "doc": "Los Artículos de fe de la Iglesia Pentecostal Unida Internacional enseñan que Dios creó al hombre recto, que por la desobediencia cayó en pecado, y que solo puede ser rescatado por la sangre de Jesucristo. La enseñanza pentecostal apostólica sostiene que todo ser humano nace con una naturaleza inclinada al pecado, heredada de Adán (Sal 51:5; Ef 2:3), pero que cada persona es juzgada por sus propios pecados (Ez 18:20; Ro 14:12). Por eso se enseña que los niños pequeños, que aún no pueden distinguir el bien del mal, no son condenados (Dt 1:39; 2 S 12:23; Mt 19:14): llegan a ser responsables cuando conocen y quebrantan la voluntad de Dios, la llamada «edad de responsabilidad». El pecado no es solo un error o una enfermedad, sino rebelión contra un Dios santo, y no se quita con buenas obras ni con rituales, sino por la fe en Jesucristo, obedeciendo el evangelio: arrepentimiento, bautismo en agua en el nombre de Jesucristo para perdón de los pecados y recepción del Espíritu Santo (Hch 2:38). El creyente nacido de nuevo recibe poder para vencer el pecado (Ro 6:14; Ro 8:2).", "alt": "La tradición reformada (calvinista) enseña la depravación total y que la culpa de Adán se imputa a toda la humanidad, de modo que todos nacen culpables. La Iglesia católica enseña el pecado original, que se borra con el bautismo de infantes, y distingue entre pecados mortales y veniales. El pelagianismo, condenado por la iglesia antigua, negaba que la caída afectara la naturaleza humana. Hoy algunos reducen el pecado a problemas psicológicos o sociales.", "app": "Quien comprende la gravedad del pecado no lo justifica ni juega con él, sino que valora más la cruz y la gracia. La doctrina del pecado termina en esperanza: «cuando el pecado creció, sobrepujó la gracia» (Ro 5:20).", "secs": [["1. Las palabras de la Biblia para el pecado", "Hebreo: jattá, «errar el blanco» (la misma palabra se usa para los honderos que «no erraban», Jue 20:16); avón, «iniquidad», algo torcido o pervertido; pésha, «rebelión, transgresión», levantarse contra una autoridad. Griego: hamartía, «errar el blanco»; parábasis, «transgresión», pasar una línea marcada (Ro 4:15); anomía, «iniquidad», vivir sin ley (1 Jn 3:4); paráptoma, «delito», un paso en falso (Ef 2:1); ofeílema, «deuda» (Mt 6:12); asébeia, «impiedad», falta de reverencia a Dios (Ro 1:18). Juntas muestran que el pecado es fallar el propósito de Dios, torcer lo recto y rebelarse contra Él."], ["2. ¿Qué es el pecado?", "Es todo lo que contradice la naturaleza santa y la voluntad de Dios, en pensamiento, palabra, obra u omisión. Su raíz es el orgullo y la independencia de Dios: querer ser como Dios sin Dios (Gn 3:5). Por eso David, aunque dañó a Urías y a Betsabé, confesó: «A ti, á ti solo he pecado» (Sal 51:4). Todo pecado es, ante todo, contra Dios."], ["3. El origen del pecado", "El pecado no comenzó en el hombre. El diablo «peca desde el principio» (1 Jn 3:8), y su caída se relaciona con el orgullo (1 Ti 3:6). Muchos intérpretes ven en Isaías 14:12-15 y Ezequiel 28:12-17, que hablan de los reyes de Babilonia y Tiro, una descripción de fondo de la caída de Satanás: «Perfecto eras… hasta que se halló en ti maldad» (Ez 28:15). En la humanidad, el pecado entró cuando Adán y Eva desobedecieron el mandato de Dios (Gn 2:16-17; Gn 3:6). Dios no es autor del pecado (Stg 1:13): creó seres libres, capaces de amarle y obedecerle por voluntad propia."], ["4. Cómo obró la primera tentación", "Génesis 3 muestra un patrón que se repite: la serpiente siembra duda sobre la Palabra («¿Conque Dios os ha dicho…?», v. 1), luego la niega abiertamente («No moriréis», v. 4) y presenta a Dios como alguien que retiene algo bueno (v. 5). Eva vio que el árbol era bueno para comer, agradable a los ojos y codiciable para alcanzar sabiduría (v. 6). Juan describe lo mismo: «la concupiscencia de la carne, y la concupiscencia de los ojos, y la soberbia de la vida» (1 Jn 2:16)."], ["5. Las consecuencias de la caída", "Muerte espiritual: separación inmediata de Dios (Gn 2:17; Ef 2:1); el hombre se escondió de Dios (Gn 3:8) y fue echado del huerto (Gn 3:23-24). Muerte física: «polvo eres, y al polvo serás tornado» (Gn 3:19; Ro 5:12). Culpa y vergüenza (Gn 3:7, 10). Relaciones dañadas: Adán culpa a Eva y Eva a la serpiente (Gn 3:12-13); pronto viene el primer asesinato (Gn 4:8). Dolor y trabajo penoso (Gn 3:16-19). La creación sujeta a corrupción (Ro 8:20-22). Una naturaleza inclinada al mal (Gn 6:5; Jer 17:9) y el peligro de la muerte segunda (Ap 20:14)."], ["6. La universalidad del pecado", "«No hay justo, ni aun uno» (Ro 3:10). Todos, judíos y gentiles, religiosos y paganos, están bajo pecado (Ro 3:9, 23). «no hay hombre justo en la tierra, que haga bien y nunca peque» (Ec 7:20). Aun el creyente debe reconocer: «Si dijéremos que no tenemos pecado, nos engañamos á nosotros mismos» (1 Jn 1:8). Nadie puede salvarse por sus méritos: todos necesitan a Cristo."], ["7. Naturaleza pecaminosa y responsabilidad personal", "David dijo: «en pecado me concibió mi madre» (Sal 51:5); Pablo, que éramos «por naturaleza hijos de ira» (Ef 2:3). Heredamos de Adán una naturaleza caída, inclinada al pecado. Pero la Biblia también enseña que «el alma que pecare, esa morirá; el hijo no llevará por el pecado del padre» (Ez 18:20) y que «cada uno de nosotros dará á Dios razón de sí» (Ro 14:12). Dios habló de los niños que «no saben hoy bueno ni malo» (Dt 1:39), David esperaba ver a su hijo muerto (2 S 12:23) y Jesús dijo que de los niños es el reino de los cielos (Mt 19:14). Por eso no se bautiza a los niños pequeños: el bautismo es para quien puede creer y arrepentirse (Hch 2:38; Mr 16:16)."], ["8. Clases de pecado", "De comisión (hacer lo prohibido) y de omisión (no hacer lo debido, Stg 4:17; Mt 25:42-45). Por ignorancia o yerro (Lv 4:2; Lc 23:34) y por soberbia o presunción, sabiendo que es malo (Nm 15:30; Sal 19:13). De pensamiento (Mt 5:28), de palabra (Mt 12:36-37) y de obra (Ga 5:19-21). De la carne y del espíritu, como el orgullo, la amargura o la incredulidad (2 Co 7:1; He 3:12). Todo pecado separa de Dios, pero la Biblia muestra grados de responsabilidad: «mayor pecado tiene» (Jn 19:11); el que conocía la voluntad de su señor y no la hizo será más castigado (Lc 12:47-48)."], ["9. La blasfemia contra el Espíritu Santo", "Jesús dijo que «la blasfemia contra el Espíritu no será perdonada» (Mt 12:31-32). En el contexto, los fariseos veían a Jesús echar fuera demonios por el Espíritu de Dios y, sabiendo que era obra de Dios, la atribuían a Satanás (Mt 12:24-28; Mr 3:22, 30). No es una palabra dicha en un momento de debilidad, sino un rechazo consciente y endurecido de la obra evidente de Dios. Hebreos advierte también contra el apartarse voluntariamente después de haber conocido la verdad (He 6:4-6; He 10:26-29). Quien siente dolor por su pecado y desea volver a Dios muestra que el Espíritu todavía lo está llamando."], ["10. El remedio de Dios", "Dios no dejó al hombre en su pecado. Ya en Génesis 3:15 prometió que la simiente de la mujer heriría a la serpiente, y vistió a Adán y Eva con pieles (Gn 3:21), anticipo del sacrificio. Jesucristo, Dios manifestado en carne y sin pecado (1 Ti 3:16; He 4:15), cargó nuestros pecados en la cruz (1 P 2:24). Su sangre limpia de todo pecado (1 Jn 1:7). «Si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos» (Is 1:18). El pecador responde arrepintiéndose, bautizándose en el nombre de Jesucristo para el perdón de los pecados y recibiendo el Espíritu Santo, que le da poder para vivir libre (Hch 2:38; Ro 8:2)."]], "vida": ["Pide al Espíritu que te muestre cualquier pecado oculto (Sal 139:23-24).", "No llames «debilidad» o «error» a lo que Dios llama pecado: confiésalo por su nombre (1 Jn 1:9).", "Revisa también los pecados de omisión: ¿qué bien sabes que debes hacer y no haces?", "Da gracias a Dios por la sangre de Cristo, que limpia de todo pecado.", "Comparte con alguien que vive en culpa la esperanza de Isaías 1:18."], "memo": "Ro 6:23", "q": ["¿Qué significan las palabras jattá y hamartía, y qué enseñan sobre el pecado?", "¿Qué tres definiciones de pecado dan 1 Juan 3:4, Santiago 4:17 y Romanos 14:23?", "¿Qué pasos de la tentación se ven en Génesis 3:1-6?", "Menciona cuatro consecuencias de la caída.", "¿Cómo se armonizan Salmo 51:5 y Ezequiel 18:20?", "¿Qué es la blasfemia contra el Espíritu Santo según su contexto en Mateo 12?", "¿Cuál es el único remedio para el pecado?"]},
 {"id": "tentacion-victoria", "title": "El creyente frente al pecado: tentación y victoria", "cat": "Hamartiología", "obj": "Aprender cómo obra la tentación, cuáles son los enemigos del creyente, qué recursos da Dios para vencer el pecado y qué hacer cuando se ha caído.", "refs": ["Stg 1:13-15", "1 Co 10:13", "Mt 4:1-4", "He 4:15-16", "Ro 6:11-14", "Ga 5:16-17", "1 Jn 2:1-2", "Pr 28:13"], "ctx": "La salvación no termina con el nuevo nacimiento: comienza una vida de batalla contra el pecado y de crecimiento en santidad. Santiago escribe a creyentes probados por dificultades y tentaciones. Pablo escribe a los corintios, que vivían en una ciudad muy corrompida, y a los romanos y gálatas para explicar cómo vive el creyente libre del pecado. Juan escribe a sus «hijitos» para que no pequen, y les muestra qué hacer si pecan.", "obs": "Dios no tienta a nadie: cada uno es tentado por su propia concupiscencia; el deseo concibe y da a luz el pecado, y el pecado consumado da a luz la muerte (Stg 1:13-15). Ninguna tentación es más grande de lo que el creyente puede soportar, y Dios da la salida (1 Co 10:13). Jesús fue tentado en todo, pero sin pecado, y por eso puede socorrer (He 4:15-16; He 2:18). Juan escribe «para que no pequéis», pero si alguno peca, «abogado tenemos para con el Padre, á Jesucristo el justo» (1 Jn 2:1).", "doc": "La enseñanza pentecostal apostólica afirma que el creyente nacido de nuevo ya no es esclavo del pecado: el Espíritu le da poder para vivir en santidad (Ro 6:14; Ro 8:2-4). Ser tentado no es pecado; ceder a la tentación sí lo es. El creyente no practica el pecado como forma de vida (1 Jn 3:9, el verbo griego indica una práctica continua), pero si cae, hay perdón al confesarlo y apartarse (1 Jn 1:9; Pr 28:13). Esta tradición, con la mayoría de los pentecostales, enseña también que la salvación puede perderse si el creyente se aparta voluntariamente de Cristo y persiste en el pecado sin arrepentirse (He 3:12-14; He 10:26; Ga 6:7-8). Por eso la vida cristiana se vive con gozo y seguridad en Cristo, pero también con vigilancia.", "alt": "La doctrina calvinista de la perseverancia de los santos («una vez salvo, siempre salvo») enseña que quien es verdaderamente salvo no puede perder la salvación. Algunas corrientes de santidad enseñaron una «perfección sin pecado» alcanzada en una segunda experiencia. Otras posturas minimizan el pecado del creyente afirmando que la gracia lo cubre todo sin necesidad de arrepentimiento.", "app": "El creyente no vive con miedo al pecado ni en paz con él, sino en victoria por el Espíritu y, si cae, en arrepentimiento rápido y sincero.", "secs": [["1. Los tres enemigos", "El mundo: el sistema de valores que vive sin Dios, con sus deseos de la carne, de los ojos y la vanagloria de la vida (1 Jn 2:15-17; Stg 4:4). La carne: la naturaleza caída que todavía desea lo contrario al Espíritu (Ga 5:17; Ro 7:18). El diablo: un enemigo real que anda como león rugiente (1 P 5:8), engaña (2 Co 11:3) y acusa (Ap 12:10). Contra el mundo, el creyente no se conforma (Ro 12:2); contra la carne, la hace morir por el Espíritu (Ro 8:13); contra el diablo, lo resiste firme en la fe (Stg 4:7)."], ["2. Cómo funciona la tentación", "Santiago describe un proceso: el deseo atrae y seduce (Stg 1:14), el deseo «concibe» cuando la voluntad lo acepta, nace el pecado y, al completarse, produce muerte (Stg 1:15). La lucha se gana mejor al principio: en el pensamiento, antes de que el deseo conciba. Por eso Pablo manda ir «cautivando todo intento á la obediencia de Cristo» (2 Co 10:5) y pensar en lo que es verdadero, honesto y puro (Fil 4:8)."], ["3. Tentación no es pecado", "Jesús fue tentado y nunca pecó (He 4:15). Un pensamiento que llega no es pecado; detenerse en él, alimentarlo y consentirlo sí lo es (Mt 5:28). Muchos creyentes se sienten condenados solo por ser tentados; la Biblia les recuerda que la tentación es común a todos (1 Co 10:13) y que pueden vencerla."], ["4. El ejemplo de Jesús en el desierto", "Lleno del Espíritu, Jesús fue tentado cuarenta días (Lc 4:1-2). El diablo atacó el deseo físico (pan), el orgullo espiritual (lanzarse del templo) y la ambición (los reinos del mundo). Jesús respondió cada vez con la Palabra: «Escrito está» (Mt 4:4, 7, 10). Venció como hombre lleno del Espíritu y armado con la Escritura, y así nos mostró cómo vencer."], ["5. Los recursos para vencer", "La Palabra guardada en el corazón (Sal 119:11; Ef 6:17). La oración y la vigilancia: «Velad y orad, para que no entréis en tentación» (Mt 26:41). Andar en el Espíritu (Ga 5:16). Considerarse muerto al pecado y vivo para Dios (Ro 6:11-13). Huir de lo que tienta, como José (Gn 39:12; 2 Ti 2:22; 1 Co 6:18). No proveer para la carne (Ro 13:14). La armadura de Dios (Ef 6:10-18). La comunión y el consejo de la iglesia (He 3:13; Ec 4:9-10)."], ["6. Cuando el creyente cae", "Primero, reconocerlo sin excusas, como David (Sal 51:3-4). Segundo, confesarlo a Dios: «Si confesamos nuestros pecados, él es fiel y justo para que nos perdone» (1 Jn 1:9). Tercero, apartarse: «el que los confiesa y se aparta, alcanzará misericordia» (Pr 28:13). Cuarto, reparar el daño causado cuando sea posible (Lc 19:8). Quinto, levantarse y seguir: Pedro negó a Jesús, lloró amargamente y fue restaurado (Lc 22:61-62; Jn 21:15-17). Los hermanos espirituales deben restaurar al caído con mansedumbre (Ga 6:1)."], ["7. El peligro de endurecerse", "Hebreos advierte: «Mirad, hermanos, que en ninguno de vosotros haya corazón malo de incredulidad para apartarse del Dios vivo» y exhorta a animarse cada día «porque ninguno de vosotros se endurezca con engaño de pecado» (He 3:12-13). El pecado tolerado endurece poco a poco la conciencia (1 Ti 4:2). «No os engañéis: Dios no puede ser burlado: que todo lo que el hombre sembrare, eso también segará» (Ga 6:7)."], ["8. Crecer en santidad", "La santificación tiene un comienzo en el nuevo nacimiento (1 Co 6:11) y un crecimiento de toda la vida: somos transformados «de gloria en gloria» por el Espíritu (2 Co 3:18). Dios obra en nosotros el querer y el hacer, y nosotros nos ocupamos en nuestra salvación con temor y temblor (Fil 2:12-13). La meta es la semejanza a Cristo (Ro 8:29)."]], "vida": ["Identifica cuál es tu área de mayor tentación y prepara un versículo para responder, como Jesús.", "Pon una barrera concreta: aléjate de lugares, personas, aplicaciones o hábitos que te llevan a caer.", "Busca un hermano maduro o a tu pastor para orar y rendir cuentas.", "Si caíste, no esperes: confiesa hoy, apártate y vuelve a levantarte.", "Ora cada mañana: «no nos metas en tentación, mas líbranos del mal» (Mt 6:13)."], "memo": "1 Co 10:13", "q": ["Según Santiago 1:13-15, ¿cuáles son los pasos que llevan de la tentación a la muerte?", "¿Por qué ser tentado no es pecado?", "¿Cómo venció Jesús la tentación en el desierto?", "¿Cómo se lucha contra el mundo, la carne y el diablo?", "¿Qué pasos da un creyente cuando cae, según 1 Juan 1:9 y Proverbios 28:13?", "¿Qué advierte Hebreos 3:12-13 sobre el pecado tolerado?"]},
 {"id": "muerte-resurreccion", "title": "La muerte, el estado intermedio y la resurrección", "cat": "Escatología", "obj": "Saber qué enseña la Biblia sobre lo que sucede al morir, dónde están los muertos antes de la resurrección, cuántas resurrecciones habrá y cómo será el cuerpo resucitado.", "refs": ["He 9:27", "Ec 12:7", "Fil 1:21-23", "2 Co 5:6-8", "Lc 16:22-26", "Lc 23:43", "Jn 5:28-29", "1 Co 15:42-44"], "ctx": "La muerte es la experiencia más segura de la vida humana y la que más preguntas despierta. En el Antiguo Testamento la revelación sobre el más allá era parcial: se hablaba del Seol, el lugar de los muertos, y aparecían destellos de esperanza en la resurrección (Job 19:25-26; Sal 16:10; Dn 12:2). Jesús trajo plena luz: venció la muerte y «sacó á la luz la vida y la inmortalidad por el evangelio» (2 Ti 1:10).", "obs": "«Está establecido á los hombres que mueran una vez, y después el juicio» (He 9:27). Al morir, el polvo vuelve a la tierra y el espíritu a Dios que lo dio (Ec 12:7). Pablo dice que morir es «ser desatado, y estar con Cristo, lo cual es mucho mejor» (Fil 1:23) y que estar ausentes del cuerpo es estar «presentes al Señor» (2 Co 5:8). Jesús dijo al ladrón: «Hoy estarás conmigo en el paraíso» (Lc 23:43). En el relato del rico y Lázaro, ambos están conscientes después de morir, uno consolado y otro atormentado, con una gran sima entre ellos (Lc 16:22-26). Jesús anunció dos destinos en la resurrección: «de vida» y «de condenación» (Jn 5:29).", "doc": "La enseñanza pentecostal apostólica afirma que el ser humano tiene un alma y espíritu que no dejan de existir con la muerte del cuerpo. Al morir, el creyente va consciente a la presencia del Señor, en paz y descanso, esperando la resurrección del cuerpo; el que muere sin Cristo va a un lugar de tormento consciente, esperando el juicio final (Lc 16:22-26). La muerte fija el destino eterno: no hay segunda oportunidad, purgatorio ni reencarnación (He 9:27; Lc 16:26). Habrá una resurrección corporal de todos los muertos: la primera resurrección, de los justos, que incluye la resurrección de los muertos en Cristo en el arrebatamiento y la de los mártires de la tribulación; y la segunda, de los demás muertos, al final del milenio, para el juicio del gran trono blanco (Ap 20:4-6, 12-13). Los cuerpos resucitados de los salvos serán incorruptibles y gloriosos, semejantes al cuerpo glorificado de Cristo (Fil 3:21).", "alt": "Los adventistas y los Testigos de Jehová enseñan el «sueño del alma» o la inconsciencia total hasta la resurrección, y algunos de ellos la aniquilación de los impíos. La Iglesia católica enseña el purgatorio como lugar de purificación para los que mueren en gracia pero no plenamente purificados. Las religiones orientales enseñan la reencarnación. El espiritismo pretende comunicarse con los muertos, algo que la Biblia prohíbe (Dt 18:10-12; Is 8:19-20).", "app": "El creyente no teme a la muerte, porque Cristo le quitó el aguijón (1 Co 15:55-57). Llora a sus muertos, pero no «como los otros que no tienen esperanza» (1 Ts 4:13). Y quien aún no está en Cristo debe saber que ahora es «el día de salud» (2 Co 6:2).", "secs": [["1. ¿Qué es la muerte?", "Bíblicamente, morir es separarse. La muerte física es la separación del espíritu y el cuerpo: «el cuerpo sin espíritu está muerto» (Stg 2:26; Gn 35:18). La muerte espiritual es la separación de Dios por el pecado (Ef 2:1; Is 59:2). La muerte segunda es la separación eterna de Dios en el lago de fuego (Ap 20:14). La muerte entró por el pecado (Ro 5:12) y es el último enemigo que será destruido (1 Co 15:26)."], ["2. El creyente al morir", "No deja de existir ni queda inconsciente: va a estar con Cristo (Fil 1:23; 2 Co 5:8). El Nuevo Testamento llama a la muerte del creyente «dormir» (1 Ts 4:13; Jn 11:11), una imagen que se refiere al cuerpo, que reposa hasta despertar en la resurrección, y que expresa paz: no describe al alma inconsciente, porque Lázaro está consolado (Lc 16:25) y las almas de los mártires hablan bajo el altar (Ap 6:9-10). «Bienaventurados los muertos que de aquí adelante mueren en el Señor… descansarán de sus trabajos» (Ap 14:13)."], ["3. El que muere sin Cristo", "El rico abrió los ojos «en el infierno» (en griego, Hades), estando en tormentos; veía, recordaba, sentía y rogaba (Lc 16:23-28). No podía pasar al lugar de consuelo ni enviar aviso a sus hermanos: lo que necesitaban era oír a «Moisés y á los profetas» (Lc 16:29-31). El Hades es un lugar temporal; al final será entregado y lanzado al lago de fuego (Ap 20:13-14)."], ["4. Seol, Hades, paraíso y Gehena", "Seol (hebreo) y Hades (griego) significan el lugar de los muertos en general; en el Antiguo Testamento incluye a justos e impíos. En Lucas 16 el Hades tiene dos partes separadas: el seno de Abraham, de consuelo, y un lugar de tormento. Paraíso es el lugar de los justos con Dios (Lc 23:43; 2 Co 12:2-4). Muchos intérpretes pentecostales enseñan, a partir de Efesios 4:8-10, que antes de la resurrección de Cristo los justos estaban en el seno de Abraham y que Cristo los llevó consigo al ascender; es una interpretación, no una afirmación directa del texto. Gehena es el lugar del castigo final, el lago de fuego (Mt 10:28; Mr 9:43)."], ["5. Lo que la Biblia rechaza", "La reencarnación: se muere una vez (He 9:27). El purgatorio: la sangre de Cristo limpia de todo pecado (1 Jn 1:7) y no hay paso entre un lugar y otro después de la muerte (Lc 16:26). La comunicación con los muertos: está prohibida y abre la puerta al engaño demoníaco (Dt 18:10-12; 1 Cr 10:13-14). La oración por los muertos para cambiar su destino: «he aquí ahora el día de salud» (2 Co 6:2)."], ["6. La certeza de la resurrección", "La fe cristiana se sostiene sobre la resurrección de Cristo: «si Cristo no resucitó, vuestra fe es vana» (1 Co 15:17). Cristo es las «primicias» de los que durmieron (1 Co 15:20): como la primera gavilla garantizaba la cosecha, su resurrección garantiza la nuestra. Jesús dijo: «Yo soy la resurrección y la vida» (Jn 11:25). Job ya esperaba: «aun he de ver en mi carne á Dios» (Job 19:26)."], ["7. Las dos resurrecciones", "Daniel y Jesús hablan de dos clases de resurrección: para vida eterna y para vergüenza (Dn 12:2; Jn 5:28-29; Hch 24:15). Apocalipsis 20 las separa por mil años: «Esta es la primera resurrección. Bienaventurado y santo el que tiene parte en la primera resurrección: la segunda muerte no tiene potestad en éstos» (Ap 20:5-6). La primera resurrección, la de los justos, se da en etapas, como una cosecha: Cristo las primicias; luego «los que son de Cristo, en su venida» (1 Co 15:23), en el arrebatamiento; y los mártires de la tribulación (Ap 20:4). Los demás muertos se levantan al final del milenio para el juicio (Ap 20:5, 12-13)."], ["8. El cuerpo de resurrección", "Será el mismo cuerpo transformado, como la semilla que se siembra y brota en planta (1 Co 15:36-38). Se siembra en corrupción y se levanta en incorrupción; en vergüenza y se levanta en gloria; en flaqueza y se levanta en poder; cuerpo animal y se levanta cuerpo espiritual (1 Co 15:42-44). Será semejante al cuerpo glorioso de Cristo (Fil 3:21; 1 Jn 3:2), que podía ser tocado y comer, pero no estaba limitado como el nuestro (Lc 24:39-43; Jn 20:19). Sin enfermedad, dolor ni muerte (Ap 21:4)."]], "vida": ["Si has perdido a un ser querido en el Señor, lee 1 Tesalonicenses 4:13-18 y encuentra consuelo.", "Pregúntate: si muriera hoy, ¿dónde estaría? Asegura tu salvación ahora (2 Co 6:2).", "Aléjate de toda práctica de espiritismo, horóscopos o consultas a «muertos».", "Cuida tu cuerpo como templo del Espíritu, sabiendo que Dios lo resucitará (1 Co 6:13-14, 19).", "Memoriza Juan 11:25-26 y compártelo en un funeral o con alguien que tema a la muerte."], "memo": "Jn 11:25-26", "q": ["¿Qué tres clases de muerte menciona la Biblia?", "¿Qué enseñan Filipenses 1:23 y 2 Corintios 5:8 sobre el creyente al morir?", "¿Qué aprendemos del rico y Lázaro sobre el estado después de la muerte?", "¿Qué diferencia hay entre Hades y el lago de fuego?", "¿Por qué la Biblia rechaza la reencarnación y el purgatorio?", "¿Cuáles son las dos resurrecciones de Apocalipsis 20 y quiénes participan en cada una?", "¿Cómo será el cuerpo resucitado según 1 Corintios 15:42-44?"]},
 {"id": "juicios-eternidad", "title": "Los juicios finales y el estado eterno", "cat": "Escatología", "obj": "Estudiar los juicios que la Biblia anuncia (el tribunal de Cristo, el juicio de las naciones, el de Satanás y el gran trono blanco), la realidad del castigo eterno y la gloria de los cielos nuevos y la tierra nueva.", "refs": ["Hch 17:30-31", "2 Co 5:10", "1 Co 3:11-15", "Mt 25:31-34", "Ap 20:11-15", "Mt 25:46", "Ap 21:1-7", "Ap 22:3-5"], "ctx": "Dios es justo y la historia no termina en el caos: termina en juicio y en restauración. Pablo predicó en Atenas que Dios «ha establecido un día, en el cual ha de juzgar al mundo con justicia» (Hch 17:31). Jesús enseñó sobre el juicio con parábolas y con palabras directas (Mt 25). El Apocalipsis cierra la Biblia mostrando el juicio final y la nueva creación, como respuesta a Génesis 1–3: lo que se perdió por el pecado es restaurado y superado.", "obs": "Dios juzgará al mundo «por aquel varón al cual determinó» (Hch 17:31), y el Padre «todo el juicio dió al Hijo» (Jn 5:22). Los creyentes comparecerán ante el tribunal de Cristo para recibir según lo que hayan hecho (2 Co 5:10). Los muertos serán juzgados ante el gran trono blanco «según sus obras», y el que no se halló escrito en el libro de la vida fue lanzado al lago de fuego (Ap 20:12, 15). Jesús dijo: «irán éstos al tormento eterno, y los justos á la vida eterna» (Mt 25:46). En la nueva Jerusalén habrá «el trono de Dios y del Cordero», sus siervos «verán su cara, y su nombre estará en sus frentes» (Ap 22:3-4).", "doc": "Los Artículos de fe de la Iglesia Pentecostal Unida Internacional confiesan el juicio eterno: los justos tendrán vida eterna y los impíos castigo eterno. La fe pentecostal apostólica unicitaria enseña que el juez es Jesucristo, en quien habita toda la plenitud de la Deidad (Col 2:9): el único Dios juzga por medio del hombre Cristo Jesús (Hch 17:31; Jn 5:22, 27). El creyente no viene a condenación, porque sus pecados fueron juzgados en la cruz (Jn 5:24; Ro 8:1), pero sus obras serán evaluadas ante el tribunal de Cristo para recompensa o pérdida (1 Co 3:13-15). Los que rechazan a Cristo serán juzgados ante el gran trono blanco y sufrirán un castigo real, consciente y eterno en el lago de fuego, con grados según su responsabilidad (Lc 12:47-48; Mt 11:22-24). Los salvos vivirán eternamente con Dios en cielos nuevos y tierra nueva. Apocalipsis 22:3-4 habla de un solo trono «de Dios y del Cordero», de un solo rostro y un solo nombre: en la eternidad veremos al único Dios en la persona de Jesucristo.", "alt": "El aniquilacionismo (sostenido por adventistas, Testigos de Jehová y algunos evangélicos) enseña que los impíos dejan de existir en vez de sufrir un castigo eterno. El universalismo enseña que al final todos serán salvos. Algunos intérpretes amilenaristas ven un solo juicio general al final de la historia, en el que se presentan justos e impíos juntos, en vez de varios juicios distintos. La Iglesia católica añade el juicio particular de cada persona al morir y el purgatorio.", "app": "El juicio de Dios es un llamado urgente al arrepentimiento: «Dios… ahora denuncia á todos los hombres en todos los lugares que se arrepientan» (Hch 17:30). Para el creyente es un llamado a la fidelidad, y la promesa de la eternidad es el mayor consuelo en medio del dolor presente (Ro 8:18).", "secs": [["1. Jesucristo, el juez", "La Biblia dice que Dios juzgará (Ro 2:16; He 12:23) y también que Cristo juzgará (Jn 5:22; 2 Ti 4:1). No es contradicción: el único Dios juzga por medio del hombre que Él mismo vino a ser. Dios juzgará «lo encubierto de los hombres… por Jesucristo» (Ro 2:16). El que fue juzgado injustamente por los hombres será el juez justo de todos; y el juez es también el Salvador que pagó por los pecados de quien cree en Él."], ["2. El juicio del pecado del creyente en la cruz", "En la cruz Dios juzgó el pecado de todos los que creen: Cristo «llevó nuestros pecados en su cuerpo sobre el madero» (1 P 2:24). Por eso «el que oye mi palabra, y cree… no vendrá á condenación, mas pasó de muerte á vida» (Jn 5:24), y «ninguna condenación hay para los que están en Cristo Jesús» (Ro 8:1). El creyente no teme el día del juicio (1 Jn 4:17)."], ["3. El tribunal de Cristo", "En griego bema: la tarima donde se sentaba el juez o donde se premiaba a los atletas. Todos los creyentes comparecerán ante él (2 Co 5:10; Ro 14:10-12). No es para decidir la salvación, sino para evaluar la obra de cada uno: lo edificado con oro, plata y piedras preciosas permanecerá; lo edificado con madera, heno y hojarasca se quemará; uno recibirá recompensa y otro sufrirá pérdida, aunque él mismo será salvo «así como por fuego» (1 Co 3:12-15). Se evaluarán las obras, las palabras, los motivos y la fidelidad (Mt 12:36; 1 Co 4:5; Lc 19:17)."], ["4. Las coronas", "El Nuevo Testamento menciona recompensas llamadas coronas: incorruptible, para los que se disciplinan en la carrera (1 Co 9:25); de gozo, por las almas ganadas (1 Ts 2:19); de justicia, para los que aman la venida del Señor (2 Ti 4:8); de vida, para los que soportan la prueba y son fieles hasta la muerte (Stg 1:12; Ap 2:10); de gloria, para los pastores fieles (1 P 5:4). Los ancianos del Apocalipsis echan sus coronas delante del trono (Ap 4:10): toda recompensa vuelve como adoración a Dios."], ["5. El juicio de las naciones", "Cuando el Hijo del hombre venga en su gloria, se sentará en su trono y reunirá a las naciones; apartará a unos de otros como el pastor aparta las ovejas de los cabritos, y el criterio será cómo trataron a sus «hermanos pequeñitos» (Mt 25:31-46). Muchos intérpretes pentecostales ubican este juicio al comienzo del milenio, sobre los que sobreviven a la tribulación; otros lo identifican con el juicio final. En cualquier caso enseña que la fe verdadera se muestra en obras de misericordia."], ["6. El juicio de Satanás y de los ángeles caídos", "Satanás ya fue juzgado en la cruz (Jn 12:31; Jn 16:11; Col 2:15), pero la sentencia se ejecuta al final: es lanzado al lago de fuego, donde están la bestia y el falso profeta, y será atormentado por los siglos de los siglos (Ap 20:10). Los ángeles que pecaron están reservados para el juicio (2 P 2:4; Jud 6), y los santos participarán en ese juicio (1 Co 6:3). El fuego eterno fue «preparado para el diablo y para sus ángeles» (Mt 25:41): Dios no lo hizo para el ser humano."], ["7. El juicio del gran trono blanco", "Después del milenio, Juan vio «un gran trono blanco y al que estaba sentado sobre él», de cuya presencia huyeron la tierra y el cielo (Ap 20:11). Comparecen los muertos, grandes y pequeños; el mar, la muerte y el Hades entregan a sus muertos. Se abren libros, que registran las obras, y el libro de la vida. Todos son juzgados según sus obras, y el que no se halla en el libro de la vida es lanzado al lago de fuego (Ap 20:12-15). Es un juicio perfectamente justo: nadie podrá alegar ignorancia (Ro 1:20; Ro 2:14-16), y habrá diferencia de castigo según la luz que cada uno recibió (Mt 11:22-24; Lc 12:47-48)."], ["8. El castigo eterno", "Jesús es quien más habló del infierno. Lo describe como fuego que nunca se apaga y gusano que no muere (Mr 9:43-48), tinieblas de afuera, lloro y crujir de dientes (Mt 8:12), tormento eterno (Mt 25:46) y perdición eterna, excluidos de la presencia del Señor (2 Ts 1:9). «El humo del tormento de ellos sube para siempre jamás» (Ap 14:11). La misma palabra «eterno» describe la vida de los justos y el castigo de los impíos (Mt 25:46). Dios no se complace en la muerte del impío (Ez 33:11) y no quiere que ninguno perezca (2 P 3:9): por eso dio a su Hijo y llama hoy al arrepentimiento."], ["9. Cielos nuevos y tierra nueva", "Dios promete una creación renovada (Is 65:17; 2 P 3:13). Los cielos y la tierra actuales serán purificados por fuego (2 P 3:10-12) y Juan ve un cielo nuevo y una tierra nueva (Ap 21:1). La nueva Jerusalén desciende del cielo, «dispuesta como una esposa ataviada para su marido» (Ap 21:2): una ciudad de oro, con muros de jaspe, doce puertas de perla y doce cimientos con los nombres de los apóstoles (Ap 21:10-21). No hay templo, «porque el Señor Dios Todopoderoso es el templo de ella, y el Cordero» (Ap 21:22), ni necesidad de sol, porque la gloria de Dios la ilumina (Ap 21:23)."], ["10. La vida eterna con Dios", "Dios morará con los hombres y será su Dios (Ap 21:3). No habrá muerte, ni llanto, ni clamor, ni dolor (Ap 21:4). Volverán el río de agua de vida y el árbol de la vida que el hombre perdió en Edén, y ya no habrá maldición (Ap 22:1-3; Gn 3:22-24). Sus siervos le servirán, verán su rostro y su nombre estará en sus frentes; reinarán por los siglos de los siglos (Ap 22:3-5). Lo más glorioso del cielo no son sus calles de oro, sino ver cara a cara al Dios que se hizo hombre para salvarnos (1 Co 13:12; 1 Jn 3:2)."]], "vida": ["Vive cada día pensando en el tribunal de Cristo: ¿con qué materiales estás edificando? (1 Co 3:12-13).", "Sirve con motivos puros: Dios recompensa lo que se hace en secreto (Mt 6:4).", "Deja que la realidad del juicio te mueva a predicar a tus familiares y amigos con amor y urgencia (2 Co 5:11).", "Cuando sufras, lee Apocalipsis 21:1-7 y Romanos 8:18.", "Da gracias a Dios porque en Cristo no hay condenación para ti (Ro 8:1)."], "memo": "2 Co 5:10", "q": ["¿Por qué la Biblia dice que Dios juzgará y también que Cristo juzgará (Hechos 17:31; Romanos 2:16)?", "¿Por qué el creyente no viene a condenación, pero sí comparece ante el tribunal de Cristo?", "¿Qué significan el oro, la plata y las piedras preciosas frente a la madera, el heno y la hojarasca en 1 Corintios 3?", "¿Quiénes son juzgados ante el gran trono blanco y con qué criterio?", "¿Qué enseña Mateo 25:46 sobre la duración del castigo y de la vida eterna?", "¿Qué cosas de Génesis 1–3 se restauran en Apocalipsis 21–22?", "¿Qué revela Apocalipsis 22:3-4 sobre el Dios que veremos en la eternidad?"]},
 {"id": "cristologia", "title": "Cristología: la persona de Jesucristo", "cat": "Cristología", "obj": "Estudiar quién es Jesucristo según la Biblia: verdadero Dios y verdadero hombre, el único Dios manifestado en carne, y entender desde la fe pentecostal apostólica unicitaria los textos que hablan de su deidad, de su humanidad y de su relación con el Padre.", "refs": ["Jn 1:1-3", "Jn 1:14", "1 Ti 3:16", "Col 2:9", "Is 9:6", "Lc 1:35", "He 2:14-17", "Jn 14:8-10"], "ctx": "«Cristología» viene de Khristós, «Ungido» (en hebreo Mashíaj, Mesías), y logos, «estudio»: es la doctrina de la persona y la obra de Jesucristo. Es el centro de la fe cristiana, porque Jesús mismo preguntó: «Y vosotros, ¿quién decís que soy?» (Mt 16:15). Juan escribió su evangelio «para que creáis que Jesús es el Cristo, el Hijo de Dios» (Jn 20:31). Pablo escribió Colosenses contra enseñanzas que rebajaban a Cristo y le añadían intermediarios.", "obs": "Juan dice que «el Verbo era Dios» y que «aquel Verbo fué hecho carne, y habitó entre nosotros» (Jn 1:1, 14). Pablo afirma que «Dios ha sido manifestado en carne» (1 Ti 3:16) y que en Cristo «habita toda la plenitud de la divinidad corporalmente» (Col 2:9). Isaías llama al niño que nacería «Dios fuerte, Padre eterno» (Is 9:6). El ángel explica que el niño sería llamado Hijo de Dios porque sería concebido por el Espíritu Santo (Lc 1:35). Hebreos insiste en que participó de carne y sangre y fue hecho semejante a sus hermanos en todo (He 2:14, 17). A Felipe Jesús le dijo: «El que me ha visto, ha visto al Padre» (Jn 14:9).", "doc": "La fe pentecostal apostólica unicitaria confiesa que Jesucristo es el único Dios verdadero manifestado en carne: plenamente Dios y plenamente hombre. Los Artículos de fe de la Iglesia Pentecostal Unida Internacional enseñan que Jesús, en cuanto a su carne, fue hijo de María, y en cuanto a su Espíritu fue Dios mismo, el Padre eterno, que habitó en la carne. El término «Hijo» se refiere a Dios manifestado en carne: comenzó en la encarnación, cuando fue «hecho de mujer» (Ga 4:4), y no designa a una segunda persona eterna. El Verbo (Jn 1:1) es Dios mismo en su pensamiento, plan y expresión, que se hizo carne. Por eso Jesús puede hablar a veces como hombre (ora, tiene hambre, dice «el Padre mayor es que yo», Jn 14:28) y otras como Dios (perdona pecados, dice «antes que Abraham fuese, yo soy», Jn 8:58). No son dos personas divinas que conversan, sino la naturaleza divina y la naturaleza humana del único Señor Jesucristo.", "alt": "La teología trinitaria (católicos, ortodoxos y la mayoría de los protestantes) enseña que el Hijo es la segunda persona eterna de la Trinidad, engendrado eternamente del Padre, que asumió una naturaleza humana. El arrianismo antiguo y los Testigos de Jehová enseñan que el Hijo es un ser creado, inferior a Dios. Otras corrientes ven a Jesús solo como un gran maestro o profeta. La iglesia antigua rechazó además el docetismo (Jesús solo parecía humano), el ebionismo (solo era un hombre) y el nestorianismo (dos personas en Cristo).", "app": "Quien conoce a Jesús como el Dios Todopoderoso hecho hombre puede adorarle sin reservas y también acercarse a Él con confianza, porque nos comprende: fue tentado en todo, pero sin pecado (He 4:15).", "secs": [["1. La pregunta más importante", "En Cesarea de Filipo Jesús preguntó qué decía la gente de Él, y luego: «Y vosotros, ¿quién decís que soy?». Pedro respondió: «Tú eres el Cristo, el Hijo del Dios viviente», y Jesús dijo que eso no se lo había revelado carne ni sangre, sino el Padre (Mt 16:13-17). Las opiniones humanas sobre Jesús pueden ser elogiosas (profeta, maestro), pero solo la revelación de Dios lleva a confesarlo como Señor y Dios (Jn 20:28; 1 Co 12:3)."], ["2. Jesús es Dios", "La Biblia le da nombres divinos: Dios fuerte y Padre eterno (Is 9:6), Emanuel, «Dios con nosotros» (Mt 1:23), «el gran Dios y Salvador nuestro Jesucristo» (Tit 2:13), «Señor mío, y Dios mío» (Jn 20:28), el Alfa y la Omega, el Todopoderoso (Ap 1:8). Tiene atributos divinos: es eterno (Mi 5:2; Jn 8:58), está presente en todo lugar (Mt 18:20; Mt 28:20), lo sabe todo (Jn 2:24-25; Jn 21:17) y tiene todo poder (Mt 28:18). Hace obras divinas: crea (Jn 1:3; Col 1:16), perdona pecados (Mr 2:5-10), da vida (Jn 5:21) y juzga (Jn 5:22). Recibe adoración, que solo corresponde a Dios (Mt 14:33; Jn 9:38; He 1:6)."], ["3. Jesús es hombre", "Nació de mujer (Ga 4:4), creció «en sabiduría, y en edad, y en gracia» (Lc 2:52), tuvo hambre (Mt 4:2), se cansó (Jn 4:6), lloró (Jn 11:35), se angustió (Mt 26:38), sangró y murió (Jn 19:34). Tenía cuerpo, alma y espíritu humanos (Mt 26:38; Lc 23:46). Fue verdadero hombre, no una apariencia: «todo espíritu que no confiesa que Jesucristo es venido en carne, no es de Dios» (1 Jn 4:3). Su humanidad era necesaria para morir en nuestro lugar (He 2:14), ser nuestro sumo sacerdote compasivo (He 4:15) y ser el único mediador «Jesucristo hombre» (1 Ti 2:5)."], ["4. Dios manifestado en carne", "Jesús no es en parte Dios y en parte hombre, ni un tercer ser intermedio: es Dios completo y hombre completo en una sola persona. En Él «habita toda la plenitud de la divinidad corporalmente» (Col 2:9): no una parte de Dios, sino toda la Deidad. «Dios estaba en Cristo reconciliando el mundo á sí» (2 Co 5:19). El Padre, que es Espíritu (Jn 4:24), habitaba en el Hijo: «el Padre que está en mí, él hace las obras» (Jn 14:10). Por eso ver a Jesús es ver al Padre (Jn 14:9; Jn 12:45) y Jesús y el Padre son uno (Jn 10:30)."], ["5. El Verbo hecho carne", "En griego Logos significa palabra, razón, expresión. Juan dice que en el principio era el Verbo, el Verbo era con Dios y el Verbo era Dios (Jn 1:1). Como la palabra de una persona expresa lo que hay en ella y sin embargo no es otra persona, el Verbo es Dios mismo expresándose, su plan eterno de redención. Ese Verbo «fué hecho carne» (Jn 1:14): el plan de Dios se hizo realidad visible en el hombre Jesús. En el Antiguo Testamento Dios creó por su palabra (Sal 33:6); en el Nuevo, la Palabra se hizo hombre."], ["6. El Hijo de Dios", "La Biblia nunca habla de un «Dios Hijo eterno», sino del «Hijo de Dios». El ángel explicó por qué se llamaría así: «El Espíritu Santo vendrá sobre ti… por lo cual también lo Santo que nacerá, será llamado Hijo de Dios» (Lc 1:35). El Hijo fue «hecho de mujer» (Ga 4:4) y engendrado en un día determinado: «Yo te he engendrado hoy» (He 1:5). Así, la filiación se refiere a la encarnación: Dios vino a ser Padre de un Hijo humano y verdadero. Cuando todo esté sujeto, el Hijo, en su papel de mediador, se sujetará «para que Dios sea todas las cosas en todos» (1 Co 15:28)."], ["7. Cómo entender los textos difíciles", "Algunos pasajes hablan desde la humanidad de Jesús y otros desde su deidad. Como hombre oraba al Padre (Mt 26:39), no sabía el día de su venida (Mr 13:32), dijo «el Padre mayor es que yo» (Jn 14:28) y clamó «Dios mío, Dios mío, ¿por qué me has desamparado?» (Mt 27:46). Como Dios dijo «yo y el Padre una cosa somos» (Jn 10:30) y «antes que Abraham fuese, yo soy» (Jn 8:58). La oración de Jesús no es una persona divina hablando con otra, sino la humanidad perfecta sometida a Dios, que es el ejemplo para nosotros. En el bautismo del Jordán (Mt 3:16-17) Dios se manifestó de varias maneras a la vez, sin que eso signifique tres personas: Dios es omnipresente."], ["8. Nacido de una virgen y sin pecado", "Isaías anunció que la virgen concebiría (Is 7:14; Mt 1:22-23). María concibió por obra del Espíritu Santo, sin varón (Lc 1:34-35; Mt 1:18-20). Así Jesús fue verdaderamente hombre, nacido de mujer, pero sin heredar la naturaleza pecaminosa de Adán. Fue tentado en todo pero sin pecado (He 4:15), «no hizo pecado» (1 P 2:22), «no conoció pecado» (2 Co 5:21). Solo un Cordero sin mancha podía ser el sacrificio por nuestros pecados (1 P 1:19)."], ["9. Los títulos de Cristo", "Cristo o Mesías: el Ungido prometido (Jn 1:41). Señor: el nombre que en el griego del Antiguo Testamento traducía a Jehová (Fil 2:11; Ro 10:9, 13). Hijo del hombre: su título favorito, tomado de Daniel 7:13-14, que une humildad y gloria. Hijo de David: heredero del trono prometido (Mt 21:9; Lc 1:32). Cordero de Dios: el sacrificio (Jn 1:29). Sumo sacerdote (He 4:14). Rey de reyes y Señor de señores (Ap 19:16). Su nombre es Jesús, «Jehová es salvación», porque Él salvará a su pueblo de sus pecados (Mt 1:21)."], ["10. Errores sobre Cristo que la Biblia rechaza", "Negar su deidad (reducirlo a un ángel, un profeta o un buen hombre) contradice Juan 1:1, Colosenses 2:9 y Tito 2:13. Negar su humanidad real contradice 1 Juan 4:2-3. Dividirlo en dos personas, o hacer de Dios tres personas, contradice que hay un solo Dios (Dt 6:4; Is 44:6) y que en Jesús habita toda la plenitud de la Deidad. Pablo advierte contra «otro Jesús» y «otro evangelio» (2 Co 11:4; Ga 1:8)."]], "vida": ["Responde personalmente la pregunta de Mateo 16:15: ¿quién es Jesús para ti?", "Adora a Jesús como tu Señor y tu Dios, como Tomás (Jn 20:28).", "Cuando ores, recuerda que Jesús te entiende: fue hombre y pasó por pruebas (He 4:15-16).", "Memoriza 1 Timoteo 3:16 y Colosenses 2:9 para explicar tu fe con la Biblia.", "Lee el Evangelio de Juan marcando cada vez que Jesús muestra que es Dios y cada vez que muestra que es hombre."], "memo": "1 Ti 3:16", "q": ["¿Qué significa «cristología»?", "Menciona tres nombres, tres atributos y tres obras que muestran que Jesús es Dios.", "¿Por qué era necesario que Jesús fuera verdaderamente hombre?", "Según Lucas 1:35 y Gálatas 4:4, ¿por qué Jesús es llamado Hijo de Dios?", "¿Qué significa que el Verbo se hizo carne (Jn 1:14)?", "¿Cómo explicas Juan 14:28 y Juan 10:30 sin contradicción?", "¿Por qué era importante que Jesús naciera de una virgen y sin pecado?"]},
 {"id": "obra-de-cristo", "title": "La obra de Cristo: profeta, sacerdote y rey", "cat": "Cristología", "obj": "Recorrer la obra de Jesucristo desde la encarnación hasta su venida: su humillación y exaltación, su muerte, resurrección y ascensión, y sus tres oficios de profeta, sacerdote y rey.", "refs": ["Fil 2:5-11", "Dt 18:15", "He 7:24-27", "Lc 1:31-33", "1 Co 15:3-4", "Hch 1:9-11", "Ro 8:34", "Ap 11:15"], "ctx": "En el Antiguo Testamento tres oficios recibían unción: los profetas (1 R 19:16), los sacerdotes (Ex 29:7) y los reyes (1 S 16:13). Jesús es el Cristo, el Ungido, y cumple los tres. Filipenses 2:5-11 es probablemente un himno de la iglesia primitiva que resume su camino de humillación y exaltación. Hebreos fue escrito a creyentes judíos tentados a volver al sistema del templo, para mostrarles que Cristo es el sacerdote y el sacrificio perfecto.", "obs": "Jesús «se anonadó á sí mismo, tomando forma de siervo», se humilló hasta la muerte de cruz, y por eso Dios lo exaltó y le dio un nombre sobre todo nombre (Fil 2:7-9). Moisés anunció un profeta como él (Dt 18:15; Hch 3:22). Cristo tiene un sacerdocio que no pasa, vive siempre para interceder y se ofreció a sí mismo una vez para siempre (He 7:24-27). Reinará sobre la casa de Jacob para siempre (Lc 1:32-33). El evangelio es que Cristo murió por nuestros pecados, fue sepultado y resucitó al tercer día (1 Co 15:3-4).", "doc": "La fe pentecostal apostólica unicitaria enseña que toda la obra de salvación la hizo Dios mismo en Cristo: «Dios estaba en Cristo reconciliando el mundo á sí» (2 Co 5:19). No envió a otro a sufrir por nosotros, sino que Él mismo se hizo hombre y dio su vida; por eso Hechos 20:28 habla de la iglesia que Dios «ganó por su sangre». Como hombre, Jesús es el único mediador entre Dios y los hombres (1 Ti 2:5), el sumo sacerdote que intercede, el profeta que revela a Dios y el Rey que viene. Esta tradición cree además que en la cruz Cristo proveyó también sanidad para el cuerpo (Is 53:4-5; Mt 8:16-17), y por eso ora por los enfermos (Stg 5:14-15).", "alt": "Las distintas tradiciones explican la cruz con diferentes acentos: como pago de una deuda al honor de Dios (Anselmo), como sustitución penal (Reforma), como victoria sobre Satanás (Christus Victor, muy presente en los Padres de la iglesia) o como ejemplo moral de amor (Abelardo y la teología liberal). La Biblia contiene varios de estos aspectos; lo que no acepta es reducir la cruz a un simple ejemplo. Muchos no pentecostales no creen que la sanidad física esté incluida en la expiación.", "app": "Cristo hizo toda la obra: el creyente no añade méritos, sino que recibe por fe obediente lo que Cristo logró, y vive para Aquel que murió y resucitó por él (2 Co 5:15).", "secs": [["1. La humillación: de la gloria a la cruz", "Filipenses 2:6-8 describe siete pasos hacia abajo: siendo en forma de Dios, no se aferró a su gloria; se anonadó (en griego kénosis, «se vació»); tomó forma de siervo; fue hecho semejante a los hombres; se halló en condición de hombre; se humilló; y fue obediente hasta la muerte, y muerte de cruz. No dejó de ser Dios, sino que cubrió su gloria con la carne y aceptó las limitaciones humanas. Nació en un establo, vivió en pobreza (2 Co 8:9) y murió como un criminal."], ["2. La exaltación: de la tumba al trono", "Luego vienen los pasos hacia arriba: resurrección, ascensión y exaltación. «Por lo cual Dios también le ensalzó á lo sumo, y dióle un nombre que es sobre todo nombre; para que en el nombre de Jesús se doble toda rodilla» (Fil 2:9-10). Este pasaje cita Isaías 45:23, donde Jehová dice que ante Él se doblará toda rodilla: lo que se dice de Jehová se cumple en Jesús."], ["3. Cristo profeta", "Moisés anunció: «Profeta de en medio de ti… te levantará Jehová tu Dios» (Dt 18:15), y Pedro lo aplicó a Jesús (Hch 3:22-23). Un profeta habla de parte de Dios; Jesús hizo más: Él es la Palabra de Dios (Jn 1:14; He 1:1-2). Reveló al Padre (Jn 1:18), enseñó con autoridad (Mt 7:29), anunció el futuro (Mt 24) y sigue hablando hoy por su Espíritu y su Palabra (Jn 16:13-14)."], ["4. Cristo sacerdote", "El sacerdote representa a los hombres ante Dios y ofrece sacrificios. Jesús es a la vez el sacerdote y el sacrificio: «se ofreció á sí mismo» (He 7:27; He 9:14). Su sacerdocio es según el orden de Melquisedec, eterno y superior al levítico (He 7:11-17). Entró una sola vez en el lugar santísimo celestial con su propia sangre y obtuvo eterna redención (He 9:12). Ahora está «viviendo siempre para interceder» por los que por Él se acercan a Dios (He 7:25; Ro 8:34; 1 Jn 2:1). Su intercesión no es una persona divina rogando a otra, sino la obra perpetua de su sacrificio y de su humanidad glorificada, que nos asegura el acceso a Dios."], ["5. Cristo rey", "Fue prometido como heredero del trono de David (2 S 7:12-16; Lc 1:32-33). Nació rey (Mt 2:2), entró a Jerusalén como rey humilde (Zac 9:9; Mt 21:5) y fue crucificado con el título «Rey de los Judíos» (Jn 19:19). Hoy reina en los corazones de los que le obedecen y en su iglesia (Col 1:13, 18); toda potestad le fue dada (Mt 28:18). Cuando venga en gloria reinará visiblemente sobre la tierra (Ap 11:15; Ap 20:4), y su reino no tendrá fin."], ["6. Su muerte", "Fue voluntaria: «nadie me la quita, mas yo la pongo de mí mismo» (Jn 10:18). Fue sustitutiva: «él herido fué por nuestras rebeliones… y por su llaga fuimos nosotros curados» (Is 53:5); «el justo por los injustos» (1 P 3:18). Fue suficiente: «Consumado es» (Jn 19:30). Al morir, el velo del templo se rasgó de arriba abajo (Mt 27:51): el camino a la presencia de Dios quedó abierto (He 10:19-20). (Ver el estudio «La expiación».)"], ["7. Su resurrección", "Jesús resucitó corporalmente al tercer día. Lo vieron María Magdalena, las mujeres, Pedro, los doce, más de quinientos hermanos a la vez, Jacobo y Pablo (1 Co 15:5-8; Jn 20:14-18). La tumba quedó vacía (Lc 24:3). La resurrección demuestra que Él es quien dijo ser (Ro 1:4), que su sacrificio fue aceptado (Ro 4:25), que la muerte fue vencida (1 Co 15:54-57) y garantiza nuestra resurrección (1 Co 15:20)."], ["8. Su ascensión y su venida", "Cuarenta días después ascendió al cielo ante sus discípulos (Hch 1:3, 9). Se sentó a la diestra de la Majestad (He 1:3): la «diestra» es una figura de poder y autoridad, no un lugar junto a otro Dios. Desde allí derramó el Espíritu en Pentecostés (Hch 2:33), dio dones a la iglesia (Ef 4:8-11) e intercede. Y como se fue, así volverá (Hch 1:11)."]], "vida": ["Medita en Filipenses 2:5: ¿en qué área necesitas tener la humildad de Cristo?", "Escucha a Cristo profeta: lee hoy lo que Él dice en los Evangelios y obedécelo.", "Acércate con confianza a Cristo sacerdote cuando caigas o tengas necesidad (He 4:16).", "Ríndete a Cristo rey: ¿qué área de tu vida aún no le has entregado?", "Si estás enfermo, pide oración con fe: Él llevó nuestras enfermedades (Mt 8:17; Stg 5:14-15)."], "memo": "Fil 2:9-11", "q": ["¿Cuáles son los pasos de la humillación de Cristo en Filipenses 2:6-8?", "¿Qué significa que Jesús es profeta, sacerdote y rey?", "¿Por qué el sacerdocio de Cristo es superior al de Aarón, según Hebreos 7?", "¿Qué demuestra la resurrección de Jesús?", "¿Qué significa estar sentado «a la diestra» de Dios?", "¿Por qué es importante que fuera Dios mismo quien se dio en Cristo (2 Co 5:19; Hch 20:28)?"]},
 {"id": "cristo-at", "title": "Cristo en el Antiguo Testamento: profecías y figuras", "cat": "Cristología", "obj": "Descubrir cómo el Antiguo Testamento anuncia a Jesucristo por medio de profecías directas, figuras (tipos) y manifestaciones de Dios, y aprender a leerlo como Jesús enseñó: buscando lo que de Él dicen las Escrituras.", "refs": ["Lc 24:25-27", "Lc 24:44", "Gn 3:15", "Is 7:14", "Mi 5:2", "Is 53:3-6", "Sal 22:16-18", "Jn 5:39"], "ctx": "Después de resucitar, Jesús caminó con dos discípulos hacia Emaús y, «comenzando desde Moisés, y de todos los profetas, declarábales en todas las Escrituras lo que de él decían» (Lc 24:27). Luego explicó a los once que todo lo escrito de Él en la ley, los profetas y los salmos debía cumplirse (Lc 24:44). Los apóstoles predicaron a Cristo desde el Antiguo Testamento (Hch 8:35; Hch 17:2-3; Hch 28:23).", "obs": "Jesús afirmó que las Escrituras «son las que dan testimonio de mí» (Jn 5:39) y que Moisés «de mí escribió» (Jn 5:46). Génesis 3:15 promete que la simiente de la mujer herirá la cabeza de la serpiente. Isaías anuncia que una virgen concebirá (Is 7:14) y Miqueas nombra Belén como lugar de nacimiento (Mi 5:2). Isaías 53 describe al siervo herido por nuestras rebeliones, y el Salmo 22 habla de manos y pies horadados y de ropas repartidas a suerte (Sal 22:16-18), siglos antes de que existiera la crucifixión romana.", "doc": "La fe pentecostal apostólica lee el Antiguo Testamento como Palabra de Dios que prepara y anuncia la venida de Cristo. Las profecías cumplidas confirman que Jesús es el Mesías y que la Biblia es inspirada. Las figuras del Antiguo Testamento enseñan verdades del evangelio, pero deben interpretarse con cuidado: la doctrina se funda en lo que el Nuevo Testamento afirma claramente. Desde la unicidad, el Antiguo Testamento también prepara para comprender que el Mesías sería Dios mismo viniendo a salvar: «He aquí que vuestro Dios… vendrá, y os salvará» (Is 35:4); «Barred camino á Jehová» (Is 40:3), dicho de la venida de Jesús (Mt 3:3). Muchos intérpretes ven en las apariciones del «ángel de Jehová» manifestaciones de Dios mismo antes de la encarnación (Gn 16:13; Jue 13:21-22).", "alt": "La interpretación judía tradicional entiende Isaías 53 como una descripción de Israel que sufre, y no del Mesías. Algunos estudiosos críticos piensan que muchas profecías se refieren solo a hechos de su propio tiempo. Muchos intérpretes trinitarios ven en el ángel de Jehová a la segunda persona de la Trinidad antes de encarnarse. Hay también quienes abusan de la tipología y encuentran a Cristo en cada detalle, aunque el texto no lo indique.", "app": "Leer el Antiguo Testamento buscando a Cristo lo convierte en un libro vivo: cada promesa cumplida fortalece la fe en las que aún faltan por cumplirse.", "secs": [["1. La primera promesa", "Inmediatamente después de la caída, Dios anunció que la simiente de la mujer heriría la cabeza de la serpiente, aunque ella le heriría el calcañar (Gn 3:15). Es el «protoevangelio», el primer anuncio del evangelio: un descendiente de la mujer vencería a Satanás, sufriendo Él mismo una herida. Se cumplió en la cruz, donde Cristo fue herido y destruyó las obras del diablo (He 2:14; 1 Jn 3:8)."], ["2. Su linaje y su nacimiento", "Sería de la descendencia de Abraham (Gn 22:18; Ga 3:16), de la tribu de Judá (Gn 49:10), de la casa de David (2 S 7:12-13; Is 11:1), nacido de una virgen (Is 7:14; Mt 1:23), en Belén (Mi 5:2; Mt 2:5-6), y precedido por un mensajero que prepararía el camino (Is 40:3; Mal 3:1; Mt 3:3). Miqueas añade que sus salidas son «desde el principio, desde los días del siglo»: el que nace en Belén es eterno."], ["3. Su ministerio", "Sería ungido para predicar buenas nuevas a los pobres, sanar a los quebrantados y pregonar libertad (Is 61:1-2), y Jesús leyó ese pasaje en Nazaret diciendo: «Hoy se ha cumplido esta Escritura» (Lc 4:21). Abriría los ojos de los ciegos y haría saltar al cojo (Is 35:5-6). Entraría a Jerusalén humilde, sobre un asno (Zac 9:9; Mt 21:4-5). Hablaría en parábolas (Sal 78:2; Mt 13:35)."], ["4. Su pasión y muerte", "Sería traicionado por un amigo (Sal 41:9; Jn 13:18) por treinta piezas de plata (Zac 11:12-13; Mt 27:9-10). Despreciado y desechado, herido por nuestras rebeliones, llevado como cordero al matadero, contado con los inicuos y sepultado con el rico (Is 53:3-9; Mt 27:57-60). Le horadarían manos y pies y repartirían sus vestidos (Sal 22:16-18; Jn 19:23-24). Le darían vinagre (Sal 69:21; Jn 19:29). Ningún hueso le sería quebrado (Ex 12:46; Sal 34:20; Jn 19:36). Mirarían «á mí, á quien traspasaron» (Zac 12:10; Jn 19:37)."], ["5. Su resurrección y exaltación", "«No dejarás mi alma en el sepulcro; ni permitirás que tu santo vea corrupción» (Sal 16:10), cita que Pedro aplicó a la resurrección de Jesús (Hch 2:27-31). Después de su sufrimiento el siervo «verá linaje, vivirá por largos días» (Is 53:10). Se sentaría a la diestra (Sal 110:1; Hch 2:34-36) y recibiría un reino eterno (Dn 7:13-14)."], ["6. Figuras o tipos de Cristo", "Un tipo es una persona, objeto o hecho del Antiguo Testamento que el Nuevo Testamento presenta como figura de Cristo. Adán, «figura del que había de venir» (Ro 5:14). Melquisedec, rey y sacerdote (He 7:1-3). Isaac ofrecido en el monte por su padre (Gn 22; He 11:17-19). El cordero de la pascua: «nuestra pascua, que es Cristo» (1 Co 5:7). El maná, pan del cielo (Jn 6:32-35). La roca que dio agua: «la piedra era Cristo» (1 Co 10:4). La serpiente de bronce levantada (Nm 21:8-9; Jn 3:14-15). Jonás tres días en el pez (Mt 12:40). El tabernáculo y sus sacrificios (He 9–10). (Ver el estudio «El tabernáculo explicado».)"], ["7. Dios mismo vendría", "El Antiguo Testamento no solo anuncia un hombre ungido, sino que Dios mismo vendría a salvar. «Dios fuerte, Padre eterno» (Is 9:6). «¡Veis aquí el Dios vuestro!… el Señor Jehová vendrá con fortaleza» (Is 40:9-10). «Yo, yo Jehová, y fuera de mí no hay quien salve» (Is 43:11). Zacarías anuncia que los pies de Jehová se posarán sobre el monte de los Olivos (Zac 14:4-5), el mismo lugar desde donde Jesús ascendió y adonde volverá (Hch 1:11-12). Así la profecía une al Mesías hombre y al Dios salvador en una sola persona: Jesús, cuyo nombre significa «Jehová es salvación»."], ["8. Cómo leer el Antiguo Testamento con Cristo en el centro", "Primero, entender el pasaje en su contexto original. Segundo, ver cómo el Nuevo Testamento lo usa o lo explica. Tercero, buscar la línea de la promesa que lleva a Cristo, sin inventar figuras que el texto no sostiene. Cuarto, aplicar: el mismo Dios que cumplió las profecías de la primera venida cumplirá las de la segunda."]], "vida": ["Lee Isaías 53 despacio y, donde dice «nuestros» o «nosotros», pon tu nombre.", "Escoge cinco profecías de este estudio y busca su cumplimiento en los Evangelios.", "Cuando leas el Antiguo Testamento, pregúntate: ¿cómo prepara esto para Cristo?", "Usa estas profecías para hablar de Jesús a alguien que duda de la Biblia.", "Agradece a Dios porque cumple sus promesas, también las que tienes pendientes."], "memo": "Lc 24:27", "q": ["¿Qué hizo Jesús con los discípulos de Emaús (Lc 24:27)?", "¿Por qué se llama a Génesis 3:15 el «protoevangelio»?", "Menciona cinco profecías sobre el nacimiento y la muerte de Jesús y su cumplimiento.", "¿Qué es un tipo o figura? Da tres ejemplos que el Nuevo Testamento confirme.", "¿Qué textos del Antiguo Testamento anuncian que Dios mismo vendría a salvar?", "¿Qué cuidado hay que tener al interpretar las figuras?"]},
 {"id": "soteriologia", "title": "Soteriología: la doctrina de la salvación", "cat": "Soteriología", "obj": "Comprender qué es la salvación, por qué la necesitamos, quién la provee, cómo se recibe según el mensaje apostólico y qué abarca: pasado, presente y futuro.", "refs": ["Ef 2:8-10", "Tit 2:11", "Hch 4:12", "Jn 3:3-5", "Hch 2:36-39", "Mr 16:15-16", "He 5:9", "1 P 1:3-5"], "ctx": "«Soteriología» viene del griego sotería, «salvación», y logos, «estudio». El nombre de Jesús significa «Jehová es salvación» (Mt 1:21). En el día de Pentecostés, cuando la multitud preguntó «¿qué haremos?», Pedro, a quien Jesús había dado las llaves del reino (Mt 16:19), respondió con el mensaje que abrió la puerta de la salvación a la iglesia (Hch 2:37-38). Efesios 2 resume la salvación como obra de la gracia de Dios en quien estaba muerto en pecados.", "obs": "La salvación es «por gracia… por la fe; y esto no de vosotros: pues es don de Dios: no por obras» (Ef 2:8-9), pero somos creados «para buenas obras» (Ef 2:10). «La gracia de Dios que trae salvación á todos los hombres, se manifestó» (Tit 2:11). No hay salvación en ningún otro nombre (Hch 4:12). Jesús dijo que el que no naciere de agua y del Espíritu no puede entrar en el reino de Dios (Jn 3:5). Pedro mandó arrepentirse, bautizarse en el nombre de Jesucristo para perdón de los pecados y recibir el don del Espíritu Santo (Hch 2:38). Cristo vino a ser «causa de eterna salud á todos los que le obedecen» (He 5:9).", "doc": "La doctrina fundamental de la Iglesia Pentecostal Unida Internacional es la norma bíblica de la salvación plena: arrepentimiento, bautismo en agua por inmersión en el nombre del Señor Jesucristo para la remisión de los pecados, y el bautismo del Espíritu Santo con la señal inicial de hablar en otras lenguas según el Espíritu da que hablen. La fe pentecostal apostólica unicitaria enseña que la salvación es enteramente por la gracia de Dios, basada solo en la muerte y resurrección de Jesucristo, y que se recibe por la fe. Pero la fe bíblica no es un simple asentimiento mental: es una fe que obedece al evangelio (Ro 1:5; 2 Ts 1:8). Arrepentimiento, bautismo y recepción del Espíritu no son obras para ganar méritos, sino la manera en que Dios mismo estableció que el creyente responda y se apropie de la obra de Cristo: es el nuevo nacimiento de agua y Espíritu (Jn 3:5). Después de nacer de nuevo, el creyente continúa en la gracia, crece en santidad y persevera hasta el fin.", "alt": "Muchos evangélicos enseñan que la salvación se recibe en el momento de creer y confesar a Cristo (por ejemplo, con la «oración del pecador»), que el bautismo es un testimonio público posterior y que la recepción del Espíritu ocurre automáticamente al creer. La Iglesia católica y la ortodoxa enseñan que la gracia se recibe por los sacramentos, comenzando con el bautismo, que suelen administrar a infantes. El calvinismo enseña que Dios elige incondicionalmente a quienes serán salvos y que su gracia es irresistible; el arminianismo, que Dios ofrece salvación a todos y la persona puede aceptarla o rechazarla.", "app": "La salvación no es un premio para los buenos, sino un regalo para los pecadores que creen y obedecen. Quien la ha recibido vive agradecido y la comparte; quien todavía no ha nacido de nuevo tiene hoy la invitación abierta: «para vosotros es la promesa» (Hch 2:39).", "secs": [["1. Las palabras de la salvación", "En hebreo yeshúa (de donde viene el nombre Jesús) significa liberación, rescate, victoria (Ex 14:13). En griego sózo significa salvar, sanar, librar y preservar, y sotería, salvación. La misma palabra se usa para la sanidad física (Mr 5:34) y para la salvación eterna (Hch 16:31). Salvar es rescatar de un peligro real: el pecado, su culpa, su poder y su castigo."], ["2. Por qué necesitamos ser salvos", "Todos pecaron (Ro 3:23); estábamos muertos en delitos y pecados (Ef 2:1), sin esperanza y sin Dios (Ef 2:12), bajo la ira de Dios (Jn 3:36) y sin capacidad de salvarnos a nosotros mismos (Ro 3:20; Is 64:6). Una persona que se ahoga no necesita consejos de natación, sino un salvador. (Ver el estudio «Hamartiología: la doctrina del pecado».)"], ["3. Dios toma la iniciativa", "La salvación nace del amor de Dios: «de tal manera amó Dios al mundo» (Jn 3:16). Dios no quiere que nadie se pierda (1 Ti 2:4; 2 P 3:9). Él mismo vino a salvar: Jesús es Dios manifestado en carne que dio su vida (Hch 20:28; 2 Co 5:19). La gracia es el favor inmerecido de Dios y también su poder que transforma (Tit 2:11-12). Nadie puede venir a Cristo si Dios no lo atrae (Jn 6:44), y Dios atrae a todos por la cruz (Jn 12:32)."], ["4. La base de la salvación: la cruz y la resurrección", "Cristo murió por nuestros pecados y resucitó (1 Co 15:3-4). Su sangre es el precio del rescate (1 P 1:18-19), y sin derramamiento de sangre no hay perdón (He 9:22). Fue entregado por nuestros delitos y resucitado para nuestra justificación (Ro 4:25). Ninguna obra humana, religión o sacramento puede añadir nada a esa obra. (Ver el estudio «La expiación».)"], ["5. La fe que salva", "La fe es confiar plenamente en Jesucristo y en su Palabra (Ro 10:17). La fe salvadora incluye conocer el evangelio, aceptarlo como verdad y entregarse a Cristo. Es una fe obediente: Pablo habla de «la obediencia de la fe» (Ro 1:5; Ro 16:26), y la Biblia advierte del castigo para los que «no obedecen al evangelio» (2 Ts 1:8). Abraham fue justificado por la fe, y su fe se mostró al obedecer (He 11:8; Stg 2:21-23). La fe sin obras es muerta (Stg 2:17)."], ["6. La respuesta apostólica: Hechos 2:38", "Cuando los oyentes de Pentecostés creyeron y preguntaron qué hacer, Pedro respondió: arrepentíos, bautícese cada uno en el nombre de Jesucristo para perdón de los pecados, y recibiréis el don del Espíritu Santo (Hch 2:38). Así ocurrió en todo el libro de Hechos: los samaritanos (Hch 8:12-17), Pablo (Hch 9:17-18; Hch 22:16), Cornelio (Hch 10:44-48) y los de Éfeso (Hch 19:1-6). Es el nuevo nacimiento: el arrepentimiento aparta del pecado, el bautismo en agua sepulta al viejo hombre y aplica el perdón por el nombre de Jesús (Ro 6:3-4; Col 2:12), y el Espíritu da vida nueva (Ro 8:2, 9). (Ver los estudios del arrepentimiento, el bautismo en agua y el bautismo del Espíritu Santo.)"], ["7. Lo que Dios hace al salvar", "Perdona y borra los pecados (Hch 3:19; Col 2:13). Justifica: declara justo al pecador por la fe en Cristo (Ro 5:1). Regenera: da vida nueva (Tit 3:5; 2 Co 5:17). Adopta como hijo (Ro 8:15; Ga 4:5). Reconcilia con Él (2 Co 5:18). Santifica: aparta para Dios (1 Co 6:11). Sella con su Espíritu (Ef 1:13). Y un día glorificará (Ro 8:30). (Ver el estudio «Las bendiciones de la salvación».)"], ["8. Los tres tiempos de la salvación", "Pasado: fuimos salvos de la culpa y la condenación del pecado (Ef 2:8; Tit 3:5). Presente: estamos siendo salvos de su poder; Pablo dice que a los que «se salvan» la cruz es poder de Dios (1 Co 1:18) y manda ocuparse de la salvación con temor y temblor (Fil 2:12). Futuro: seremos salvos de su presencia cuando Cristo venga y transforme nuestros cuerpos (Ro 13:11; 1 P 1:5; He 9:28)."], ["9. Perseverar en la salvación", "La salvación es segura en Cristo: nadie arrebata las ovejas de su mano (Jn 10:27-29), y Dios es poderoso para guardarnos (Jud 24). Pero las promesas son para los que permanecen: «el que perseverare hasta el fin, éste será salvo» (Mt 24:13); somos participantes de Cristo «con tal que conservemos firme hasta el fin el principio de nuestra confianza» (He 3:14; Col 1:22-23). La enseñanza pentecostal apostólica cree que un creyente puede apartarse voluntariamente y perder la salvación si no se arrepiente (He 6:4-6; 2 P 2:20-22)."]], "vida": ["Escribe tu testimonio: cómo era tu vida antes de Cristo, cómo naciste de nuevo y qué ha cambiado.", "Si aún no has obedecido Hechos 2:38, habla con tu pastor esta semana.", "Da gracias cada día por la salvación: es un regalo inmerecido (Ef 2:8).", "Ocúpate de tu salvación: oración, Palabra, congregarte y santidad (Fil 2:12).", "Comparte Hechos 2:38 y Juan 3:5 con alguien que pregunta «¿qué debo hacer?»."], "memo": "Hch 2:38", "q": ["¿Qué significan sózo y sotería, y qué nos enseñan sobre la salvación?", "¿Por qué el ser humano no puede salvarse a sí mismo?", "¿Cómo se armonizan Efesios 2:8-9 y Hebreos 5:9?", "¿Qué respondió Pedro a la pregunta «¿qué haremos?» y cómo se repite en Hechos?", "¿Qué hace Dios en la persona que es salva? Menciona cinco cosas.", "Explica los tres tiempos de la salvación con un versículo para cada uno.", "¿Qué enseñan Juan 10:27-29 y Hebreos 3:14 sobre la seguridad y la perseverancia?"]},
 {"id": "expiacion", "title": "La expiación: lo que Cristo logró en la cruz", "cat": "Soteriología", "obj": "Entender el significado de la muerte de Cristo con las palabras que usa la Biblia: sacrificio, sustitución, propiciación, redención, reconciliación y victoria, y conocer su alcance, incluida la provisión de sanidad.", "refs": ["Lv 17:11", "Is 53:4-6", "Ro 3:24-26", "2 Co 5:18-21", "Ga 3:13", "1 P 2:24", "Col 2:13-15", "1 Jn 2:2"], "ctx": "La palabra hebrea kipúr (de donde viene Yom Kipur, el día de la Expiación, Lv 16) significa cubrir, hacer expiación. Cada año el sumo sacerdote entraba al lugar santísimo con sangre para expiar los pecados del pueblo. Hebreos explica que esos sacrificios eran «sombra» y no podían quitar los pecados (He 10:1-4), pero apuntaban a Cristo, que con una sola ofrenda hizo perfectos para siempre a los santificados (He 10:14).", "obs": "«La vida de la carne en la sangre está… la misma sangre expiará la persona» (Lv 17:11). Isaías dice que el siervo llevó nuestras enfermedades y sufrió nuestros dolores, fue herido por nuestras rebeliones y «Jehová cargó en él el pecado de todos nosotros» (Is 53:4-6). Pablo explica que Dios lo puso «en propiciación por la fe en su sangre» (Ro 3:25), que Cristo nos redimió de la maldición de la ley hecho por nosotros maldición (Ga 3:13) y que en la cruz despojó a los principados y potestades (Col 2:15). Juan dice que Él es la propiciación «por los de todo el mundo» (1 Jn 2:2).", "doc": "La fe pentecostal apostólica unicitaria enseña que en la cruz Dios mismo, manifestado en carne, proveyó una expiación completa y suficiente por los pecados de toda la humanidad. Jesucristo murió como sustituto, llevó el castigo que merecíamos, satisfizo la justicia de Dios, pagó el rescate, reconcilió al mundo con Dios y venció a Satanás. La expiación es ilimitada en su alcance (Cristo murió por todos), pero se aplica a quienes creen y obedecen al evangelio. Los Artículos de fe de la Iglesia Pentecostal Unida Internacional incluyen la sanidad divina: la provisión de sanidad para el cuerpo está en la obra de Cristo (Is 53:4-5; Mt 8:16-17; 1 P 2:24), y la iglesia ora por los enfermos con fe, aunque Dios es soberano en cómo y cuándo sana.", "alt": "El calvinismo enseña la expiación limitada: Cristo murió eficazmente solo por los elegidos. La teoría de la influencia moral reduce la cruz a una demostración de amor que mueve al arrepentimiento. Muchas iglesias no pentecostales no creen que la sanidad física esté incluida en la expiación, y algunos movimientos de prosperidad exageran esta doctrina enseñando que el creyente con fe nunca debe enfermar.", "app": "La cruz muestra a la vez la gravedad del pecado y la grandeza del amor de Dios (Ro 5:8). Quien la entiende ya no vive para sí, sino para Aquel que murió y resucitó por él (2 Co 5:14-15).", "secs": [["1. Sacrificio: la sangre", "Desde Abel (Gn 4:4) y la pascua (Ex 12:13) hasta el día de la Expiación (Lv 16), Dios enseñó que el pecado se paga con muerte y que se acepta un sustituto inocente. «Sin derramamiento de sangre no se hace remisión» (He 9:22). Juan el Bautista presentó a Jesús como «el Cordero de Dios, que quita el pecado del mundo» (Jn 1:29). Los sacrificios de animales se repetían; el de Cristo fue único, una vez para siempre (He 9:12, 26; He 10:10-12)."], ["2. Sustitución: en nuestro lugar", "Cristo murió en lugar nuestro. «Él herido fué por nuestras rebeliones, molido por nuestros pecados» (Is 53:5); «Cristo padeció una vez por los pecados, el justo por los injustos» (1 P 3:18); «al que no conoció pecado, hizo pecado por nosotros, para que nosotros fuésemos hechos justicia de Dios en él» (2 Co 5:21). Barrabás, culpable, quedó libre mientras Jesús, inocente, fue crucificado (Mt 27:26): es una imagen de lo que ocurrió con cada uno de nosotros."], ["3. Propiciación: la justicia de Dios satisfecha", "Propiciación (en griego hilastérion) es el sacrificio que satisface la justicia de Dios y quita su ira contra el pecado. La misma palabra designa el propiciatorio, la tapa del arca donde se rociaba la sangre (He 9:5). Dios no podía simplemente pasar por alto el pecado sin dejar de ser justo; en la cruz se mostró «justo, y el que justifica al que es de la fe de Jesús» (Ro 3:25-26). No es que un Dios airado castigara a otro ser inocente: es Dios mismo quien, en Cristo, cargó con el juicio para salvarnos (2 Co 5:19; 1 Jn 4:10)."], ["4. Redención: el precio pagado", "Redimir es comprar la libertad de un esclavo pagando un precio. El Nuevo Testamento usa tres palabras: agorázo, comprar en el mercado (1 Co 6:20); exagorázo, comprar y sacar del mercado para que no vuelva a ser vendido (Ga 3:13; Ga 4:5); y lutróo, liberar mediante un rescate (Tit 2:14; 1 P 1:18-19). Jesús vino «para dar su vida en rescate por muchos» (Mr 10:45). Fuimos comprados por precio: ya no nos pertenecemos (1 Co 6:19-20)."], ["5. Reconciliación: la paz con Dios", "El pecado nos hizo enemigos de Dios (Ro 5:10; Col 1:21). En la cruz Dios hizo la paz: «Dios estaba en Cristo reconciliando el mundo á sí, no imputándole sus pecados» (2 Co 5:19). La iniciativa fue de Dios, no del hombre. La cruz también derribó el muro entre judíos y gentiles e hizo de ambos un solo pueblo (Ef 2:14-16). Ahora la iglesia tiene «la palabra de la reconciliación»: rogamos en nombre de Cristo, «reconciliaos con Dios» (2 Co 5:20)."], ["6. Victoria: Satanás derrotado", "En la cruz Cristo anuló el acta de los decretos que nos era contraria, la clavó en la cruz y despojó a los principados y potestades, triunfando sobre ellos (Col 2:14-15). Por medio de la muerte destruyó al que tenía el imperio de la muerte, el diablo, y libró a los que estaban en servidumbre por el temor de la muerte (He 2:14-15). Cumplió Génesis 3:15. Por eso el creyente puede resistir al diablo y echar fuera demonios en el nombre de Jesús (Stg 4:7; Mr 16:17; Lc 10:17-19)."], ["7. Sanidad en la expiación", "Isaías 53:4 dice que llevó «nuestras enfermedades» y sufrió «nuestros dolores», y Mateo aplica este texto a las sanidades físicas que Jesús hacía (Mt 8:16-17). Pedro lo aplica a la sanidad del pecado: «por la herida del cual habéis sido sanados» (1 P 2:24). La iglesia pentecostal cree que Cristo proveyó sanidad para el alma y para el cuerpo, ora por los enfermos y unge con aceite en el nombre del Señor (Stg 5:14-15; Mr 16:18). Al mismo tiempo reconoce que la redención completa del cuerpo llegará en la resurrección (Ro 8:23), que hay creyentes fieles que enfermaron (2 Ti 4:20) y que usar médicos y medicinas no es falta de fe (Col 4:14; 1 Ti 5:23)."], ["8. El alcance de la expiación", "Cristo murió por todos: es la propiciación «por los de todo el mundo» (1 Jn 2:2); se dio en rescate «por todos» (1 Ti 2:6); gustó la muerte «por todos» (He 2:9). La provisión es universal, pero no todos son salvos: se recibe por la fe obediente al evangelio (Jn 3:16-18; Hch 2:38). Por eso el mensaje es para todo el mundo (Mr 16:15) y nadie queda excluido de la invitación (Ap 22:17)."], ["9. La cruz y la vida del creyente", "La cruz no es solo algo que Cristo hizo por nosotros, sino un camino que seguimos: «Con Cristo estoy juntamente crucificado, y vivo, no ya yo, mas vive Cristo en mí» (Ga 2:20). Tomar la cruz es negarse a sí mismo y seguir a Jesús (Lc 9:23). En la santa cena el creyente anuncia la muerte del Señor hasta que venga (1 Co 11:26)."]], "vida": ["Lee despacio Isaías 53 y Juan 19, y da gracias por cada cosa que Cristo sufrió por ti.", "Si cargas culpa por pecados confesados, recuerda que el precio ya fue pagado (Ro 8:1; 1 Jn 1:9).", "Si estás enfermo, pide oración con fe según Santiago 5:14-15.", "Reconcíliate con alguien con quien tengas un conflicto: la cruz nos reconcilió con Dios y entre nosotros (Ef 2:14-16).", "Habla a alguien de la cruz esta semana: Cristo murió también por esa persona (1 Jn 2:2)."], "memo": "Is 53:5", "q": ["¿Qué enseña Levítico 17:11 sobre la sangre?", "Explica con tus palabras sustitución, propiciación, redención y reconciliación.", "¿Qué tres palabras griegas se usan para la redención y qué añade cada una?", "¿Cómo muestra Colosenses 2:14-15 la victoria de la cruz?", "¿Qué enseñan Isaías 53:4, Mateo 8:16-17 y 1 Pedro 2:24 sobre la sanidad?", "¿Por quiénes murió Cristo según 1 Juan 2:2 y 1 Timoteo 2:6?", "¿Por qué es importante que fuera Dios mismo quien se dio en Cristo (2 Co 5:19)?"]},
 {"id": "bendiciones-salvacion", "title": "Las bendiciones de la salvación: justificación, regeneración, adopción y santificación", "cat": "Soteriología", "obj": "Conocer en detalle lo que Dios hace en la persona que es salva: la justifica, la regenera, la adopta, la santifica y un día la glorificará, y entender cómo se relacionan la fe y las obras.", "refs": ["Ro 5:1-2", "Tit 3:4-7", "2 Co 5:17", "Ro 8:14-17", "1 Co 6:11", "He 12:14", "Ro 8:29-30", "Stg 2:17-24"], "ctx": "Romanos explica la justificación por la fe (Ro 3–5), la vida nueva en Cristo (Ro 6–8) y la esperanza de la gloria. Tito resume en pocas líneas toda la salvación: bondad de Dios, regeneración, renovación del Espíritu, justificación y esperanza de vida eterna (Tit 3:4-7). Santiago escribe a creyentes que decían tener fe pero no la mostraban en obras.", "obs": "Justificados por la fe, tenemos paz con Dios (Ro 5:1). Dios nos salvó «por el lavacro de la regeneración, y de la renovación del Espíritu Santo» (Tit 3:5). Si alguno está en Cristo, «nueva criatura es» (2 Co 5:17). Los que son guiados por el Espíritu son hijos de Dios, y si hijos, también herederos (Ro 8:14, 17). Los corintios fueron lavados, santificados y justificados «en el nombre del Señor Jesús, y por el Espíritu de nuestro Dios» (1 Co 6:11). Sin santidad nadie verá al Señor (He 12:14). A los que justificó, a éstos también glorificó (Ro 8:30).", "doc": "La fe pentecostal apostólica unicitaria enseña que todas estas bendiciones se reciben en Cristo cuando la persona nace de nuevo, de agua y del Espíritu (Jn 3:5; Hch 2:38), y se desarrollan durante la vida cristiana. Note que 1 Corintios 6:11 une lavamiento, santificación y justificación con el nombre del Señor Jesús y el Espíritu: el bautismo en su nombre y la recepción del Espíritu. La justificación es un acto de Dios por gracia mediante la fe; la regeneración es la vida nueva dada por el Espíritu; la adopción es la nueva posición de hijo; y la santificación comienza en el nuevo nacimiento y continúa como un crecimiento en santidad interior y exterior, en el que el creyente coopera con el Espíritu. Las obras no producen la salvación, pero la fe verdadera siempre produce obras (Ef 2:10; Stg 2:17).", "alt": "La Reforma protestante enseñó la justificación «solo por la fe» como declaración forense, separada de la santificación, y muchos evangélicos ubican la regeneración antes de cualquier acto de obediencia. La Iglesia católica entiende la justificación como un proceso de transformación interior que incluye la cooperación con la gracia y los sacramentos. El movimiento de santidad del siglo XIX enseñó la «entera santificación» como una segunda obra instantánea de la gracia; los pentecostales de la Obra Consumada, de donde surgió el movimiento apostólico, enseñaron que la santificación comienza en la conversión y continúa de forma progresiva.", "app": "Saber lo que Dios hizo en nosotros da seguridad, gozo e identidad: no somos lo que éramos, somos hijos de Dios llamados a vivir como tales.", "secs": [["1. Justificación: declarados justos", "Justificar es un término de tribunal: declarar justo. Dios justifica «al impío» que cree (Ro 4:5): no porque lo merezca, sino porque Cristo pagó por él. Es «gratuitamente por su gracia» (Ro 3:24), «por la fe» (Ro 5:1), «en su sangre» (Ro 5:9) y por su resurrección (Ro 4:25). Su resultado es paz con Dios, acceso a su gracia y ninguna condenación (Ro 5:1-2; Ro 8:1, 33-34). Abraham creyó a Dios y le fue contado por justicia (Ro 4:3; Gn 15:6)."], ["2. Fe y obras: Pablo y Santiago", "Pablo dice que el hombre es justificado por la fe sin las obras de la ley (Ro 3:28); Santiago, que el hombre es justificado por las obras, y no solamente por la fe (Stg 2:24). No se contradicen: Pablo rechaza las obras de la ley como medio para ganar la salvación; Santiago rechaza una fe muerta que no obedece. Pablo cita Génesis 15, cuando Abraham creyó; Santiago cita Génesis 22, cuando esa fe se mostró al ofrecer a Isaac. La fe salvadora es la que obra por el amor (Ga 5:6) y obedece (He 11:8)."], ["3. Regeneración: nacidos de nuevo", "Regenerar es volver a engendrar, dar vida nueva. Jesús dijo a Nicodemo: «el que no naciere otra vez, no puede ver el reino de Dios» y explicó: «el que no naciere de agua y del Espíritu» (Jn 3:3, 5). Tito 3:5 habla del «lavacro de la regeneración» y la «renovación del Espíritu Santo». El nuevo nacimiento cumple la promesa de Ezequiel 36:25-27: agua limpia, corazón nuevo y el Espíritu de Dios dentro. Su fruto es una nueva criatura: «las cosas viejas pasaron; he aquí todas son hechas nuevas» (2 Co 5:17)."], ["4. Adopción: hijos y herederos", "En el mundo romano, un hijo adoptado recibía todos los derechos de un hijo natural, y su pasado y sus deudas quedaban cancelados. Dios nos adoptó como hijos (Ga 4:4-5; Ef 1:5). El Espíritu clama en nosotros «Abba, Padre» y da testimonio de que somos hijos de Dios (Ro 8:15-16; Ga 4:6). Como hijos somos herederos de Dios y coherederos con Cristo (Ro 8:17), y también recibimos su disciplina amorosa (He 12:6-8). La adopción plena se manifestará en la resurrección (Ro 8:23)."], ["5. Santificación: apartados para Dios", "Santificar es apartar para Dios y hacer santo. Tiene tres aspectos. Inicial o posicional: en el nuevo nacimiento el creyente es lavado y santificado (1 Co 6:11; He 10:10). Progresiva: crece en santidad cada día por el Espíritu y la Palabra (Jn 17:17; 2 Co 3:18; 2 Co 7:1; 1 Ts 4:3-4). Final: será completa cuando Cristo venga (1 Ts 5:23; 1 Jn 3:2). La santidad es interior (pensamientos, motivos, actitudes) y exterior (conducta, palabras, vestido, entretenimiento), y nace del amor a Dios, no del legalismo (1 P 1:15-16). (Ver el estudio «Santidad y consagración».)"], ["6. Glorificación: la salvación completa", "Es la última etapa: la transformación del cuerpo y la liberación total de la presencia del pecado. «A los que predestinó… llamó… justificó… también glorificó» (Ro 8:30). Esperamos al Salvador, que transformará el cuerpo de nuestra bajeza para que sea semejante al cuerpo de su gloria (Fil 3:20-21). Las aflicciones del tiempo presente no son comparables con la gloria venidera (Ro 8:18)."], ["7. Predestinación y elección", "Dios predestinó que los que están en Cristo sean hechos conformes a la imagen de su Hijo (Ro 8:29) y nos escogió en Él (Ef 1:4). La enseñanza pentecostal apostólica entiende la elección como el plan de Dios de salvar a todos los que creen en Cristo, conocido de antemano por Él (1 P 1:2), y no como una decisión arbitraria de salvar a unos y condenar a otros. Dios quiere que todos sean salvos (1 Ti 2:4), y cada persona es responsable de responder: «el que quiere, tome del agua de la vida de balde» (Ap 22:17)."], ["8. La seguridad del creyente", "El creyente puede saber que tiene vida eterna (1 Jn 5:13) por el testimonio de la Palabra, del Espíritu (Ro 8:16) y de una vida transformada (1 Jn 2:3-5; 1 Jn 3:14). Esta seguridad no es presunción: descansa en la fidelidad de Dios (Fil 1:6) y se acompaña de permanecer en Cristo (Jn 15:4-6). El que permanece en Él tiene confianza para el día de su venida (1 Jn 2:28)."]], "vida": ["Escribe en una lista lo que eres en Cristo según este estudio: justificado, nueva criatura, hijo, heredero, santificado.", "Cuando el enemigo te acuse, responde con Romanos 8:1 y 8:33-34.", "Ora hoy llamando a Dios «Padre» con la confianza de un hijo adoptado.", "Escoge un área de tu vida en la que necesitas crecer en santidad y pide ayuda al Espíritu.", "Muestra tu fe con una obra concreta de amor esta semana (Stg 2:15-17)."], "memo": "2 Co 5:17", "q": ["¿Qué significa justificar y cuál es su base según Romanos 3–5?", "¿Cómo se armonizan Romanos 3:28 y Santiago 2:24?", "¿Qué relación hay entre Juan 3:5, Tito 3:5 y Ezequiel 36:25-27?", "¿Qué derechos y responsabilidades trae la adopción?", "Explica los tres aspectos de la santificación.", "¿Cómo entiende la fe apostólica la predestinación y la elección?", "¿Qué tres testimonios dan seguridad de salvación al creyente?"]}
];
const TABSVG = `<figure class="tabfig"><svg viewBox="0 0 600 1140" role="img" aria-label="Plano del tabernáculo visto desde arriba"><text x="300" y="34" class="tb-s">OCCIDENTE</text><text x="300" y="1130" class="tb-s">ORIENTE (entrada)</text><rect x="50" y="60" width="500" height="1000" class="tb-court"/><text x="70" y="96" class="tb-t" text-anchor="start">ATRIO</text><text x="70" y="124" class="tb-s" text-anchor="start">100 × 50 codos</text><rect x="250" y="260" width="100" height="100" class="tb-mh"/><rect x="250" y="360" width="100" height="200" class="tb-hp"/><line x1="250" y1="360" x2="350" y2="360" class="tb-veil"/><text x="370" y="300" class="tb-s" text-anchor="start">Lugar</text><text x="370" y="326" class="tb-s" text-anchor="start">Santísimo</text><text x="370" y="450" class="tb-s" text-anchor="start">Lugar</text><text x="370" y="476" class="tb-s" text-anchor="start">Santo</text><rect x="280" y="298" width="40" height="26" rx="3" class="tb-gold"/><rect x="290" y="378" width="20" height="20" class="tb-gold"/><rect x="322" y="440" width="18" height="50" class="tb-gold"/><circle cx="270" cy="465" r="12" class="tb-gold"/><circle cx="300" cy="660" r="24" class="tb-bronze"/><rect x="270" y="760" width="60" height="60" class="tb-bronze"/><rect x="200" y="1052" width="200" height="16" class="tb-gate"/><path d="M300 1040 V830 M300 750 V690 M300 630 V570" class="tb-path"/><g class="tb-num"><circle cx="160" cy="1000" r="22"/><text x="160" y="1008">1</text></g><g class="tb-num"><circle cx="190" cy="790" r="22"/><text x="190" y="798">2</text></g><g class="tb-num"><circle cx="210" cy="660" r="22"/><text x="210" y="668">3</text></g><g class="tb-num"><circle cx="200" cy="465" r="22"/><text x="200" y="473">5</text></g><g class="tb-num"><circle cx="420" cy="560" r="22"/><text x="420" y="568">6</text></g><g class="tb-num"><circle cx="200" cy="388" r="22"/><text x="200" y="396">7</text></g><g class="tb-num"><circle cx="420" cy="360" r="22"/><text x="420" y="368">8</text></g><g class="tb-num"><circle cx="200" cy="311" r="22"/><text x="200" y="319">9</text></g><line x1="222" y1="465" x2="258" y2="465" class="tb-lead"/><line x1="398" y1="560" x2="335" y2="490" class="tb-lead"/><line x1="222" y1="388" x2="288" y2="388" class="tb-lead"/><line x1="398" y1="360" x2="352" y2="360" class="tb-lead"/><line x1="222" y1="311" x2="278" y2="311" class="tb-lead"/><line x1="182" y1="1010" x2="200" y2="1052" class="tb-lead"/></svg><ol class="tblegend"><li>Puerta (oriente)</li><li>Altar de bronce</li><li>Fuente de bronce</li><li>Lugar Santo</li><li>Candelero (sur)</li><li>Mesa de los panes (norte)</li><li>Altar del incienso</li><li>Velo</li><li>Arca del pacto (Lugar Santísimo)</li></ol><figcaption>Plano simplificado visto desde arriba, con medidas de Éxodo 26–27 (1 codo ≈ 45 cm). Se entra por el oriente (abajo) y se avanza hacia el occidente (arriba). La tienda mide 30 × 10 codos: el Lugar Santo 20 × 10 y el Lugar Santísimo 10 × 10.</figcaption></figure>`;
const STUDY_BIB = {"cristologia": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: El único Dios verdadero; El Hijo de Dios.", "David K. Bernard, La Unicidad de Dios (Serie de Teología Pentecostal, tomo 1; Pentecostal Publishing House).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "obra-de-cristo": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: El Hijo de Dios; Sanidad divina.", "David K. Bernard, La Unicidad de Dios (Serie de Teología Pentecostal, tomo 1; Pentecostal Publishing House).", "David K. Bernard, Doctrinas Esenciales de la Biblia (Pentecostal Publishing House)."], "cristo-at": ["David K. Bernard, La Unicidad de Dios (Serie de Teología Pentecostal, tomo 1; Pentecostal Publishing House).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "soteriologia": ["Iglesia Pentecostal Unida Internacional, Doctrina fundamental y Artículos de fe: Arrepentimiento y conversión; Bautismo en agua; Bautismo del Espíritu Santo.", "David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House).", "David K. Bernard, Esenciales del Nuevo Nacimiento (Pentecostal Publishing House)."], "expiacion": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: Sanidad divina.", "David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House).", "David K. Bernard, Doctrinas Esenciales de la Biblia (Pentecostal Publishing House)."], "bendiciones-salvacion": ["David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House).", "David K. Bernard y Loretta Bernard, En Busca de la Santidad (Serie de Teología Pentecostal, tomo 3; Pentecostal Publishing House)."], "neumatologia": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: El único Dios verdadero; El bautismo del Espíritu Santo.", "David K. Bernard, La Unicidad de Dios (Serie de Teología Pentecostal, tomo 1; Pentecostal Publishing House).", "David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House)."], "simbolos-espiritu": ["David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "hamartiologia": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: La creación del hombre y su caída; Arrepentimiento y conversión.", "David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House).", "David K. Bernard, Doctrinas Esenciales de la Biblia (Pentecostal Publishing House)."], "tentacion-victoria": ["David K. Bernard y Loretta Bernard, En Busca de la Santidad (Serie de Teología Pentecostal, tomo 3; Pentecostal Publishing House).", "David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House)."], "panorama-escatologia": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: traslado de los santos, segunda venida, milenio y juicio eterno.", "Jonathan Urshan, «The Coming of the Lord», Urshan College / apostolic.edu (en inglés).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "muerte-resurreccion": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: traslado de los santos, segunda venida, milenio y juicio eterno.", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "juicios-eternidad": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: traslado de los santos, segunda venida, milenio y juicio eterno.", "David K. Bernard, La Unicidad de Dios (Serie de Teología Pentecostal, tomo 1; Pentecostal Publishing House).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "intro-biblia": ["David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House).", "David K. Bernard, Doctrinas Esenciales de la Biblia (Pentecostal Publishing House)."], "arrepentimiento": ["David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House).", "David K. Bernard, Esenciales del Nuevo Nacimiento (Pentecostal Publishing House).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "ley": ["David K. Bernard, Doctrinas Esenciales de la Biblia (Pentecostal Publishing House).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "tabernaculo": ["David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House).", "David K. Bernard, Doctrinas Esenciales de la Biblia (Pentecostal Publishing House)."], "segunda-venida": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: traslado de los santos, segunda venida, milenio y juicio eterno.", "Jonathan Urshan, «The Coming of the Lord», Urshan College / apostolic.edu (en inglés).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "gran-tribulacion": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: traslado de los santos, segunda venida, milenio y juicio eterno.", "Jonathan Urshan, «The Coming of the Lord», Urshan College / apostolic.edu (en inglés).", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "milenio": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: traslado de los santos, segunda venida, milenio y juicio eterno.", "David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "homiletica": ["David K. Bernard, Manual de Doctrinas Básicas (Pentecostal Publishing House)."], "unicidad": ["David K. Bernard, La Unicidad de Dios (Serie de Teología Pentecostal, tomo 1; Pentecostal Publishing House)."], "cristo": ["David K. Bernard, La Unicidad de Dios (Serie de Teología Pentecostal, tomo 1; Pentecostal Publishing House)."], "nombre": ["David K. Bernard, La Unicidad de Dios (Serie de Teología Pentecostal, tomo 1; Pentecostal Publishing House)."], "bautismo": ["David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House).", "David K. Bernard, Esenciales del Nuevo Nacimiento (Pentecostal Publishing House)."], "espiritu": ["David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House).", "David K. Bernard, Esenciales del Nuevo Nacimiento (Pentecostal Publishing House)."], "santidad": ["David K. Bernard y Loretta Bernard, En Busca de la Santidad (Serie de Teología Pentecostal, tomo 3; Pentecostal Publishing House)."], "gracia": ["David K. Bernard, El Nuevo Nacimiento (Serie de Teología Pentecostal, tomo 2; Pentecostal Publishing House)."], "escatologia": ["Iglesia Pentecostal Unida Internacional, Artículos de fe: traslado de los santos, segunda venida, milenio y juicio eterno.", "Jonathan Urshan, «The Coming of the Lord», Urshan College / apostolic.edu (en inglés)."]};
const STUDY_CATS = ['Introducción a la Biblia','Unicidad de Dios','Deidad y humanidad de Jesucristo','Nombre de Jesucristo','Cristología','Neumatología','Hamartiología','Soteriología','Arrepentimiento y conversión','Bautismo en agua','Bautismo del Espíritu Santo','Dones espirituales','Fruto del Espíritu','Santidad y consagración','Salvación y gracia','Iglesia y ministerios','Oración y ayuno','Evangelización','La ley y los pactos','El tabernáculo','Escatología','Hermenéutica y exégesis','Homilética'];
const SERMON_TPL = {
 expositiva:{label:'Expositiva',points:'1. (Primer movimiento del pasaje, v. …)\n   a. \n   b. \n2. (Segundo movimiento, v. …)\n3. (Tercer movimiento, v. …)'},
 tematica:{label:'Temática',points:'1. (Primera verdad sobre el tema) — texto: \n2. (Segunda verdad) — texto: \n3. (Tercera verdad) — texto: '},
 textual:{label:'Textual',points:'1. (Primera frase del texto)\n2. (Segunda frase del texto)\n3. (Tercera frase del texto)'}
};
const SFIELDS = [['base','Texto base'],['obj','Objetivo'],['intro','Introducción'],['points','Puntos y subpuntos'],['illus','Ilustraciones (solo hechos verificables o marcadas como ficticias)'],['refs','Referencias'],['concl','Conclusión'],['call','Llamado']];

/* ========== Utilidades ========== */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const now = () => Date.now();
const fmtDate = t => new Date(t).toLocaleDateString('es', {day:'numeric', month:'short', year:'numeric'});
const vid = (b, c, v) => b + '-' + c + '-' + v;
const pv = id => id.split('-').map(Number);
const refName = (b, c, v, v2) => BOOKS[b-1][0] + ' ' + c + (v ? ':' + v + (v2 && v2 !== v ? '-' + v2 : '') : '');
let toastT;
function toast(m){ const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); }

/* Parser de referencias */
const KEYS = [];
BOOKS.forEach(([n, ab], i) => { KEYS.push([norm(n).replace(/\s/g, ''), i + 1, true]); ab.split(' ').forEach(a => KEYS.push([a, i + 1, true])); });
function findBook(s){
  s = norm(s).trim().replace(/^iii\s+/, '3').replace(/^ii\s+/, '2').replace(/^i\s+/, '1').replace(/^(primera|primer|1ra|1a)\s*/, '1').replace(/^(segunda|segundo|2da|2a)\s*/, '2').replace(/^(tercera|tercer|3ra|3a)\s*/, '3').replace(/[\s.]/g, '');
  if(!s) return 0;
  for(const [k, b] of KEYS) if(k === s) return b;
  if(s.length >= 2) for(const [k, b] of KEYS) if(k.startsWith(s)) return b;
  return 0;
}
function parseRef(q){
  const m = norm(q).trim().match(/^((?:[123]|primera|segunda|tercera|i{1,3})?\s*[a-zñ][a-zñ.\s]*?)\s*(\d+)(?:\s*[:.,]\s*(\d+)(?:\s*-\s*(\d+))?)?$/);
  if(!m) return null;
  const b = findBook(m[1]); if(!b) return null;
  const c = +m[2], v = m[3] ? +m[3] : 0, v2 = m[4] ? +m[4] : v;
  const bk = BIBLE()[b-1]; if(!bk || !bk[c-1]) return null;
  if(v && !bk[c-1][v-1]) return null;
  return {b, c, v, v2: Math.min(v2 || v, bk[c-1].length)};
}

/* ========== Versiones (corpus) ========== */
const VERS = {
 rv1909: {id:'rv1909', name:'Reina-Valera 1909', abbr:'RV1909', holder:'Dominio público', lic:'Dominio público', src:'https://github.com/scrollmapper/bible_databases', perm:'Gratuita', date:'Incluida en la app', builtin:true, file:'data/rv1909.json', data:null},
 rv1865: {id:'rv1865', name:'Reina-Valera 1865', abbr:'RV1865', holder:'Dominio público (edición de 1865 con arreglos ortográficos)', lic:'Dominio público', src:'https://github.com/scrollmapper/bible_databases', perm:'Gratuita', date:'Incluida en la app', builtin:true, file:'data/rv1865.json', data:null},
 pddpt: {id:'pddpt', name:'Palabra de Dios para ti', abbr:'PDPT', holder:'Palabra de Dios para ti (God\'s Word for You), vía eBible.org', lic:'CC BY-SA 4.0', src:'https://github.com/seven1m/open-bibles', perm:'Licencia libre', date:'Incluida en la app', builtin:true, file:'data/pddpt.json', data:null},
 bes: {id:'bes', name:'La Biblia en Español Sencillo', abbr:'BES', holder:'La Biblia en Español Sencillo, vía eBible.org', lic:'CC BY 4.0', src:'https://github.com/seven1m/open-bibles', perm:'Licencia libre', date:'Incluida en la app', builtin:true, file:'data/bes.json', data:null}
};
const LOADING = {};
function ensureVer(id){
  const x = VERS[id]; if(!x) return Promise.resolve(null);
  if(x.data) return Promise.resolve(x);
  if(!x.file) return Promise.resolve(null);
  if(!LOADING[id]){ toast('Cargando ' + x.abbr + '…'); LOADING[id] = fetch(x.file).then(r => { if(!r.ok) throw new Error(r.status); return r.json(); }).then(d => { x.data = d; return x; }).catch(e => { delete LOADING[id]; toast('No se pudo cargar ' + x.abbr); return null; }); }
  return LOADING[id];
}
let IDB = null;
function idb(){
  if(IDB) return IDB;
  IDB = new Promise((res, rej) => {
    try{
      const r = indexedDB.open('biblioteca-biblica', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('versions', {keyPath:'id'});
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }catch(e){ rej(e); }
  });
  return IDB;
}
async function idbAll(){ const d = await idb(); return new Promise((res, rej) => { const q = d.transaction('versions').objectStore('versions').getAll(); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }
async function idbPut(o){ const d = await idb(); return new Promise((res, rej) => { const t = d.transaction('versions', 'readwrite'); t.objectStore('versions').put(o); t.oncomplete = res; t.onerror = () => rej(t.error); }); }
async function idbDel(id){ const d = await idb(); return new Promise((res, rej) => { const t = d.transaction('versions', 'readwrite'); t.objectStore('versions').delete(id); t.oncomplete = res; t.onerror = () => rej(t.error); }); }
const curVer = () => VERS[S.prof.ver] && VERS[S.prof.ver].data ? VERS[S.prof.ver] : VERS.rv1909;
const BIBLE = () => curVer().data;
const FLAT = {};
function flat(ver){
  if(FLAT[ver.id]) return FLAT[ver.id];
  const out = [];
  ver.data.forEach((bk, b) => bk.forEach((ch, c) => ch.forEach((t, v) => { if(t) out.push([b+1, c+1, v+1, t, norm(t)]); })));
  return FLAT[ver.id] = out;
}

/* ========== Estado personal ========== */
const KINDS = ['notes', 'bookmarks', 'highlights', 'sermons', 'videos'];
const LKEY = 'bb.v1';
let S = {notes:{}, bookmarks:{}, highlights:{}, sermons:{}, videos:{}, prof:{last:{b:43, c:3}, read:{}, fs:19, ver:'rv1909', cmp:''}};
try{ const raw = localStorage.getItem(LKEY); if(raw){ const o = JSON.parse(raw); KINDS.forEach(k => S[k] = o[k] || {}); S.prof = Object.assign(S.prof, o.prof || {}); } }catch(e){}
let saveT;
function saveLocal(){ clearTimeout(saveT); saveT = setTimeout(() => { try{ localStorage.setItem(LKEY, JSON.stringify(S)); }catch(e){} }, 300); }
let R = null; // {db, uid, base}
const queues = {};
function remoteWrite(path, fn){
  const p = (queues[path] || Promise.resolve()).then(fn).catch(e => { if(e && e.code === 'quota_exceeded') toast('Límite de almacenamiento alcanzado'); else if(e && e.code !== 'invalid_argument') console.warn(e); });
  queues[path] = p; return p;
}
function put(kind, id, obj){
  S[kind][id] = obj; saveLocal();
  if(R){ const ref = R.base.collection(kind).doc(id); remoteWrite(ref.path, () => ref.set(obj)); }
}
function del(kind, id){
  delete S[kind][id]; saveLocal();
  if(R){ const ref = R.base.collection(kind).doc(id); remoteWrite(ref.path, () => ref.delete()); }
}
let profT;
function setProf(patch, quick){
  Object.assign(S.prof, patch); saveLocal();
  if(R){ clearTimeout(profT); profT = setTimeout(() => remoteWrite(R.base.path, () => R.base.set(JSON.parse(JSON.stringify(S.prof)))), quick ? 50 : 1500); }
}
function busy(){ const a = document.activeElement; return a && $('#view').contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.id !== 'gq'; }
let pendingRender = false;
function softRender(){ if(busy()){ pendingRender = true; return; } render(); }
document.addEventListener('focusout', () => setTimeout(() => { if(pendingRender && !busy()){ pendingRender = false; render(); } }, 200));

async function connect(){
  if(!window.claude || !window.claude.use) return;
  try{
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if(!db || !user) return;
    const id = await user.id(); if(!id) return;
    const base = db.doc('data/users/' + id + '/profile');
    R = {db, uid:id, base};
    $('#sync').textContent = 'Sincronizando…';
    let migrated = false; try{ migrated = localStorage.getItem('bb.migrated.' + id) === '1'; }catch(e){}
    const confirmed = {};
    const timer = setTimeout(() => { $('#sync').textContent = 'Sin conexión: se guarda en este navegador'; }, 10000);
    const doneOne = () => {
      if(KINDS.every(k => confirmed[k]) && confirmed.prof){
        clearTimeout(timer);
        $('#sync').textContent = 'Sincronizado con tu cuenta';
        if(!migrated){ try{ localStorage.setItem('bb.migrated.' + id, '1'); }catch(e){} migrated = true; }
      }
    };
    KINDS.forEach(k => {
      base.collection(k).onSnapshot(snap => {
        const remote = {}; snap.docs.forEach(d => { remote[d.id] = JSON.parse(JSON.stringify(d.data())); });
        if(!snap.metadata.fromCache && !confirmed[k]){
          confirmed[k] = true;
          if(!migrated) Object.keys(S[k]).forEach(lid => { if(!remote[lid]){ remote[lid] = S[k][lid]; const ref = base.collection(k).doc(lid); remoteWrite(ref.path, () => ref.set(S[k][lid])); } });
          doneOne();
        }
        if(!snap.metadata.fromCache || snap.size) { S[k] = remote; saveLocal(); softRender(); }
      }, e => { console.warn(e); $('#sync').textContent = 'Se guarda en este navegador'; });
    });
    base.onSnapshot(snap => {
      if(snap.exists){
        const d = snap.data();
        S.prof = Object.assign({}, S.prof, JSON.parse(JSON.stringify(d)), {read: Object.assign({}, S.prof.read, d.read || {})});
        saveLocal(); softRender();
      } else if(!snap.metadata.fromCache && !migrated){
        remoteWrite(base.path, () => base.set(JSON.parse(JSON.stringify(S.prof))));
      }
      if(!snap.metadata.fromCache && !confirmed.prof){ confirmed.prof = true; doneOne(); }
    }, e => console.warn(e));
  }catch(e){ console.warn(e); }
}

/* ========== Descargas / copiar ========== */
async function offerFile(filename, data){
  try{
    const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
    if(dl){ await dl.save({filename, data}); toast('Archivo listo: ' + filename); return; }
  }catch(e){ if(e && e.code === 'cancelled'){ return; } }
  sheet(`<h3>${esc(filename)}</h3><p class="mute small">Copia este contenido y guárdalo en un archivo.</p><textarea id="cpy" rows="12" readonly>${esc(data)}</textarea><div class="row" style="margin-top:10px"><button class="pri" id="cpyB">Copiar</button><button id="shX">Cerrar</button></div>`);
  $('#cpyB').onclick = async () => { try{ await navigator.clipboard.writeText(data); toast('Copiado'); }catch(e){ $('#cpy').select(); toast('Selecciona y copia el texto'); } };
}
async function copyText(t){ try{ await navigator.clipboard.writeText(t); toast('Copiado'); }catch(e){ toast('No se pudo copiar'); } }

/* ========== Hoja modal ========== */
function sheet(html){
  const s = $('#sheet'); s.innerHTML = '<div role="dialog" aria-modal="true">' + html + '</div>'; s.hidden = false;
  const x = s.querySelector('#shX'); if(x) x.onclick = closeSheet;
  const f = s.querySelector('button,textarea,input'); if(f) f.focus();
}
function closeSheet(){ $('#sheet').hidden = true; $('#sheet').innerHTML = ''; }
$('#sheet').addEventListener('click', e => { if(e.target.id === 'sheet') closeSheet(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ closeSheet(); $('#drawer').hidden = true; } });
function confirmBox(msg, ok, label){
  sheet(`<h3>${esc(msg)}</h3><div class="row" style="margin-top:14px"><button class="pri" id="cfY">${esc(label || 'Sí, continuar')}</button><button id="shX">Cancelar</button></div>`);
  $('#cfY').onclick = () => { closeSheet(); ok(); };
}

/* ========== Navegación ========== */
let route = 'inicio';
const state = {study:null, sermon:null, ntab:'notes', nq:'', sq:'', sopt:{mode:'all', test:'', book:'', acc:true}, sres:null, slimit:150, chat:[], showBooks:false, sel:null, ropt:false, pick:false, vmenu:false};
function navHtml(cls){
  return NAV.map(([id, l], i) => (id === 'recursos' ? '<div class="sep">Biblioteca</div>' : '') + `<a href="#${id}" class="${route === id ? 'on' : ''}">${ic(id === 'introducciones' ? 'intro' : id)}<span>${l}</span></a>`).join('');
}
function paintNav(){
  $('#nav').innerHTML = navHtml();
  $('#bottom').innerHTML = BOTTOM.map(([id, l]) => `<a href="${id === 'mas' ? '#' : '#' + id}" data-k="${id}" class="${route === id || (id === 'mas' && !BOTTOM.some(b => b[0] === route)) ? 'on' : ''}">${ic(id)}<span>${l}</span></a>`).join('');
}
$('#bottom').addEventListener('click', e => { const a = e.target.closest('a'); if(a && a.dataset.k === 'mas'){ e.preventDefault(); openDrawer(); } });
const DESK = () => matchMedia('(min-width:900px)').matches;
function setSide(hide){ document.documentElement.classList.toggle('noside', hide); try{ localStorage.setItem('bb.noside', hide ? '1' : ''); }catch(e){} $('#menuBtn').setAttribute('aria-label', DESK() ? (hide ? 'Mostrar menú lateral' : 'Ocultar menú lateral') : 'Abrir menú'); $('#menuBtn').title = $('#menuBtn').getAttribute('aria-label'); }
try{ setSide(localStorage.getItem('bb.noside') === '1'); }catch(e){}
$('#menuBtn').onclick = () => { if(DESK()) setSide(!document.documentElement.classList.contains('noside')); else openDrawer(); };
function openDrawer(){ const d = $('#drawer'); d.innerHTML = '<div><p style="color:#c9c2ae;padding:0 12px" class="small">Biblioteca Bíblica</p>' + navHtml() + '</div>'; d.hidden = false; }
$('#drawer').addEventListener('click', e => { if(e.target.id === 'drawer' || e.target.closest('a')) $('#drawer').hidden = true; });
function go(r){ if(location.hash !== '#' + r) location.hash = r; else render(); }
window.addEventListener('hashchange', () => { route = location.hash.slice(1) || 'inicio'; render(); window.scrollTo(0, 0); });
$('#gsearch').addEventListener('submit', e => {
  e.preventDefault(); const q = $('#gq').value.trim(); if(!q) return;
  const r = parseRef(q);
  if(r){ openPassage(r.b, r.c, r.v); $('#gq').value = ''; return; }
  state.sq = q; state.sres = null; go('buscar'); setTimeout(runSearch, 0);
});
function openPassage(b, c, v){ setProf({last:{b, c}}); state.sel = v ? vid(b, c, v) : null; state.showBooks = false; go('biblia'); if(v) setTimeout(() => { const el = document.getElementById('v' + v); if(el) el.scrollIntoView({block:'center'}); }, 30); }

/* ========== Render ========== */
function render(){
  paintNav();
  document.body.classList.toggle('rd', route === 'biblia');
  const V = $('#view');
  const views = {inicio:vHome, biblia:vBible, buscar:vSearch, estudios:vStudies, notas:vNotes, predicaciones:vSermons, asistente:vAssist, recursos:vResources, diccionario:vDict, atlas:vAtlas, cronologia:vChron, personajes:vPeople, comentarios:vComment, videos:vVideos, introducciones:vIntro, nombres:vNames};
  (views[route] || vHome)(V);
}

/* ---- Significado de los nombres ---- */
let NLIST = null;
function buildNames(){
  if(NLIST) return NLIST;
  const seen = new Set(), L = [];
  const add = (name, m, kind, i) => { const base = name.replace(/\s*\(.*?\)\s*/g, ' ').trim(); const key = norm(base) + '|' + m; if(seen.has(key)) return; seen.add(key); L.push({n:base, m, kind, i, s:norm(base + ' ' + m)}); };
  PE.forEach((p, i) => { const m = NOM['p:' + p.k]; if(m) add(p.n, m, 'p', i); });
  PL.forEach((p, i) => { const m = NOM['l:' + p.i]; if(m) add(p.n, m, 'l', i); });
  L.sort((x, z) => x.n.localeCompare(z.n, 'es'));
  return (NLIST = L);
}
function vNames(V){
  V.innerHTML = `<section class="band"><div class="wrap" style="max-width:900px"><h1>Significado de los nombres</h1><div id="nom"><p class="mute">Cargando…</p></div></div></section>`;
  Promise.all([loadNames(), loadPeople(), loadPlaces()]).then(() => { if(route !== 'nombres') return; if(!NOM || !PE.length){ $('#nom').innerHTML = '<p>No se pudieron cargar los nombres.</p>'; return; } namesUI(); });
}
function namesUI(){
  const L = buildNames(), box = $('#nom');
  const letters = [...new Set(L.map(x => norm(x.n)[0].toUpperCase()))].filter(c => /[A-Z]/.test(c)).sort();
  box.innerHTML = `<p class="mute">Significado tradicional de ${L.length.toLocaleString('es')} nombres de personas y lugares de la Biblia. Toca un nombre para ver a la persona o el lugar.</p>
   <input id="nQ" type="search" placeholder="Buscar un nombre o un significado: Pedro, roca, luz…" aria-label="Buscar nombre" value="${esc(state.nq || '')}">
   <div class="nletters"><button data-nl="" class="${!state.nl ? 'on' : ''}">Todos</button>${letters.map(c => `<button data-nl="${c}" class="${state.nl === c ? 'on' : ''}">${c}</button>`).join('')}</div>
   <div class="seg" style="margin-bottom:10px"><button data-nk="" class="${!state.nk ? 'on' : ''}">Todos</button><button data-nk="p" class="${state.nk === 'p' ? 'on' : ''}">Personas</button><button data-nk="l" class="${state.nk === 'l' ? 'on' : ''}">Lugares</button></div>
   <div id="nRes" class="list nlist"></div>
   <p class="mute small" style="margin-top:16px">Fuente: Roswell D. Hitchcock, <i>An Interpreting Dictionary of Scripture Proper Names</i> (1869, dominio público), traducido al español para Biblioteca Bíblica. Son significados tradicionales: varios se basan en etimologías antiguas que los estudiosos modernos discuten. Para el sentido de cada palabra hebrea o griega, consulta también el diccionario Strong.</p>`;
  const paint = () => {
    const q = norm(state.nq || ''), l = state.nl || '', k = state.nk || '';
    const R = L.filter(x => (!k || x.kind === k) && (!l || norm(x.n)[0].toUpperCase() === l) && (!q || x.s.includes(q)));
    const lim = state.nAll ? 3000 : 200;
    $('#nRes').innerHTML = R.slice(0, lim).map((x, j) => `<div class="item"><a href="#" data-nx="${L.indexOf(x)}"><b>${esc(x.n)}</b></a><span>${esc(x.m)}</span><span class="mute small">${x.kind === 'p' ? 'persona' : 'lugar'}</span></div>`).join('') + (R.length > lim ? `<button id="nMore" style="margin-top:10px">Ver los ${R.length.toLocaleString('es')}</button>` : '') || '<p class="mute">Sin resultados.</p>';
    $('#nRes').querySelectorAll('[data-nx]').forEach(a => a.onclick = e => { e.preventDefault(); const x = L[+a.dataset.nx]; if(x.kind === 'p'){ state.pe = x.i; go('personajes'); } else { state.pl = x.i; go('atlas'); } });
    const mo = $('#nMore'); if(mo) mo.onclick = () => { state.nAll = true; paint(); };
  };
  $('#nQ').oninput = e => { state.nq = e.target.value; state.nAll = false; paint(); };
  box.querySelectorAll('[data-nl]').forEach(b => b.onclick = () => { state.nl = b.dataset.nl; state.nAll = false; box.querySelectorAll('[data-nl]').forEach(x => x.classList.toggle('on', x === b)); paint(); });
  box.querySelectorAll('[data-nk]').forEach(b => b.onclick = () => { state.nk = b.dataset.nk; box.querySelectorAll('[data-nk]').forEach(x => x.classList.toggle('on', x === b)); paint(); });
  paint();
}

/* ---- Introducción a los libros ---- */
let INTRO = null;
async function loadIntro(){ if(!INTRO){ try{ INTRO = await (await fetch('data/intro.json')).json(); }catch(e){ INTRO = []; } } return INTRO; }
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-intro]'); if(!t) return; e.preventDefault(); state.ib = +t.dataset.intro || 0; if(route === 'introducciones') render(); else go('introducciones'); window.scrollTo(0, 0); });
function introRef(b, s){ const m = String(s).match(/^(\d+)(?::(\d+))?/); return m ? vid(b, +m[1], +(m[2] || 1)) : vid(b, 1, 1); }
async function vIntro(V){
  if(!INTRO){ V.innerHTML = '<section class="band"><div class="wrap"><p class="mute">Cargando…</p></div></section>'; await loadIntro(); if(route !== 'introducciones') return; }
  const b = state.ib || 0, x = INTRO[b - 1];
  if(!x){
    const grp = (from, to) => BOOKS.slice(from, to).map((bk, i) => `<button class="ibk" data-intro="${from + i + 1}">${esc(bk[0])}</button>`).join('');
    V.innerHTML = `<section class="band"><div class="wrap" style="max-width:900px">
     <h1>Introducción a los libros</h1>
     <p class="mute">Autor, fecha, tema, resumen, versículo clave y bosquejo de cada uno de los 66 libros de la Biblia.</p>
     <h2 class="ihd">Antiguo Testamento <span class="mute small">39 libros</span></h2><div class="igrid">${grp(0, OT)}</div>
     <h2 class="ihd">Nuevo Testamento <span class="mute small">27 libros</span></h2><div class="igrid">${grp(OT, 66)}</div>
    </div></section>`;
    return;
  }
  const name = BOOKS[b - 1][0], [kc] = x.k.split(':'), kid = introRef(b, x.k);
  const kv = x.k.includes('-') ? (() => { const [c, r] = x.k.split(':'), [v1, v2] = r.split('-').map(Number); let s = []; for(let v = v1; v <= v2; v++) s.push(verseText(vid(b, +c, v))); return s.join(' '); })() : verseText(kid);
  V.innerHTML = `<section class="band"><div class="wrap" style="max-width:820px">
   <p class="small"><a href="#" data-intro="0">← Todos los libros</a></p>
   ${TIT ? `<p class="btitle" style="text-align:left;margin:6px 0 0">${esc(TIT.t[b-1])}</p>` : ''}
   <h1 style="margin:2px 0 4px">${esc(name)}</h1>
   <p class="itema">${esc(x.t)}</p>
   <div class="ifacts card">
     <div><span>Autor</span><b>${esc(x.a)}</b></div>
     <div><span>Fecha</span><b>${esc(x.f)}</b></div>
     <div><span>División</span><b>${esc(x.g)}</b></div>
     <div><span>Capítulos</span><b>${VERS.rv1909.data[b-1].length}</b></div>
   </div>
   <h2 class="ihd">Resumen</h2><p class="ipar">${esc(x.r)}</p>
   <h2 class="ihd">Versículo clave</h2>
   <blockquote class="ikey card"><q>${esc(kv)}</q><a href="#" class="ref" data-ref="${kid}">${esc(name)} ${esc(x.k)}</a> <span class="mute small">· RV1909</span></blockquote>
   <h2 class="ihd">Bosquejo</h2>
   <ol class="iout">${x.o.map(([r, t]) => `<li><a href="#" class="ref" data-ref="${introRef(b, r)}">${/^\d+$/.test(String(r)) || /[–-]/.test(r) ? 'Cap. ' : ''}${esc(r)}</a><span>${esc(t)}</span></li>`).join('')}</ol>
   <h2 class="ihd">Cristo en ${esc(name)}</h2><p class="ipar icris card">${esc(x.c)}</p>
   <div class="row" style="margin:18px 0 8px;flex-wrap:wrap">
     <button class="gold" id="iRead">${ic('biblia')} Leer ${esc(name)} 1</button>
     <button id="iCom">${ic('comentarios')} Comentario bíblico</button>
   </div>
   <div class="row" style="justify-content:space-between;margin-top:14px">
     ${b > 1 ? `<button class="ghost" data-intro="${b - 1}">← ${esc(BOOKS[b-2][0])}</button>` : '<span></span>'}
     ${b < 66 ? `<button class="ghost" data-intro="${b + 1}">${esc(BOOKS[b][0])} →</button>` : '<span></span>'}
   </div>
   <p class="mute small" style="margin-top:18px">Introducción redactada para Biblioteca Bíblica a partir de datos tradicionales y de uso común en introducciones bíblicas. La autoría y las fechas son las tradicionales o aproximadas; algunas son debatidas. Las citas se muestran en la Reina-Valera 1909 (dominio público).</p>
  </div></section>`;
  bindRefs(V);
  $('#iRead').onclick = () => openPassage(b, 1, 0);
  $('#iCom').onclick = () => openComment(b, 1, 0);
}

/* ---- Inicio ---- */
const TILES = [
 ['biblia','Biblia','biblia'],['strong','Strong','strong'],['buscar','Concordancia','buscar'],
 ['diccionario','Diccionario bíblico','diccionario'],['atlas','Atlas bíblico','atlas'],['cronologia','Cronología','cronologia'],['personajes','Personajes','personajes'],
 ['estudios','Estudios doctrinales','estudios'],['predicaciones','Predicaciones','predicaciones'],['asistente','Asistente bíblico','asistente'],['comentarios','Comentario bíblico','comentarios'],['introducciones','Introducción a los libros','intro'],['videos','Videos','videos'],
 ['comparar','Comparar versiones','comparar'],['notas','Mis notas','notas'],['nombres','Significado de los nombres','nombres']
];
function openTile(k){
  if(k === 'comparar'){ const o = Object.values(VERS).find(x => (x.data || x.file) && x.id !== curVer().id); if(o) setProf({cmp:o.id}, true); state.ropt = true; go('biblia'); return; }
  if(k === 'introducciones'){ state.ib = 0; go('introducciones'); return; }
  if(k === 'strong'){ state.dtab = 'strong'; go('diccionario'); return; }
  if(k === 'diccionario'){ state.dtab = 'palabras'; go('diccionario'); return; }
  go(k);
}
function vHome(V){
  const B = BIBLE(), {b, c} = S.prof.last;
  const total = 1189, read = Object.keys(S.prof.read).length, pct = Math.round(read / total * 1000) / 10;
  let next = null;
  outer: for(let i = 0; i < 66; i++) for(let j = 1; j <= B[i].length; j++) if(!S.prof.read[(i+1) + '-' + j]){ next = [i+1, j]; break outer; }
  const recentNotes = Object.entries(S.notes).sort((a, z) => z[1].u - a[1].u).slice(0, 4);
  const bms = Object.entries(S.bookmarks).sort((a, z) => z[1].t - a[1].t).slice(0, 6);
  const heb = verseText(vid(58, 4, 12)), hebShort = heb.split(',')[0];
  V.innerHTML = `
  <section class="homehero">
    <img src="img/inicio.jpg" alt="Una Biblia abierta sobre una piedra al atardecer">
    <div class="hh-glow" aria-hidden="true"></div>
    <div class="hh-dust" aria-hidden="true">${Array.from({length:18}, (_, i) => `<i style="--x:${(i * 53) % 100}%;--d:${9 + (i * 7) % 9}s;--w:${(i * 37) % 60 - 30}px;--s:${2 + (i % 3)}px;animation-delay:-${(i * 1.7).toFixed(1)}s"></i>`).join('')}</div>
    <div class="hh-in">
      <h1>Estudia la Palabra de Dios en profundidad</h1>
      <p class="hv" id="hv" aria-live="polite">«${esc(hebShort)}…»<span>Hebreos 4:12</span></p>
    </div>
  </section>
  <section class="band" style="padding-top:18px"><div class="wrap">
    <div class="cont">
      <div><span class="mute small">Continúa leyendo</span><b>${esc(refName(b, c))}</b><span class="mute small">${read} de ${total} capítulos leídos · ${pct}%</span><div class="meter"><i style="width:${pct}%"></i></div></div>
      <button class="gold" id="hCont">Leer ${ic('biblia')}</button>
    </div>
    ${installCard()}
    <p class="mute small" style="text-align:center;margin:6px 0 0">Versión ${APPV} · <a href="#" id="chkUpd">Buscar actualización</a></p>
    <div class="tiles">${TILES.map(([k, t, i]) => `<button class="tile" data-tile="${k}">${ic(i)}<span>${t}</span></button>`).join('')}</div>
    ${next ? `<p class="small mute" style="margin-top:14px">Siguiente capítulo sin leer: <a href="#" id="hNext">${esc(refName(next[0], next[1]))}</a></p>` : ''}
  </div></section>
  <section class="band" style="padding-top:0"><div class="wrap grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))">
    <div><h2>Notas recientes</h2>${recentNotes.length ? '<div class="list">' + recentNotes.map(([id, n]) => noteItem(id, n, true)).join('') + '</div>' : '<p class="mute">Toca cualquier versículo en la Biblia para escribir una nota.</p>'}</div>
    <div><h2>Marcadores</h2>${bms.length ? '<div class="list">' + bms.map(([id]) => verseItem(id)).join('') + '</div>' : '<p class="mute">Aún no tienes marcadores.</p>'}</div>
  </div></section>`;
  $('#hCont').onclick = () => openPassage(b, c);
  if(next) $('#hNext').onclick = e => { e.preventDefault(); openPassage(next[0], next[1]); };
  V.querySelectorAll('[data-tile]').forEach(x => x.onclick = () => openTile(x.dataset.tile));
  clearInterval(window.__hvT);
  const HV = [[58,4,12],[19,119,105],[43,8,32],[23,40,8],[44,2,38],[19,1,2],[40,4,4]].map(([b, c, v]) => { const t = verseText(vid(b, c, v)).replace(/^[A-ZÁÉÍÓÚÑ]+\.\s+/, ''); const s = t.length > 95 ? t.slice(0, t.lastIndexOf(' ', 92)) + '…' : t; return [s, refName(b, c, v)]; });
  let hvI = 0;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) window.__hvT = setInterval(() => {
    const el = $('#hv'); if(!el || route !== 'inicio'){ clearInterval(window.__hvT); return; }
    hvI = (hvI + 1) % HV.length; el.classList.add('out');
    setTimeout(() => { el.innerHTML = `«${esc(HV[hvI][0])}»<span>${esc(HV[hvI][1])}</span>`; el.classList.remove('out'); }, 700);
  }, 8000);
  const cu = $('#chkUpd'); if(cu) cu.onclick = e => { e.preventDefault(); checkUpdate(true); };
  bindInstall(V);
  bindRefs(V);
}
function verseText(id){ const [b, c, v] = pv(id); const t = (BIBLE()[b-1] || [])[c-1]; return t ? t[v-1] || '' : ''; }
function verseItem(id){ const [b, c, v] = pv(id); return `<div class="item"><a href="#" class="ref" data-ref="${id}">${esc(refName(b, c, v))}</a><q>${esc(verseText(id))}</q></div>`; }
function noteItem(id, n, short){
  const r = n.ref ? pv(n.ref) : null;
  return `<div class="item">${r ? `<a href="#" class="ref" data-ref="${esc(n.ref)}">${esc(refName(...r))}</a>` : '<b>Nota general</b>'} <span class="mute small">· ${fmtDate(n.u)}</span>
  <div style="white-space:pre-wrap;margin-top:4px">${esc(short && n.text.length > 220 ? n.text.slice(0, 220) + '…' : n.text)}</div>
  ${n.tags && n.tags.length ? '<div class="row" style="margin-top:6px">' + n.tags.map(t => `<span class="pill">${esc(t)}</span>`).join('') + '</div>' : ''}
  ${short ? '' : `<div class="row" style="margin-top:8px"><button data-edit="${id}">Editar</button><button class="ghost" data-del="${id}">Borrar</button></div>`}</div>`;
}
function bindRefs(V){ V.querySelectorAll('[data-ref]').forEach(a => a.onclick = e => { e.preventDefault(); const [b, c, v] = pv(a.dataset.ref); openPassage(b, c, v); }); }

/* ---- Biblia ---- */
let TIT = null, WJ = null;
function loadWJ(){ if(WJ) return Promise.resolve(WJ); return fetch('data/rojo.json').then(r => r.json()).then(d => WJ = d).catch(() => null); }
/* Palabras de Jesús en rojo: data/rojo.json se generó del World English Bible (dominio público), que marca sus palabras.
   1 = versículo entero; si no, [patrón, ...rangos en % del versículo en inglés] para ubicarlas en el texto español. */
const SPV = /(^|[^\p{L}])(d[ií]j|d[ií]c|dec|respond|pregunt|clam|exclam|contest|habl|grit|repli|mand|reprend|amonest|or[oó]\b|ense[ñn])/iu;
function redRanges(t, w){
  if(!w) return [];
  if(w === 1) return [[0, t.length]];
  const p = w[0], fr = w.slice(1), L = t.length;
  const bd = [0, L]; for(let i = 0; i < L; i++) if(/[:.?!;]/.test(t[i])){ let j = i + 1; while(j < L && t[j] === ' ') j++; bd.push(i + 1, j); }
  const snap = f => { const x = f * L / 100; return bd.reduce((m, b) => Math.abs(b - x) < Math.abs(m - x) ? b : m, 0); };
  const sc = []; let cl = 0;
  for(let i = 0; i < L; i++){ if(/[,;.?!]/.test(t[i])) cl = i + 1; else if(t[i] === ':'){ if(SPV.test(t.slice(cl, i))) sc.push(i); cl = i + 1; } }
  const core = p.replace(/n$/, ''), tailN = core.length < p.length, need = core.length - 1;
  const lastJ = core[core.length - 1] === 'J';
  const trim = (a, z) => { const s = t.slice(a, z), k = Math.max(s.lastIndexOf('.'), s.lastIndexOf('?'), s.lastIndexOf('!'), s.lastIndexOf(';')); return k > 0 && /\p{L}/u.test(s.slice(k + 1)) ? a + k + 1 : z; };
  const out = [];
  if(sc.length === need || (sc.length > need && lastJ && core.indexOf('N', core.indexOf('J')) < 0)){
    for(let i = 0; i < core.length; i++){
      if(core[i] !== 'J') continue;
      let a = i === 0 ? 0 : sc[i-1] + 1, z = i === core.length - 1 ? L : sc[i];
      if(i < core.length - 1) z = trim(a, z);
      else if(tailN){ const e = snap(fr[fr.length - 1][1]); if(e > a + 1) z = Math.min(z, e); }
      out.push([a, z]);
    }
  } else {
    fr.forEach(([s, e]) => { const a = snap(s), z = snap(e); if(z > a) out.push([a, z]); });
  }
  return out.map(([a, z]) => { while(a < z && t[a] === ' ') a++; while(z > a && t[z-1] === ' ') z--; return [a, z]; }).filter(([a, z]) => z > a);
}
function vtxt(b, c, v, t){
  const w = S.prof.red !== false && WJ && b >= 40 && WJ[b + '-' + c + '-' + v];
  if(!w) return esc(t);
  let o = '', p = 0; redRanges(t, w).forEach(([a, z]) => { o += esc(t.slice(p, a)) + '<span class="wj">' + esc(t.slice(a, z)) + '</span>'; p = z; });
  return o + esc(t.slice(p));
}
function loadTitles(){ if(TIT) return Promise.resolve(TIT); return fetch('data/titulos.json').then(r => r.json()).then(d => TIT = d).catch(() => null); }
function headsFor(b, c){ const h = TIT && TIT.h[b + '-' + c]; if(!h) return {}; const m = {}, rv = curVer().id !== 'pddpt'; h.forEach(([v, t]) => { (m[v] = m[v] || []).push(rv ? t.replace(/YAVÉ/g, 'Jehová') : t); }); return m; }
function chapterHtml(ver, b, c, data, sel){
  const hs = S.prof.heads === false ? {} : headsFor(b, c), par = S.prof.lay === 'p';
  const vs = data.map((t, i) => (hs[i+1] ? hs[i+1].map(h => `${par ? '</p>' : ''}<h3 class="sh">${esc(h)}</h3>${par ? '<p class="par">' : ''}`).join('') : '') + (sel ? verseSpan(b, c, i+1, t) : `<span class="v"><sup>${i+1}</sup>${vtxt(b, c, i+1, t)}</span>`)).join(' ');
  return `<header class="chtop">${c === 1 && TIT ? `<p class="btitle">${esc(TIT.t[b-1])}</p>` : ''}<h1 class="chname">${esc(refName(b, c))}</h1>${ver ? `<span class="chver">${esc(ver.name)}</span>` : ''}${c === 1 && sel ? `<button class="btnl introb" data-intro="${b}">${ic('intro')} Introducción a ${esc(BOOKS[b-1][0])}</button>` : ''}</header>${par ? `<p class="par">${vs}</p>` : vs}`;
}
function vBible(V){
  const B = BIBLE(); let {b, c} = S.prof.last; if(!B[b-1] || !B[b-1][c-1]){ b = 43; c = 1; }
  if(!TIT){ loadTitles().then(() => { if(route === 'biblia') render(); }); }
  if(!WJ && b >= 40 && S.prof.red !== false){ loadWJ().then(d => { if(d && route === 'biblia') render(); }); }
  const vers = Object.values(VERS).filter(x => x.data || x.file);
  const cmp = S.prof.cmp && VERS[S.prof.cmp] && VERS[S.prof.cmp].data && S.prof.cmp !== curVer().id ? VERS[S.prof.cmp] : null;
  const isRead = !!S.prof.read[b + '-' + c];
  const avail = bi => (B[bi] && B[bi].length) ? '' : ' (pendiente)';
  const theme = document.documentElement.dataset.theme || 'dark';
  const panel = state.pick ? 'pick' : state.vmenu ? 'ver' : state.ropt ? 'opt' : '';
  V.innerHTML = `<div class="rtop"><div class="rtop-in">
     <button id="rRef" class="pillb" aria-expanded="${panel === 'pick'}">${esc(refName(b, c))} ${ic('abajo')}</button>
     <span class="sp"></span>
     <button id="rVer" class="pillb" aria-expanded="${panel === 'ver'}" aria-label="Cambiar versión">${esc(curVer().abbr)}</button>
     <button id="rAud" class="circb ${TTS.on ? 'on' : ''}" aria-label="${TTS.on ? 'Detener lectura' : 'Escuchar el capítulo'}">${ic(TTS.on ? 'stop' : 'play')}</button>
     <button id="rOpt" class="circb aa" aria-expanded="${panel === 'opt'}" aria-label="Letra, tema y opciones">A<span>A</span></button>
   </div>
   ${panel === 'pick' ? `<div class="rpanel">
     <label>Libro<select id="bSel">${BOOKS.map(([n], i) => `<option value="${i+1}" ${i+1 === b ? 'selected' : ''}>${n}${avail(i)}</option>`).join('')}</select></label>
     <span class="mute small">Capítulo</span>
     <div class="chgrid">${B[b-1].map((_, i) => `<button data-ch="${i+1}" class="${i+1 === c ? 'on' : ''}">${i+1}</button>`).join('')}</div>
     <button id="bIdx" class="ghost" style="justify-self:start">${state.showBooks ? 'Ocultar índice de libros' : 'Ver índice de libros'}</button>
     ${state.showBooks ? booksIndex() : ''}
   </div>` : ''}
   ${panel === 'ver' ? `<div class="rpanel"><div class="vlist">${vers.map(x => `<button data-ver="${esc(x.id)}" class="${x.id === curVer().id ? 'on' : ''}"><b>${esc(x.abbr)}</b><span>${esc(x.name)}</span><small>${esc(x.lic)}</small></button>`).join('')}</div>
     <label>Comparar lado a lado con<select id="kSel"><option value="">Sin comparación</option>${vers.filter(x => x.id !== curVer().id).map(x => `<option value="${esc(x.id)}" ${cmp && cmp.id === x.id ? 'selected' : ''}>${esc(x.abbr)} · ${esc(x.name)}</option>`).join('')}</select></label></div>` : ''}
   ${panel === 'opt' ? `<div class="rpanel">
     <div class="row"><span class="olab">Letra</span><button id="fsM" aria-label="Letra más pequeña">A−</button><button id="fsP" aria-label="Letra más grande">A+</button></div>
     <div class="row"><span class="olab">Tema</span><button id="thT">${theme === 'light' ? 'Cambiar a oscuro' : 'Cambiar a claro'}</button></div>
     <div class="row"><span class="olab">Versículos</span><div class="seg"><button data-lay="v" class="${S.prof.lay !== 'p' ? 'on' : ''}">Separados</button><button data-lay="p" class="${S.prof.lay === 'p' ? 'on' : ''}">En párrafo</button></div></div>
     <div class="row"><span class="olab">Tipo de letra</span><div class="seg"><button data-ff="" class="${!S.prof.ff ? 'on' : ''}" style="font-family:var(--read)">Clásica</button><button data-ff="s" class="${S.prof.ff === 's' ? 'on' : ''}" style="font-family:var(--sans)">Moderna</button><button data-ff="g" class="${S.prof.ff === 'g' ? 'on' : ''}" style="font-family:Georgia,serif">Georgia</button></div></div>
     <div class="row"><span class="olab">Títulos</span><div class="seg"><button data-hd="1" class="${S.prof.heads !== false ? 'on' : ''}">Mostrar</button><button data-hd="0" class="${S.prof.heads === false ? 'on' : ''}">Ocultar</button></div></div>
     <div class="row"><span class="olab">Palabras de Jesús</span><div class="seg"><button data-wj="1" class="${S.prof.red !== false ? 'on' : ''}"><span class="wj">En rojo</span></button><button data-wj="0" class="${S.prof.red === false ? 'on' : ''}">Normal</button></div></div>
   </div>` : ''}
  </div>
  <section class="band rband"><div class="wrap">
   <div class="cols" style="--n:${cmp ? 2 : 1}">
     <article class="text rtext ${S.prof.lay === 'p' ? 'lay-p' : ''} ${S.prof.ff ? 'ff-' + S.prof.ff : ''}" style="--fs:${S.prof.fs}px">${chapterHtml(cmp ? curVer() : null, b, c, B[b-1][c-1], true)}</article>
     ${cmp ? `<article class="text rtext ${S.prof.lay === 'p' ? 'lay-p' : ''} ${S.prof.ff ? 'ff-' + S.prof.ff : ''}" style="--fs:${S.prof.fs}px">${(cmp.data[b-1] || [])[c-1] ? chapterHtml(cmp, b, c, cmp.data[b-1][c-1], false) : '<p class="mute">Este capítulo no está en esta versión.</p>'}</article>` : ''}
   </div>
   <div class="chend">
     <button id="mCom">${ic('comentarios')} Comentario de este capítulo</button>
     <button data-intro="${b}">${ic('intro')} Introducción a ${esc(BOOKS[b-1][0])}</button>
     <button class="${isRead ? '' : 'gold'}" id="mRead">${isRead ? '✓ Capítulo leído' : 'Marcar capítulo como leído'}</button>
     <p class="mute small">${esc(curVer().name)} · ${esc(curVer().lic)}.${TIT && S.prof.heads !== false ? ' Títulos de sección: Palabra de Dios para ti (CC BY-SA 4.0).' : ''}</p>
   </div>
  </div></section>
  <button id="prv" class="navf l" aria-label="Capítulo anterior">${ic('izq')}</button>
  <button id="nxt" class="navf r" aria-label="Capítulo siguiente">${ic('der')}</button>`;
  const tog = k => { const was = state[k]; state.pick = state.vmenu = state.ropt = false; state[k] = !was; render(); };
  $('#rRef').onclick = () => tog('pick'); $('#rVer').onclick = () => tog('vmenu'); $('#rOpt').onclick = () => tog('ropt');
  $('#rAud').onclick = () => { if(TTS.on){ ttsStop(); return; } const st = state.sel && state.sel.startsWith(b + '-' + c + '-') ? pv(state.sel)[2] : 1; ttsPlay(B[b-1][c-1].map((t, i) => [vid(b, c, i+1), t]).slice(st - 1)); };
  V.querySelectorAll('[data-ver]').forEach(x => x.onclick = async () => { const id = x.dataset.ver; if(id === curVer().id){ state.vmenu = false; render(); return; } if(await ensureVer(id)){ const o = {ver:id}; if(S.prof.cmp === id) o.cmp = ''; state.vmenu = false; setProf(o, true); render(); } });
  if(panel === 'pick'){
    $('#bSel').onchange = e => { setProf({last:{b:+e.target.value, c:1}}); render(); };
    V.querySelectorAll('[data-ch]').forEach(x => x.onclick = () => { state.pick = false; state.sel = null; setProf({last:{b, c:+x.dataset.ch}}); render(); window.scrollTo(0, 0); });
    $('#bIdx').onclick = () => { state.showBooks = !state.showBooks; render(); };
  }
  if(panel === 'ver') $('#kSel').onchange = async e => { const id = e.target.value; if(!id || await ensureVer(id)){ state.vmenu = false; setProf({cmp:id}, true); render(); } };
  if(panel === 'opt'){
    $('#fsM').onclick = () => { setProf({fs:Math.max(15, S.prof.fs - 1)}); render(); };
    $('#fsP').onclick = () => { setProf({fs:Math.min(30, S.prof.fs + 1)}); render(); };
    $('#thT').onclick = () => { setTheme(theme === 'light' ? 'dark' : 'light'); render(); };
    V.querySelectorAll('[data-lay]').forEach(x => x.onclick = () => { setProf({lay:x.dataset.lay}); render(); });
    V.querySelectorAll('[data-ff]').forEach(x => x.onclick = () => { setProf({ff:x.dataset.ff}); render(); });
    V.querySelectorAll('[data-wj]').forEach(x => x.onclick = () => { setProf({red:x.dataset.wj === '1'}); render(); });
    V.querySelectorAll('[data-hd]').forEach(x => x.onclick = () => { setProf({heads:x.dataset.hd === '1'}); render(); });
  }
  const step = d => { let nb = b, nc = c + d; if(nc < 1){ nb = b - 1; if(nb < 1) return; nc = B[nb-1].length; } else if(nc > B[b-1].length){ nb = b + 1; if(nb > 66) return; nc = 1; } ttsStop(); state.sel = null; state.pick = state.vmenu = state.ropt = false; setProf({last:{b:nb, c:nc}}); render(); window.scrollTo(0, 0); };
  $('#prv').onclick = () => step(-1); $('#nxt').onclick = () => step(1);
  $('#mCom').onclick = () => openComment(b, c, state.sel && state.sel.startsWith(b + '-' + c + '-') ? pv(state.sel)[2] : 0);
  if(b === 1 && c === 1) $('#prv').hidden = true; if(b === 66 && c === B[65].length) $('#nxt').hidden = true;
  $('#mRead').onclick = () => { const r = Object.assign({}, S.prof.read); if(r[b + '-' + c]) delete r[b + '-' + c]; else r[b + '-' + c] = 1; setProf({read:r}, true); toast(r[b + '-' + c] ? 'Capítulo marcado como leído' : 'Marca quitada'); render(); };
  V.querySelectorAll('.text .v[data-id]').forEach(s => s.onclick = () => selectVerse(s.dataset.id));
  V.querySelectorAll('[data-book]').forEach(x => x.onclick = () => { state.showBooks = false; state.pick = false; setProf({last:{b:+x.dataset.book, c:1}}); render(); });
  vbar();
}
function setTheme(t){ document.documentElement.dataset.theme = t; try{ localStorage.setItem('bb.theme', t); }catch(e){} }
try{ setTheme(localStorage.getItem('bb.theme') || 'dark'); }catch(e){ setTheme('dark'); }
function selectVerse(id){
  state.sel = state.sel === id ? null : id;
  document.querySelectorAll('.text .v.sel').forEach(x => x.classList.remove('sel'));
  const el = state.sel ? document.querySelector(`.text .v[data-id="${id}"]`) : null;
  if(el) el.classList.add('sel');
  vbar();
  if(el){ const r = el.getBoundingClientRect(), bar = $('#vbar'); if(bar && r.bottom > bar.getBoundingClientRect().top - 10) window.scrollBy({top:r.bottom - bar.getBoundingClientRect().top + 40, behavior:'smooth'}); }
}
function vbar(){
  let bar = $('#vbar');
  if(route !== 'biblia' || !state.sel){ if(bar) bar.remove(); return; }
  if(!bar){ bar = document.createElement('div'); bar.id = 'vbar'; document.body.appendChild(bar); }
  const id = state.sel, [b, c, v] = pv(id), bm = !!S.bookmarks[id], ot = b <= OT;
  bar.innerHTML = `<div class="vb-h"><b>${esc(refName(b, c, v))}</b><button class="icb" id="vbX" aria-label="Quitar selección">${ic('cerrar')}</button></div>
   <div class="vb-a">
    <button data-a="aud">${ic(TTS.on ? 'stop' : 'audio')}<span>${TTS.on ? 'Detener' : 'Audio'}</span></button>
    <button data-a="nota">${ic('notas')}<span>Nota</span></button>
    <button data-a="bm" class="${bm ? 'on' : ''}">${ic('marcador')}<span>${bm ? 'Marcado' : 'Marcar'}</span></button>
    <button data-a="sh">${ic('compartir')}<span>Compartir</span></button>
    <button data-a="orig">${ic('strong')}<span>${ot ? 'Hebreo' : 'Griego'}</span></button>
    <button data-a="mas">${ic('mas')}<span>Más</span></button>
   </div>`;
  $('#vbX').onclick = () => selectVerse(id);
  bar.querySelectorAll('[data-a]').forEach(x => x.onclick = () => {
    const a = x.dataset.a, t = verseText(id), ref = refName(b, c, v);
    if(a === 'aud'){ if(TTS.on) ttsStop(); else ttsPlay([[id, t]]); }
    else if(a === 'nota' || a === 'mas') verseMenu(id, a === 'nota');
    else if(a === 'bm'){ if(S.bookmarks[id]){ del('bookmarks', id); toast('Marcador quitado'); } else { put('bookmarks', id, {ref:id, t:now()}); toast('Marcador agregado'); } const el = document.querySelector(`.text .v[data-id="${id}"]`); if(el) el.outerHTML = verseSpan(b, c, v, t); const n = document.querySelector(`.text .v[data-id="${id}"]`); if(n) n.onclick = () => selectVerse(id); vbar(); }
    else if(a === 'sh'){ const txt = `«${t}» ${ref} (${curVer().abbr})`; if(navigator.share) navigator.share({text:txt}).catch(() => {}); else copyText(txt); }
    else if(a === 'orig') openOrig(id);
  });
}
/* ---- Lectura en voz alta ---- */
const TTS = {on:false, q:[], i:0};
function ttsVoice(){ const vs = speechSynthesis.getVoices(); return vs.find(v => /^es(-|_)(MX|US|419)/i.test(v.lang)) || vs.find(v => /^es/i.test(v.lang)) || null; }
function ttsPlay(list){
  if(!('speechSynthesis' in window)){ toast('Este navegador no puede leer en voz alta'); return; }
  speechSynthesis.cancel(); TTS.on = true; TTS.q = list; TTS.i = 0; ttsNext(); if(route === 'biblia'){ const r = $('#rAud'); if(r){ r.innerHTML = ic('stop'); r.classList.add('on'); } vbar(); }
}
function ttsNext(){
  document.querySelectorAll('.v.reading').forEach(x => x.classList.remove('reading'));
  if(!TTS.on || TTS.i >= TTS.q.length){ ttsStop(); return; }
  const [id, t] = TTS.q[TTS.i++], el = document.querySelector(`.text .v[data-id="${id}"]`);
  if(el){ el.classList.add('reading'); if(TTS.q.length > 1) el.scrollIntoView({block:'center', behavior:'smooth'}); }
  const u = new SpeechSynthesisUtterance(t), vo = ttsVoice(); u.lang = vo ? vo.lang : 'es-ES'; if(vo) u.voice = vo; u.rate = .95;
  u.onend = ttsNext; u.onerror = () => ttsStop();
  speechSynthesis.speak(u);
}
function ttsStop(){
  const was = TTS.on; TTS.on = false; TTS.q = [];
  try{ speechSynthesis.cancel(); }catch(e){}
  document.querySelectorAll('.v.reading').forEach(x => x.classList.remove('reading'));
  if(was && route === 'biblia'){ const r = $('#rAud'); if(r){ r.innerHTML = ic('audio'); r.classList.remove('on'); } vbar(); }
}
window.addEventListener('hashchange', () => { ttsStop(); vbar(); });
/* ---- Texto original (hebreo / griego) ---- */
const ORIG = {}, ORIGL = {};
function loadOrig(b){
  if(ORIG[b]) return Promise.resolve(ORIG[b]);
  if(!ORIGL[b]) ORIGL[b] = fetch('data/orig/' + b + '.json').then(r => r.json()).then(d => ORIG[b] = d).catch(() => { delete ORIGL[b]; return null; });
  return ORIGL[b];
}
async function openOrig(id, tab){
  const [b, c, v] = pv(id), ot = b <= OT, ref = refName(b, c, v);
  tab = tab || 'orig';
  sheet(`<div class="ohead"><h3>${esc(ref)}</h3><button class="icb" id="shX" aria-label="Cerrar">${ic('cerrar')}</button></div>
   <div class="tabs"><button data-ot="orig" class="${tab === 'orig' ? 'on' : ''}">${ot ? 'Hebreo' : 'Griego'}</button><button data-ot="tr" class="${tab === 'tr' ? 'on' : ''}">Traducción</button></div>
   <div id="oBody"><p class="mute">Cargando el texto ${ot ? 'hebreo' : 'griego'}…</p></div>`);
  $('#sheet').querySelectorAll('[data-ot]').forEach(x => x.onclick = () => openOrig(id, x.dataset.ot));
  const body = $('#oBody');
  if(tab === 'tr'){
    const vs = Object.values(VERS).filter(x => x.data && x.data[b-1] && x.data[b-1][c-1]);
    body.innerHTML = vs.map(x => `<div class="item"><span class="pill">${esc(x.abbr)}</span><p style="font-family:var(--read);margin:6px 0 0">${esc(x.data[b-1][c-1][v-1] || '')}</p></div>`).join('');
    return;
  }
  const [d] = await Promise.all([loadOrig(b), ensureStrong(ot ? 'H' : 'G')]);
  if(!$('#oBody')) return;
  const ws = d && d[c-1] && d[c-1][v-1];
  if(!ws || !ws.length){ body.innerHTML = '<p class="mute">No hay texto original para este versículo (la numeración puede variar).</p>'; return; }
  const draw = es => {
    if(!$('#oBody')) return;
    const sd = STR[ot ? 'H' : 'G'] || {};
    const seen = new Set(), an = ws.filter(w => w[2] && !seen.has(w[2]) && seen.add(w[2]));
    body.innerHTML = `<div class="ilin" dir="${ot ? 'rtl' : 'ltr'}">${ws.map((w, i) => `<div class="iw"><span class="ow" lang="${ot ? 'he' : 'el'}">${esc(w[0])}</span><span class="tlit" dir="ltr">${esc(ot ? w[1].toLowerCase() : w[1])}</span><span class="gl" dir="ltr">${esc((es && es[i]) || w[3])}</span>${w[2] ? `<a href="#" class="sn" data-sn="${w[2]}" dir="ltr">${w[2]}</a>` : ''}</div>`).join('')}</div>
     ${es ? '' : `<p class="mute small">${ot ? 'Glosas en inglés. ' + (TRG.busy ? 'Traduciendo al español…' : '') : ''}</p>`}
     <h3 style="margin-top:16px">Análisis Strong</h3>
     <div class="anl">${an.map(w => { const e = sd[w[2]]; return `<a href="#" data-sn="${w[2]}"><b>${w[2]}</b><span lang="${ot ? 'he' : 'el'}" class="lem">${esc(e ? e.l : w[0])}</span><span class="mute">${esc(e ? e.t : w[1])}</span><span>${esc((TR[w[2]] && TR[w[2]].def ? TR[w[2]].def.split(/[.;]/)[0] : (e ? e.k : w[3])).slice(0, 90))}</span></a>`; }).join('')}</div>
     <p class="mute small" style="margin-top:14px">${ot ? 'Texto hebreo de Leningrado' : 'Texto griego del Textus Receptus (base de la Reina-Valera)'} con análisis de palabras: STEPBible.org (${ot ? 'TAHOT' : 'TAGNT'}), CC BY 4.0. ${ot ? 'Las glosas en español son traducción automática.' : 'Glosas en español de STEPBible.'} Toca un número Strong para ver su definición.</p>`;
    bindStrong(body);
  };
  if(!ot){ draw(ws.map(w => w[4] || w[3])); return; }
  const cached = await getGloss(id);
  if(cached && cached.length === ws.length){ draw(cached); return; }
  draw(null);
  const es = await transGloss(id, ws);
  if(es && $('#oBody')) draw(es);
}
const TRG = {busy:false};
async function getGloss(id){
  try{ const t = localStorage.getItem('bb.ig.' + id); if(t) return JSON.parse(t); }catch(e){}
  try{ const db = await (window.claude && window.claude.use ? window.claude.use('db') : null); if(db){ const sn = await db.doc('interlineal/' + id).get(); if(sn.exists){ const g = sn.data().es; try{ localStorage.setItem('bb.ig.' + id, JSON.stringify(g)); }catch(e){} return g; } } }catch(e){}
  return null;
}
async function transGloss(id, ws){
  const sample = await getSample(); if(!sample) return null;
  TRG.busy = true;
  try{
    const src = ws.map(w => w[3]);
    const res = await sample(`Traduce al español cada glosa de este análisis palabra por palabra del hebreo bíblico (${refName(...pv(id))}). Son traducciones literales de una sola palabra hebrea cada una. Mantén el orden y la brevedad, sin explicar. Traduce "<obj.>" como "(objeto)". Usa el vocabulario de la Reina-Valera (por ejemplo LORD = Jehová, God = Dios). Responde solo con un arreglo JSON de ${src.length} cadenas.\n\n${JSON.stringify(src)}`, {modelTier:'quick'});
    const m = (res.text || '').match(/\[[\s\S]*\]/); const es = m ? JSON.parse(m[0]) : null;
    if(!Array.isArray(es) || es.length !== src.length) return null;
    const g = es.map(x => String(x).slice(0, 60));
    try{ localStorage.setItem('bb.ig.' + id, JSON.stringify(g)); }catch(e){}
    try{ const db = await window.claude.use('db'); if(db) await db.doc('interlineal/' + id).set({es:g, auto:true, t:now()}); }catch(e){}
    return g;
  }catch(e){ return null; } finally { TRG.busy = false; }
}
function booksIndex(){
  const B = BIBLE();
  const grp = (from, to, t) => `<h3>${t}</h3><div class="grid">${BOOKS.slice(from, to).map(([n], i) => `<button data-book="${from+i+1}">${n} <span class="mute small">${B[from+i] && B[from+i].length ? B[from+i].length + ' cap.' : 'pendiente'}</span></button>`).join('')}</div>`;
  return `<div class="books card" style="margin-top:12px">${grp(0, OT, 'Antiguo Testamento')}${grp(OT, 66, 'Nuevo Testamento')}<p class="mute small" style="margin-top:12px">Disponibilidad según la versión ${esc(curVer().abbr)}.</p></div>`;
}
function verseSpan(b, c, v, t){
  const id = vid(b, c, v), h = S.highlights[id], bm = S.bookmarks[id], nt = Object.values(S.notes).some(n => n.ref === id);
  return `<span class="v ${h ? 'h' + h.color : ''} ${state.sel === id ? 'sel' : ''}" id="v${v}" data-id="${id}" tabindex="0"><sup>${v}</sup>${vtxt(b, c, v, t)}${bm ? '<span class="mk" title="Marcador">◆</span>' : ''}${nt ? '<span class="mk" title="Tiene nota">✎</span>' : ''}</span>`;
}
{ let ly = 0; addEventListener('scroll', () => { const y = scrollY; if(Math.abs(y - ly) < 8) return; document.body.classList.toggle('hidetop', y > ly && y > 120); ly = y; }, {passive:true}); }
document.addEventListener('keydown', e => { if(e.key === 'Enter' && e.target.classList && e.target.classList.contains('v') && e.target.dataset.id) selectVerse(e.target.dataset.id); });
function verseMenu(id, focusNote){
  const [b, c, v] = pv(id), t = verseText(id), ref = refName(b, c, v);
  const notes = Object.entries(S.notes).filter(([, n]) => n.ref === id);
  sheet(`<h3>${esc(ref)}</h3><p style="font-family:var(--read)">${esc(t)}</p>
   <div class="row"><button class="pri" id="mBm">${S.bookmarks[id] ? 'Quitar marcador' : 'Agregar marcador'}</button><button id="mCp">Copiar versículo</button><button id="mAs">Preguntar al asistente</button><button id="mCm">Comentario bíblico</button></div>
   <label>Resaltar</label><div class="row">${[1,2,3].map(k => `<button class="sw" style="background:var(--h${k})" data-h="${k}" aria-label="Color ${k}"></button>`).join('')}<button data-h="0">Quitar</button></div>
   <label for="nTxt">Nueva nota</label><textarea id="nTxt" placeholder="Observación, pregunta, aplicación…"></textarea>
   <label for="nTags">Etiquetas (separadas por coma)</label><input id="nTags" placeholder="doctrina, predicación">
   <div class="row" style="margin-top:10px"><button class="pri" id="nSave">Guardar nota</button><button id="shX">Cerrar</button></div>
   ${(() => { const pe = (VPE[id] || []).slice(0, 10); return pe.length ? '<h3 style="margin-top:18px">Personajes en este versículo</h3><div class="row">' + pe.map(i => `<button data-pe="${i}">${esc(PE[i].n)}</button>`).join('') + '</div>' : ''; })()}
   ${(() => { const pl = (VPL[id] || []).slice(0, 8); return pl.length ? '<h3 style="margin-top:18px">Lugares en este versículo</h3><div class="row">' + pl.map(i => `<button data-pl="${i}">${esc(PL[i].n)}</button>`).join('') + '</div>' : ''; })()}
   ${(() => { const dw = dictFind(t); return dw.length ? '<h3 style="margin-top:18px">Palabras de este versículo</h3><div class="list">' + dw.map(dictCard).join('') + '</div>' : ''; })()}
   ${notes.length ? '<h3 style="margin-top:18px">Notas de este versículo</h3>' + notes.map(([, n]) => `<div class="note" style="margin-bottom:8px">${esc(n.text)}</div>`).join('') : ''}`);
  $('#sheet').querySelectorAll('[data-pe]').forEach(b => b.onclick = () => { closeSheet(); state.pe = +b.dataset.pe; go('personajes'); });
  $('#sheet').querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { closeSheet(); state.pl = +b.dataset.pl; go('atlas'); });
  bindStrong($('#sheet')); $('#sheet').querySelectorAll('[data-ref]').forEach(a => a.onclick = e => { e.preventDefault(); closeSheet(); const [b2, c2, v2] = pv(a.dataset.ref); openPassage(b2, c2, v2); });
  $('#mBm').onclick = () => { if(S.bookmarks[id]) del('bookmarks', id); else put('bookmarks', id, {ref:id, t:now()}); closeSheet(); render(); };
  $('#mCp').onclick = () => copyText(`«${t}» ${ref} (${curVer().abbr})`);
  $('#mCm').onclick = () => { closeSheet(); openComment(b, c, v); };
  $('#mAs').onclick = () => { closeSheet(); state.prefill = `Explica ${ref} en su contexto.`; go('asistente'); };
  document.querySelectorAll('#sheet [data-h]').forEach(x => x.onclick = () => { const k = +x.dataset.h; if(k) put('highlights', id, {ref:id, color:k, t:now()}); else del('highlights', id); closeSheet(); render(); });
  if(focusNote) setTimeout(() => { const n = $('#nTxt'); if(n){ n.scrollIntoView({block:'center'}); n.focus(); } }, 50);
  $('#nSave').onclick = () => { const tx = $('#nTxt').value.trim(); if(!tx){ toast('Escribe la nota'); return; } put('notes', uid(), {ref:id, text:tx, tags:tagList($('#nTags').value), t:now(), u:now()}); closeSheet(); toast('Nota guardada'); render(); };
}
const tagList = s => s.split(',').map(x => x.trim()).filter(Boolean).slice(0, 12);

/* ---- Búsqueda ---- */
function vSearch(V){
  const o = state.sopt;
  V.innerHTML = `<section class="band"><div class="wrap">
   <h1>Búsqueda y concordancia</h1>
   <p class="mute">Busca en ${esc(curVer().name)}. Escribe una referencia (Hch 2:38) para abrirla, o una palabra o frase para ver todas sus apariciones.</p>
   <form id="sF" class="row" style="margin:14px 0"><input id="sQ" class="grow" type="search" value="${esc(state.sq)}" placeholder="Ej. gracia, «nombre de Jesús», Juan 3:16" aria-label="Texto a buscar"><button class="pri">Buscar</button></form>
   <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:8px">
     <select id="sM" aria-label="Modo"><option value="all">Todas las palabras</option><option value="exact">Frase exacta</option><option value="word">Palabra completa</option><option value="any">Cualquier palabra</option></select>
     <select id="sT" aria-label="Testamento"><option value="">Toda la versión</option><option value="ot">Antiguo Testamento</option><option value="nt">Nuevo Testamento</option></select>
     <select id="sB" aria-label="Libro"><option value="">Todos los libros</option>${BOOKS.map(([n], i) => `<option value="${i+1}">${n}</option>`).join('')}</select>
     <label class="row" style="margin:0;font-weight:400"><input type="checkbox" id="sA" style="width:22px;min-height:22px" ${o.acc ? 'checked' : ''}> Ignorar acentos</label>
   </div>
   <div id="sOut" style="margin-top:20px"></div>
  </div></section>`;
  $('#sM').value = o.mode; $('#sT').value = o.test; $('#sB').value = o.book;
  const upd = () => { o.mode = $('#sM').value; o.test = $('#sT').value; o.book = $('#sB').value; o.acc = $('#sA').checked; };
  ['#sM','#sT','#sB','#sA'].forEach(s => $(s).onchange = () => { upd(); if(state.sq) runSearch(); });
  $('#sF').onsubmit = e => { e.preventDefault(); state.sq = $('#sQ').value.trim(); upd(); const r = parseRef(state.sq); if(r){ openPassage(r.b, r.c, r.v); return; } runSearch(); };
  if(state.sres) paintResults();
}
function runSearch(){
  const q = state.sq.replace(/[«»"]/g, '').trim(); const o = state.sopt; state.slimit = 150;
  if(!q){ state.sres = null; return; }
  const F = flat(curVer());
  const qn = o.acc ? norm(q) : q.toLowerCase();
  const words = qn.split(/\s+/).filter(Boolean);
  const escR = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const wb = w => new RegExp('(^|[^\\p{L}])' + escR(w) + '(?=$|[^\\p{L}])', 'u');
  const wre = o.mode === 'word' ? words.map(wb) : null;
  const res = [];
  for(const r of F){
    if(o.test === 'ot' && r[0] > OT) continue; if(o.test === 'nt' && r[0] <= OT) continue; if(o.book && r[0] !== +o.book) continue;
    const t = o.acc ? r[4] : r[3].toLowerCase();
    let ok;
    if(o.mode === 'exact') ok = t.includes(qn);
    else if(o.mode === 'any') ok = words.some(w => t.includes(w));
    else if(o.mode === 'word') ok = wre.every(re => re.test(t));
    else ok = words.every(w => t.includes(w));
    if(ok) res.push(r);
  }
  state.sres = {q, words: o.mode === 'exact' ? [qn] : words, res};
  if(route === 'buscar') paintResults();
}
function hl(text, words, acc){
  // resalta sin romper el escape: trabaja sobre el texto normalizado con la misma longitud
  const base = acc ? norm(text) : text.toLowerCase();
  if(base.length !== text.length) return esc(text);
  const marks = new Array(text.length).fill(false);
  words.forEach(w => { if(!w) return; let i = 0; while((i = base.indexOf(w, i)) !== -1){ for(let k = i; k < i + w.length; k++) marks[k] = true; i += w.length; } });
  let out = '', on = false;
  for(let i = 0; i < text.length; i++){ if(marks[i] !== on){ out += on ? '</mark>' : '<mark>'; on = marks[i]; } out += esc(text[i]); }
  return out + (on ? '</mark>' : '');
}
function paintResults(){
  const box = $('#sOut'); if(!box || !state.sres) return;
  const {res, words, q} = state.sres;
  const byBook = {}; res.forEach(r => byBook[r[0]] = (byBook[r[0]] || 0) + 1);
  const top = Object.entries(byBook).sort((a, z) => z[1] - a[1]).slice(0, 8), max = top.length ? top[0][1] : 1;
  const verseCount = flat(curVer()).length;
  const dm = dictFind(q);
  box.innerHTML = (dm.length ? `<div class="list" style="margin-bottom:18px">${dm.map(dictCard).join('')}</div>` : '') + `<h2>${res.length.toLocaleString('es')} versículo${res.length === 1 ? '' : 's'} con «${esc(q)}»</h2>
   <p class="mute small">Total real en ${esc(curVer().abbr)} (${verseCount.toLocaleString('es')} versículos cargados).</p>
   ${top.length > 1 ? `<div class="card" style="margin:12px 0"><b>Dónde aparece más</b>${top.map(([bk, n]) => `<div class="row" style="flex-wrap:nowrap;margin-top:6px"><span style="width:120px;flex:none" class="small">${BOOKS[bk-1][0]}</span><div style="flex:1;background:var(--line);border-radius:99px;height:12px"><div style="width:${n / max * 100}%;background:var(--gold);height:100%;border-radius:99px"></div></div><span class="small" style="width:44px;text-align:right">${n}</span></div>`).join('')}</div>` : ''}
   ${res.slice(0, state.slimit).map(r => `<div class="res"><a href="#" data-ref="${vid(r[0], r[1], r[2])}">${esc(refName(r[0], r[1], r[2]))}</a> <span>${hl(r[3], words, state.sopt.acc)}</span></div>`).join('')}
   ${res.length > state.slimit ? `<button id="sMore" style="margin-top:12px">Mostrar más (${res.length - state.slimit} restantes)</button>` : ''}`;
  bindRefs(box); bindStrong(box);
  const m = $('#sMore'); if(m) m.onclick = () => { state.slimit += 300; paintResults(); };
}

/* ---- Estudios ---- */
function expandRef(s){ const r = parseRef(s); if(!r) return null; const out = []; for(let v = r.v || 1; v <= (r.v2 || r.v || 1); v++) out.push(v); return {r, vs:out}; }
function vStudies(V){
  const st = STUDIES.find(x => x.id === state.study);
  if(!st){
    V.innerHTML = `<section class="band"><div class="wrap">
     <h1>Estudios doctrinales</h1>
     <p class="prose">Orientación pentecostal apostólica unicitaria. Cada estudio separa el texto bíblico, la observación, la interpretación doctrinal, otras interpretaciones y la aplicación.</p>
     <p class="note prose">${DISCLAIMER}</p>
     <div class="grid" style="margin-top:20px">${STUDIES.slice().sort((x, y) => STUDY_CATS.indexOf(x.cat) - STUDY_CATS.indexOf(y.cat)).map(s => `<a class="card" href="#" data-st="${s.id}" style="text-decoration:none;color:inherit"><span class="pill">${esc(s.cat)}</span><h3 style="margin-top:10px">${esc(s.title)}</h3><span class="mute small">${s.secs ? s.secs.length + ' temas · ' : ''}${s.refs.length} pasajes base</span></a>`).join('')}</div>
     <h3 style="margin-top:30px">Categorías de la biblioteca</h3>
     <div class="row">${STUDY_CATS.map(cn => { const n = STUDIES.filter(s => s.cat === cn).length; return `<span class="pill ${n ? 'ok' : ''}">${esc(cn)} · ${n ? n + (n > 1 ? ' estudios' : ' estudio') : 'en preparación'}</span>`; }).join('')}</div>
    </div></section>`;
    V.querySelectorAll('[data-st]').forEach(a => a.onclick = e => { e.preventDefault(); state.study = a.dataset.st; render(); window.scrollTo(0, 0); });
    return;
  }
  const passages = st.refs.map(s => { const x = expandRef(s); if(!x) return ''; const {r, vs} = x; return `<blockquote><a href="#" data-ref="${vid(r.b, r.c, r.v || 1)}">${esc(refName(r.b, r.c, r.v, r.v2))}</a>${vs.map(v => `<sup class="mute">${v}</sup> ${esc(BIBLE()[r.b-1][r.c-1][v-1] || '')}`).join(' ')}</blockquote>`; }).join('');
  V.innerHTML = `<section class="band"><div class="wrap study prose">
   <button class="ghost" id="stBack">← Todos los estudios</button>
   <span class="pill" style="margin-left:6px">${esc(st.cat)}</span>
   <h1 style="margin-top:12px">${esc(st.title)}</h1>
   <p class="note">${DISCLAIMER}</p>
   <section><h3>Objetivo</h3><p>${esc(st.obj)}</p></section>
   <section><h3>Pasajes base</h3><span class="tag">Texto bíblico · ${esc(curVer().name)}</span>${passages}</section>
   <section><h3>Contexto</h3><span class="tag">Contexto literario e histórico</span><p>${esc(st.ctx)}</p></section>
   <section><h3>Observaciones del texto</h3><span class="tag">Lo que el texto dice</span><p>${esc(st.obs)}</p></section>
   ${st.secs ? `<section><h3>Enseñanza</h3>${st.svg ? TABSVG : ''}${st.secs.map(([h, t]) => `<h4 class="sth">${esc(h)}</h4><p>${esc(t)}</p>`).join('')}</section>` : ''}
   <section><h3>Interpretación doctrinal</h3><span class="tag">Postura pentecostal apostólica unicitaria</span><p>${esc(st.doc)}</p></section>
   <section><h3>Otras interpretaciones</h3><span class="tag">Para comparación, no es la postura de este estudio</span><p>${esc(st.alt)}</p></section>
   <section><h3>Aplicación pastoral</h3><p>${esc(st.app)}</p></section>
   ${st.vida ? `<section class="vida"><h3>Para aplicar a mi vida</h3><ul>${st.vida.map(v => `<li>${esc(v)}</li>`).join('')}</ul></section>` : ''}
   ${st.memo ? (() => { const x = expandRef(st.memo); return x ? `<section><h3>Versículo para memorizar</h3><blockquote class="memo"><q>${esc(x.vs.map(v => BIBLE()[x.r.b-1][x.r.c-1][v-1] || '').join(' '))}</q><a href="#" data-ref="${vid(x.r.b, x.r.c, x.r.v || 1)}">${esc(refName(x.r.b, x.r.c, x.r.v, x.r.v2))}</a></blockquote></section>` : ''; })() : ''}
   <section><h3>Preguntas para profundizar</h3><ol>${st.q.map(q => `<li>${esc(q)}</li>`).join('')}</ol></section>
   <section><h3>Fuentes</h3><p>Texto bíblico: ${esc(curVer().name)} (${esc(curVer().lic)}). </p>${STUDY_BIB[st.id] ? `<p><b>Para profundizar</b> (obras pentecostales apostólicas; consúltalas directamente, aquí no se copia su contenido):</p><ul>${STUDY_BIB[st.id].map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</section>
   <div class="row"><button class="pri" id="stNote">Escribir nota sobre este estudio</button><button id="stAsk">Preguntar al asistente</button></div>
  </div></section>`;
  $('#stBack').onclick = () => { state.study = null; render(); };
  $('#stNote').onclick = () => noteEditor(null, {ref:'', text:'Estudio: ' + st.title + '\n\n', tags:['estudio']});
  $('#stAsk').onclick = () => { state.prefill = `Sobre el estudio «${st.title}»: `; go('asistente'); };
  bindRefs(V);
}

/* ---- Notas y marcadores ---- */
function vNotes(V){
  const tab = state.ntab, q = norm(state.nq);
  const notes = Object.entries(S.notes).filter(([, n]) => !q || norm(n.text + ' ' + (n.tags || []).join(' ') + (n.ref ? ' ' + refName(...pv(n.ref)) : '')).includes(q)).sort((a, z) => z[1].u - a[1].u);
  const bms = Object.entries(S.bookmarks).sort((a, z) => z[1].t - a[1].t);
  const hls = Object.entries(S.highlights).sort((a, z) => z[1].t - a[1].t);
  V.innerHTML = `<section class="band"><div class="wrap">
   <h1>Notas y marcadores</h1>
   <div class="row"><button class="pri" id="nNew">Nueva nota</button><button id="nExp">Exportar (Markdown)</button><button id="nExpJ">Copia de seguridad (JSON)</button><button id="nImp">Importar copia</button><input type="file" id="nFile" accept=".json,application/json" hidden></div>
   <div class="tabs" role="tablist">${[['notes','Notas', notes.length],['bookmarks','Marcadores', bms.length],['highlights','Resaltados', hls.length]].map(([k, l, n]) => `<button role="tab" data-tab="${k}" class="${tab === k ? 'on' : ''}" aria-selected="${tab === k}">${l} (${n})</button>`).join('')}</div>
   ${tab === 'notes' ? `<input id="nQ" type="search" placeholder="Buscar en notas, etiquetas o referencias" value="${esc(state.nq)}" aria-label="Buscar notas" style="margin-bottom:12px"><div class="list" id="nList">${notes.map(([id, n]) => noteItem(id, n)).join('') || '<p class="mute">No hay notas' + (q ? ' que coincidan.' : '. Toca un versículo en la Biblia o crea una nota general.') + '</p>'}</div>` : ''}
   ${tab === 'bookmarks' ? '<div class="list">' + (bms.map(([id]) => verseItem(id).replace('</div>', `<button class="ghost" data-rm="bookmarks:${id}">Quitar</button></div>`)).join('') || '<p class="mute">Sin marcadores.</p>') + '</div>' : ''}
   ${tab === 'highlights' ? '<div class="list">' + (hls.map(([id, h]) => verseItem(id).replace('<q>', `<q class="v h${h.color}" style="color:inherit">`).replace('</div>', `<button class="ghost" data-rm="highlights:${id}">Quitar</button></div>`)).join('') || '<p class="mute">Sin resaltados.</p>') + '</div>' : ''}
  </div></section>`;
  V.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { state.ntab = b.dataset.tab; render(); });
  const nq = $('#nQ'); if(nq) nq.oninput = () => { state.nq = nq.value; const qq = norm(nq.value); $('#nList').innerHTML = Object.entries(S.notes).filter(([, n]) => !qq || norm(n.text + ' ' + (n.tags || []).join(' ') + (n.ref ? ' ' + refName(...pv(n.ref)) : '')).includes(qq)).sort((a, z) => z[1].u - a[1].u).map(([id, n]) => noteItem(id, n)).join('') || '<p class="mute">No hay notas que coincidan.</p>'; bindNoteBtns(V); };
  $('#nNew').onclick = () => noteEditor(null, {ref:'', text:'', tags:[]});
  $('#nExp').onclick = () => offerFile('notas-biblioteca-biblica.md', notesMd());
  $('#nExpJ').onclick = () => offerFile('respaldo-biblioteca-biblica.json', JSON.stringify({app:'Biblioteca Bíblica', fecha:new Date().toLocaleString('es'), notes:S.notes, bookmarks:S.bookmarks, highlights:S.highlights, sermons:S.sermons}, null, 1));
  $('#nImp').onclick = () => $('#nFile').click();
  $('#nFile').onchange = e => importBackup(e.target.files[0]);
  V.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.rm.split(':'); del(k, id); render(); });
  bindNoteBtns(V); bindRefs(V);
}
function bindNoteBtns(V){
  V.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => noteEditor(b.dataset.edit, S.notes[b.dataset.edit]));
  V.querySelectorAll('[data-del]').forEach(b => b.onclick = () => confirmBox('¿Borrar esta nota?', () => { del('notes', b.dataset.del); render(); }, 'Borrar'));
  bindRefs(V);
}
function noteEditor(id, n){
  sheet(`<h3>${id ? 'Editar nota' : 'Nueva nota'}</h3>
   <label for="eRef">Versículo (opcional)</label><input id="eRef" value="${n.ref ? esc(refName(...pv(n.ref))) : ''}" placeholder="Ej. Hechos 2:38">
   <label for="eTxt">Nota</label><textarea id="eTxt" rows="8">${esc(n.text)}</textarea>
   <label for="eTags">Etiquetas</label><input id="eTags" value="${esc((n.tags || []).join(', '))}">
   <div class="row" style="margin-top:12px"><button class="pri" id="eSave">Guardar</button><button id="shX">Cancelar</button></div>`);
  $('#eSave').onclick = () => {
    const rs = $('#eRef').value.trim(); let ref = '';
    if(rs){ const r = parseRef(rs); if(!r || !r.v){ toast('Referencia no válida: usa Libro capítulo:versículo'); return; } ref = vid(r.b, r.c, r.v); }
    const tx = $('#eTxt').value.trim(); if(!tx){ toast('La nota está vacía'); return; }
    put('notes', id || uid(), {ref, text:tx, tags:tagList($('#eTags').value), t:n.t || now(), u:now()}); closeSheet(); toast('Nota guardada'); render();
  };
}
function notesMd(){
  const L = ['# Notas — Biblioteca Bíblica', '', 'Exportado: ' + new Date().toLocaleString('es'), ''];
  Object.values(S.notes).sort((a, z) => z.u - a.u).forEach(n => { L.push('## ' + (n.ref ? refName(...pv(n.ref)) : 'Nota general') + ' — ' + fmtDate(n.u)); if(n.ref) L.push('> ' + verseText(n.ref)); L.push('', n.text); if(n.tags && n.tags.length) L.push('', 'Etiquetas: ' + n.tags.join(', ')); L.push(''); });
  L.push('# Marcadores', ''); Object.keys(S.bookmarks).forEach(id => L.push('- ' + refName(...pv(id)) + ': ' + verseText(id)));
  return L.join('\n');
}
function importBackup(file){
  if(!file) return;
  const fr = new FileReader();
  fr.onload = () => {
    try{
      const o = JSON.parse(fr.result); let n = 0;
      KINDS.forEach(k => { if(o[k] && typeof o[k] === 'object') Object.entries(o[k]).forEach(([id, v]) => { if(v && typeof v === 'object' && /^[\w-]{1,80}$/.test(id)){ put(k, id, v); n++; } }); });
      toast(n + ' elementos importados'); render();
    }catch(e){ toast('El archivo no es una copia válida'); }
  };
  fr.readAsText(file);
}

/* ---- Predicaciones ---- */
let sermonT;
function vSermons(V){
  const list = Object.entries(S.sermons).sort((a, z) => z[1].u - a[1].u);
  if(state.sermon && !S.sermons[state.sermon]) state.sermon = null;
  if(!state.sermon && list.length) state.sermon = list[0][0];
  const s = state.sermon ? S.sermons[state.sermon] : null;
  const folders = [...new Set(list.map(([, x]) => x.folder).filter(Boolean))];
  V.innerHTML = `<section class="band"><div class="wrap">
   <div class="photo"><img src="img/predicaciones.jpg" alt="Congregación adorando con las manos levantadas"><div><b>Mis predicaciones</b><span>${list.length} guardada${list.length === 1 ? '' : 's'} · bosquejos con plantillas y citas bíblicas</span></div></div>
   <div class="row" style="margin-bottom:16px"><select id="tpl" style="width:auto" aria-label="Plantilla">${Object.entries(SERMON_TPL).map(([k, t]) => `<option value="${k}">Plantilla ${t.label.toLowerCase()}</option>`).join('')}</select><button class="pri" id="sNew">Nueva predicación</button></div>
   <div class="ed">
    <div class="slist"><input id="sFind" type="search" placeholder="Buscar predicaciones" aria-label="Buscar predicaciones" style="margin-bottom:8px">
     <div id="sItems">${sermonList(list, '')}</div>
     ${folders.length ? '<p class="mute small">Carpetas: ' + folders.map(esc).join(', ') + '</p>' : ''}</div>
    <div>${s ? sermonForm(s) : '<div class="card"><h3>Aún no hay predicaciones</h3><p class="mute">Elige una plantilla y crea la primera. Se guarda sola mientras escribes.</p></div>'}</div>
   </div>
  </div></section>`;
  $('#sNew').onclick = () => { const k = $('#tpl').value, id = uid(); put('sermons', id, {title:'Nueva predicación', type:k, base:'', obj:'', intro:'', points:SERMON_TPL[k].points, illus:'', refs:'', concl:'', call:'', tags:[], folder:'', t:now(), u:now()}); state.sermon = id; render(); setTimeout(() => { const t = $('#sTitle'); if(t){ t.focus(); t.select(); } }, 30); };
  $('#sFind').oninput = e => { $('#sItems').innerHTML = sermonList(list, norm(e.target.value)); bindSItems(); };
  bindSItems();
  if(s){
    const save = () => { const cur = S.sermons[state.sermon]; if(!cur) return; const o = Object.assign({}, cur, {title:$('#sTitle').value || 'Sin título', tags:tagList($('#sTags').value), folder:$('#sFolder').value.trim(), u:now()}); SFIELDS.forEach(([k]) => o[k] = $('#f_' + k).value); put('sermons', state.sermon, o); $('#sSaved').textContent = 'Guardado ' + new Date().toLocaleTimeString('es', {hour:'2-digit', minute:'2-digit'}); };
    V.querySelectorAll('.sf').forEach(el => el.oninput = () => { $('#sSaved').textContent = 'Guardando…'; clearTimeout(sermonT); sermonT = setTimeout(save, 1200); });
    $('#sSave').onclick = () => { clearTimeout(sermonT); save(); toast('Predicación guardada'); };
    $('#sDup').onclick = () => { clearTimeout(sermonT); save(); const id = uid(); put('sermons', id, Object.assign({}, S.sermons[state.sermon], {title:S.sermons[state.sermon].title + ' (copia)', t:now(), u:now()})); state.sermon = id; render(); };
    $('#sDel').onclick = () => confirmBox('¿Borrar esta predicación?', () => { del('sermons', state.sermon); state.sermon = null; render(); }, 'Borrar');
    $('#sMd').onclick = () => { clearTimeout(sermonT); save(); offerFile(slug(S.sermons[state.sermon].title) + '.md', sermonMd(S.sermons[state.sermon])); };
    $('#sIns').onclick = () => { const r = parseRef($('#f_base').value); if(!r){ toast('Escribe un texto base válido, ej. Hechos 2:38-39'); return; } const vs = []; for(let v = r.v || 1; v <= (r.v2 || r.v || BIBLE()[r.b-1][r.c-1].length); v++) vs.push(v + ' ' + BIBLE()[r.b-1][r.c-1][v-1]); const ta = $('#f_refs'); ta.value = (ta.value ? ta.value + '\n\n' : '') + refName(r.b, r.c, r.v, r.v2) + ' (' + curVer().abbr + ')\n' + vs.join('\n'); ta.dispatchEvent(new Event('input')); };
  }
}
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'predicacion';
function sermonList(list, q){
  const f = list.filter(([, x]) => !q || norm(x.title + ' ' + (x.tags || []).join(' ') + ' ' + x.base + ' ' + (x.folder || '')).includes(q));
  return f.map(([id, x]) => `<button data-sid="${id}" class="${id === state.sermon ? 'on' : ''}"><b>${esc(x.title)}</b><br><span class="mute small">${esc(x.base || SERMON_TPL[x.type] && SERMON_TPL[x.type].label || '')} · ${fmtDate(x.u)}</span></button>`).join('') || '<p class="mute small">Sin resultados.</p>';
}
function bindSItems(){ document.querySelectorAll('[data-sid]').forEach(b => b.onclick = () => { clearTimeout(sermonT); state.sermon = b.dataset.sid; render(); }); }
function sermonForm(s){
  return `<div class="card">
   <label for="sTitle">Título</label><input id="sTitle" class="sf" value="${esc(s.title)}">
   <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:10px">
    <div><label for="sTags">Etiquetas</label><input id="sTags" class="sf" value="${esc((s.tags || []).join(', '))}" placeholder="santidad, Hechos"></div>
    <div><label for="sFolder">Carpeta</label><input id="sFolder" class="sf" value="${esc(s.folder || '')}" placeholder="Serie de enero"></div>
   </div>
   ${SFIELDS.map(([k, l]) => `<label for="f_${k}">${l}</label>${k === 'base' ? `<div class="row"><input id="f_base" class="sf grow" value="${esc(s.base)}" placeholder="Ej. Hechos 2:36-39"><button id="sIns" type="button">Insertar texto en referencias</button></div>` : `<textarea id="f_${k}" class="sf" rows="${k === 'points' ? 9 : 4}">${esc(s[k] || '')}</textarea>`}`).join('')}
   <div class="row" style="margin-top:14px"><button class="pri" id="sSave">Guardar</button><button id="sMd">Exportar Markdown</button><button id="sDup">Duplicar</button><button class="ghost" id="sDel">Borrar</button><span class="mute small" id="sSaved">Guardado automático activado</span></div>
  </div>`;
}
function sermonMd(s){
  return ['# ' + s.title, '', ...SFIELDS.filter(([k]) => s[k]).flatMap(([k, l]) => ['## ' + l.replace(/ \(.*\)/, ''), '', s[k], '']), s.tags && s.tags.length ? 'Etiquetas: ' + s.tags.join(', ') : '', '', '— Biblioteca Bíblica · ' + fmtDate(s.u)].join('\n');
}

/* ---- Diccionario y Strong ---- */
let DICT = [], DIDX = {};
const STR = {G:null, H:null}, STRL = {};
function dictFind(text){
  const seen = new Set(), out = [];
  const ws = norm(text).match(/[a-zñ]+/g) || [];
  ws.forEach(w => { if(ws.length > 1 && (w === 'a' || w === 'mas')) return; (DIDX[w] || []).forEach(i => { if(!seen.has(i)){ seen.add(i); out.push(DICT[i]); } }); });
  return out.sort((a, z) => (a.a || 0) - (z.a || 0)).slice(0, 8);
}
function exRef(r){ const x = parseRef(r); return x ? `<a href="#" data-ref="${vid(x.b, x.c, x.v)}">${esc(refName(x.b, x.c, x.v))}</a>` : ''; }
function dictCard(e){
  return `<div class="item dict"><b class="dw">${esc(e.w)}</b> ${e.a ? '<span class="pill">Palabra antigua de la Reina-Valera</span>' : ''}
   <p style="margin:6px 0">${esc(e.d)}</p>
   ${e.o.length ? `<div class="row">${e.o.map(o => `<button class="orig" data-sn="${esc(o.n)}"><span class="lem" lang="${o.n[0] === 'G' ? 'el' : 'he'}">${esc(o.l)}</span> ${esc(o.t)} <span class="mute small">${o.n[0] === 'G' ? 'griego' : 'hebreo'} · Strong ${esc(o.n)}</span></button>`).join('')}</div>` : ''}
   ${e.x.length ? `<p class="small mute" style="margin:6px 0 0">Ejemplos: ${e.x.map(exRef).join(', ')}</p>` : ''}</div>`;
}
function bindStrong(root){ root.querySelectorAll('[data-sn]').forEach(b => b.onclick = e => { e.preventDefault(); closeSheet(); state.dtab = 'strong'; state.sn = b.dataset.sn; go('diccionario'); window.scrollTo(0, 0); }); }
function ensureStrong(k){
  if(STR[k]) return Promise.resolve(STR[k]);
  if(!STRL[k]) STRL[k] = fetch('data/strong-' + (k === 'G' ? 'greek' : 'hebrew') + '.json').then(r => r.json()).then(d => STR[k] = d).catch(() => { delete STRL[k]; return null; });
  return STRL[k];
}
const stripMarks = s => s.normalize('NFD').replace(/[̀-֑ͯ-ׇ]/g, '').toLowerCase();
async function strongSearch(q){
  q = q.trim(); if(!q) return [];
  const m = q.match(/^([gh])?\s*(\d{1,4})$/i);
  if(m){ const ks = m[1] ? [m[1].toUpperCase()] : ['G', 'H']; const out = []; for(const k of ks){ const d = await ensureStrong(k); if(d && d[k + +m[2]]) out.push(k + +m[2]); } return out; }
  const [G, H] = await Promise.all([ensureStrong('G'), ensureStrong('H')]);
  const res = [], qq = stripMarks(q), qn = norm(q);
  dictFind(q).forEach(e => e.o.forEach(o => res.push(o.n)));
  const re = new RegExp('(^|[^a-z])' + qn.replace(/[^a-z0-9 ]/g, '') + '($|[^a-z])');
  for(const [k, D] of [['G', G], ['H', H]]){ if(!D) continue;
    for(const n in D){ const e = D[n];
      if(stripMarks(e.l) === qq || norm(e.t).replace(/[^a-z]/g, '') === qn.replace(/[^a-z]/g, '') || re.test(e.k.toLowerCase())) res.push(n);
      if(res.length > 120) break; } }
  return [...new Set(res)].slice(0, 80);
}
function vDict(V){
  const tab = state.dtab || 'palabras';
  V.innerHTML = `<section class="band"><div class="wrap">
   <h1>Diccionario y Strong</h1>
   <div class="tabs" role="tablist">${[['palabras','Palabras'],['strong','Strong (griego y hebreo)']].map(([k, l]) => `<button role="tab" data-dt="${k}" class="${tab === k ? 'on' : ''}" aria-selected="${tab === k}">${l}</button>`).join('')}</div>
   <div id="dBody"></div></div></section>`;
  V.querySelectorAll('[data-dt]').forEach(b => b.onclick = () => { state.dtab = b.dataset.dt; render(); });
  if(tab === 'palabras') dictWords($('#dBody')); else strongView($('#dBody'));
}
function dictWords(box){
  box.innerHTML = `<p class="prose mute">${DICT.filter(e => !e.a).length} términos bíblicos con su palabra original en griego o hebreo, y ${DICT.filter(e => e.a).length} palabras antiguas de la Reina-Valera. Las definiciones en español son de esta aplicación; el griego y el hebreo vienen del diccionario de Strong (1890, dominio público).</p>
   <input id="dQ" type="search" placeholder="Filtrar: gracia, caridad, propiciación…" aria-label="Filtrar palabras" value="${esc(state.dq || '')}" style="margin:10px 0 14px">
   <div class="list" id="dList"></div>`;
  const paint = () => { const q = norm(state.dq || ''); const L = DICT.filter(e => !q || norm(e.w + ' ' + e.f.join(' ') + ' ' + e.d).includes(q)).sort((a, z) => (a.a || 0) - (z.a || 0) || a.w.localeCompare(z.w, 'es')); $('#dList').innerHTML = L.map(dictCard).join('') || '<p class="mute">Sin resultados.</p>'; bindStrong($('#dList')); bindRefs($('#dList')); };
  $('#dQ').oninput = e => { state.dq = e.target.value; paint(); };
  paint();
}
async function strongView(box){
  if(state.sn && !state.stq) state.stq = state.sn;
  box.innerHTML = `<p class="prose mute">Diccionario completo de Strong: 5.523 palabras griegas y 8.674 hebreas. Busca por número (G5485, H2580), por palabra en español (gracia), en griego o hebreo, o por transliteración. Las definiciones originales están en inglés; cada entrada se traduce al español automáticamente.</p>
   <form id="stF" class="row" style="margin:10px 0 16px"><input id="stQ" class="grow" type="search" placeholder="Ej. gracia, G26, H2617, agape" value="${esc(state.stq || '')}" aria-label="Buscar en Strong"><button class="pri">Buscar</button></form>
   <div class="ed stg"><div id="stList" class="slist"></div><div id="stDet"></div></div>`;
  const list = async () => {
    const q = state.stq || '';
    if(!q){ $('#stList').innerHTML = '<p class="mute small">Escribe una búsqueda.</p>'; return; }
    $('#stList').innerHTML = '<p class="mute small">Buscando…</p>';
    const ids = await strongSearch(q); await Promise.all([ensureStrong('G'), ensureStrong('H')]);
    $('#stList').innerHTML = ids.length ? ids.map(n => { const e = STR[n[0]][n]; return `<button data-sid2="${n}" class="${n === state.sn ? 'on' : ''}"><b lang="${n[0] === 'G' ? 'el' : 'he'}">${esc(e.l)}</b> ${esc(e.t)}<br><span class="mute small">${n} · ${esc(e.k.slice(0, 60))}</span></button>`; }).join('') : '<p class="mute small">Sin resultados.</p>';
    $('#stList').querySelectorAll('[data-sid2]').forEach(b => b.onclick = () => { state.sn = b.dataset.sid2; $('#stList').querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); strongDetail(); if(innerWidth < 860) $('#stDet').scrollIntoView({block:'start'}); });
    if(!state.sn && ids.length) { state.sn = ids[0]; strongDetail(); }
  };
  $('#stF').onsubmit = e => { e.preventDefault(); state.stq = $('#stQ').value.trim(); state.sn = null; $('#stDet').innerHTML = ''; list(); };
  list(); if(state.sn) strongDetail();
}
const TR = {};
async function getTranslation(n){
  if(TR[n]) return TR[n];
  try{ const v = localStorage.getItem('bb.tr.' + n); if(v) return TR[n] = JSON.parse(v); }catch(e){}
  try{ const db = await (window.claude && window.claude.use ? window.claude.use('db') : null); if(db){ const sn = await db.doc('strong/' + n).get(); if(sn.exists){ const d = sn.data(); TR[n] = {def:d.def, usos:d.usos, origen:d.origen}; try{ localStorage.setItem('bb.tr.' + n, JSON.stringify(TR[n])); }catch(e){} return TR[n]; } } }catch(e){}
  return null;
}
async function translate(n, e){
  const sample = await getSample(); if(!sample) throw {code:'not_granted'};
  const prompt = `Traduce al español esta entrada del diccionario de Strong (1890). Mantén sin cambios las palabras griegas o hebreas, las transliteraciones y los números Strong (G1234, H1234). Traduce con precisión, sin añadir interpretación ni información nueva. Responde solo con JSON: {"def":"definición traducida","usos":"traducción de la lista de traducciones de la KJV, como lista separada por comas","origen":"derivación traducida"}.
Número: ${n}
Palabra: ${e.l} (${e.t})
Definición: ${e.d}
Traducciones en la KJV: ${e.k}
Derivación: ${e.r}`;
  const res = await sample(prompt, {modelTier:'quick'});
  const m = (res.text || '').match(/\{[\s\S]*\}/); if(!m) throw new Error('sin JSON');
  const o = JSON.parse(m[0]); const t = {def:String(o.def || ''), usos:String(o.usos || ''), origen:String(o.origen || '')};
  TR[n] = t; try{ localStorage.setItem('bb.tr.' + n, JSON.stringify(t)); }catch(x){}
  try{ const db = await window.claude.use('db'); if(db) await db.doc('strong/' + n).set(Object.assign({auto:true, t:now()}, t)); }catch(x){}
  return t;
}
const strongLinks = s => esc(s).replace(/\b([GH])(\d{1,4})\b/g, (m, k, d) => `<a href="#" data-sn="${k}${d}">${m}</a>`);
async function strongDetail(){
  const n = state.sn, box = $('#stDet'); if(!n || !box) return;
  const D = await ensureStrong(n[0]); const e = D && D[n]; if(!e){ box.innerHTML = '<p class="mute">Entrada no encontrada.</p>'; return; }
  const dw = DICT.filter(x => x.o.some(o => o.n === n));
  box.innerHTML = `<div class="card">
   <span class="pill">${n[0] === 'G' ? 'Griego' : 'Hebreo / arameo'} · Strong ${esc(n)}</span>
   <p class="lemma" lang="${n[0] === 'G' ? 'el' : 'he'}" dir="${n[0] === 'H' ? 'rtl' : 'ltr'}">${esc(e.l)}</p>
   <p><b>${esc(e.t)}</b>${e.p ? ` <span class="mute">· pronunciación: ${esc(e.p)}</span>` : ''}</p>
   ${dw.length ? `<p><span class="tag">En el diccionario de la app</span>${dw.map(x => `<b>${esc(x.w)}</b>: ${esc(x.d)}`).join('<br>')}</p>` : ''}
   <div id="trBox"><h3>Traducción al español</h3><p class="mute">Buscando traducción…</p></div>
   <details style="margin-top:14px"><summary>Texto original de Strong (inglés)</summary>
    <p><b>Definición:</b> ${strongLinks(e.d)}</p><p><b>Traducciones en la KJV:</b> ${esc(e.k)}</p>${e.r ? `<p><b>Derivación:</b> ${strongLinks(e.r)}</p>` : ''}</details>
   <p class="mute small" style="margin-top:12px">Fuente: Strong's Exhaustive Concordance (1890, dominio público), edición JSON de Open Scriptures (CC BY-SA). La traducción al español es automática; ante dudas, consulta el original.</p>
  </div>`;
  bindStrong(box);
  const tb = $('#trBox'), show = t => { if(state.sn !== n || !$('#trBox')) return; tb.innerHTML = `<h3>Traducción al español</h3><span class="tag">Traducción automática</span><p><b>Definición:</b> ${strongLinks(t.def)}</p>${t.usos ? `<p><b>Se traduce como:</b> ${esc(t.usos)}</p>` : ''}${t.origen ? `<p><b>Origen:</b> ${strongLinks(t.origen)}</p>` : ''}`; bindStrong(tb); };
  const cached = await getTranslation(n); if(cached){ show(cached); return; }
  if(state.sn !== n) return;
  const s = await getSample();
  if(!s){ tb.innerHTML = '<h3>Traducción al español</h3><p class="mute">El traductor funciona al abrir la página con tu sesión de Claude iniciada. Mientras tanto, abre el texto original abajo.</p>'; return; }
  tb.innerHTML = '<h3>Traducción al español</h3><p class="mute">Traduciendo…</p>';
  try{ show(await translate(n, e)); }
  catch(err){ if(state.sn === n) tb.innerHTML = `<h3>Traducción al español</h3><p class="mute">${err && err.code === 'rate_limited' ? 'Se alcanzó el límite de uso; intenta en unos minutos.' : 'No se pudo traducir ahora.'}</p><button id="trRetry">Reintentar</button>`; const rb = $('#trRetry'); if(rb) rb.onclick = strongDetail; }
}

/* ---- Atlas ---- */
let PL = [], VPL = {}, MAP = null, PLL = null;
let PIMG = null;
const LICN = {'PD':'Dominio público','CC-Zero':'CC0','GFDL':'GFDL','GPL':'GPL','FAL':'Licencia Arte Libre','OGL-1.0':'OGL','attribution':'Uso libre con atribución'};
function pimgUrl(x, w){ return 'https://upload.wikimedia.org/wikipedia/commons/thumb/' + x[0].replace('####', w); }
function placeImg(p, w){ const x = PIMG && PIMG[p.i]; if(!x) return ''; return `<img src="${pimgUrl(x, w)}" alt="${esc(x[4] || p.n)}" loading="lazy" referrerpolicy="no-referrer" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${pimgUrl(x, 330).replace(/'/g, '%27')}'}else{this.closest('.plimg,.plth')?.remove()}">`; }
function loadPlaces(){
  if(!PLL) PLL = Promise.all([fetch('data/lugares.json').then(r => r.json()), fetch('data/mapa.json').then(r => r.json())]).then(([p, m]) => {
    PL = p; MAP = m; loadNames().then(() => { if(route === 'atlas' && state.pl != null && $('#plDet')) selectPlace(state.pl, false); }); fetch('data/lugares-img.json').then(r => r.json()).then(j => { PIMG = j; if(route === 'atlas' && $('#plList')){ const q = $('#plQ'); if(q) q.dispatchEvent(new Event('input')); if(state.pl != null) selectPlace(state.pl, false); } }).catch(() => {});
    p.forEach((x, i) => x.r.forEach(v => (VPL[v] = VPL[v] || []).push(i)));
    return p;
  }).catch(() => { PLL = null; return null; });
  return PLL;
}
const CONF = ['Incierta: los estudiosos discrepan', 'Probable', 'Segura o muy probable'];
const px = lon => (lon - MAP.lon0) * MAP.k * MAP.c, py = lat => (MAP.lat0 - lat) * MAP.k;
const VIEWS = {israel:[33.6, 29.4, 37.2, 33.6], mundo:[-6, 22, 58, 45], pablo:[11, 30, 38, 43], egipto:[29, 26, 40, 34], mesopotamia:[33, 28, 52, 39]};
let VB = null;
function viewFor([a, b, c, d]){ return [px(a), py(d), px(c) - px(a), py(b) - py(d)]; }
function vAtlas(V){
  V.innerHTML = `<section class="band"><div class="wrap">
   <div class="photo"><img src="img/jerusalen.jpg" alt="Vista de la ciudad antigua de Jerusalén y sus murallas"><div><b>Atlas bíblico</b><span>Jerusalén, la ciudad santa, centro de la historia bíblica (vista actual)</span></div></div>
   <div id="atl"><p class="mute">Cargando el mapa…</p></div></div></section>`;
  loadPlaces().then(p => { if(route !== 'atlas') return; if(!p){ $('#atl').innerHTML = '<p>No se pudo cargar el atlas.</p>'; return; } atlasUI(); });
}
function atlasUI(){
  const box = $('#atl'); if(!box) return;
  const types = [...new Set(PL.map(p => p.t))].sort((a, z) => a.localeCompare(z, 'es'));
  box.innerHTML = `<div class="row" style="margin-bottom:10px">${[['israel','Israel'],['egipto','Egipto y Sinaí'],['mesopotamia','Mesopotamia'],['pablo','Viajes de Pablo'],['mundo','Mundo bíblico']].map(([k, l]) => `<button data-vw="${k}">${l}</button>`).join('')}<button id="zIn" aria-label="Acercar">+</button><button id="zOut" aria-label="Alejar">−</button></div>
   <div class="atlas"><svg id="map" role="img" aria-label="Mapa de lugares bíblicos"><path class="land" d="${MAP.land}"/><path class="lake" d="${MAP.lakes}"/><path class="river" d="${MAP.rivers}"/><g id="pts"></g><g id="lbl"></g></svg>
    <div class="legend small"><span><i class="dot c2"></i>Ubicación segura o muy probable</span><span><i class="dot c1"></i>Probable</span><span><i class="dot c0"></i>Incierta</span></div></div>
   <div class="ed" style="margin-top:16px">
    <div><input id="plQ" type="search" placeholder="Buscar lugar: Belén, Éfeso, Jordán…" aria-label="Buscar lugar" value="${esc(state.plq || '')}">
     <select id="plT" aria-label="Tipo de lugar" style="margin-top:8px"><option value="">Todos los tipos</option>${types.map(t => `<option ${state.plt === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
     <div id="plList" class="slist" style="margin-top:8px;max-height:420px;overflow:auto"></div></div>
    <div id="plDet"></div>
   </div>
   <p class="mute small" style="margin-top:16px">Datos de ${PL.length.toLocaleString('es')} lugares: OpenBible.info, Bible Geocoding Data (CC BY 4.0), que reúne las identificaciones propuestas en más de 70 obras de referencia. Mapa base: Natural Earth (dominio público). Fotos: Wikimedia Commons, seleccionadas por OpenBible.info; cada foto indica su autor y licencia, y puede mostrar la ubicación propuesta del lugar o un objeto hallado allí. Los nombres en español se tomaron de la RV1909; cuando no se encontró el nombre, se muestra el de la fuente.</p>`;
  const svg = $('#map');
  if(!VB) VB = viewFor(VIEWS.israel);
  const setVB = () => { svg.setAttribute('viewBox', VB.map(n => n.toFixed(1)).join(' ')); drawPts(); };
  box.querySelectorAll('[data-vw]').forEach(b => b.onclick = () => { VB = viewFor(VIEWS[b.dataset.vw]); setVB(); });
  const zoom = (f, cx, cy) => { const [x, y, w, h] = VB; cx = cx ?? x + w / 2; cy = cy ?? y + h / 2; const nw = Math.min(Math.max(w * f, 40), MAP.w * 1.2), k = nw / w; VB = [cx - (cx - x) * k, cy - (cy - y) * k, w * k, h * k]; setVB(); };
  $('#zIn').onclick = () => zoom(0.6); $('#zOut').onclick = () => zoom(1 / 0.6);
  const toMap = (ev) => { const r = svg.getBoundingClientRect(), [x, y, w, h] = VB, s = Math.max(w / r.width, h / r.height), ox = (r.width * s - w) / 2, oy = (r.height * s - h) / 2; return [x - ox + (ev.clientX - r.left) * s, y - oy + (ev.clientY - r.top) * s, s]; };
  svg.addEventListener('wheel', e => { e.preventDefault(); const [mx, my] = toMap(e); zoom(e.deltaY > 0 ? 1.2 : 1 / 1.2, mx, my); }, {passive:false});
  const ptrs = new Map(); let last = null, moved = 0;
  svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; last = null; });
  svg.addEventListener('pointermove', e => {
    if(!ptrs.has(e.pointerId)) return; const prev = ptrs.get(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    const r = svg.getBoundingClientRect(), s = Math.max(VB[2] / r.width, VB[3] / r.height);
    if(ptrs.size === 1){ const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; moved += Math.abs(dx) + Math.abs(dy); VB[0] -= dx * s; VB[1] -= dy * s; svg.setAttribute('viewBox', VB.join(' ')); }
    else if(ptrs.size === 2){ const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if(last){ const [mx, my] = toMap({clientX:(a[0] + b[0]) / 2, clientY:(a[1] + b[1]) / 2}); zoom(last / d, mx, my); } last = d; moved = 99; }
  });
  const up = e => { ptrs.delete(e.pointerId); if(ptrs.size < 2) last = null; if(!ptrs.size) drawPts(); };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  svg.addEventListener('click', e => { if(moved > 6) return; const c = e.target.closest('[data-p]'); if(c) selectPlace(+c.dataset.p, false); });
  const paintList = () => {
    const q = norm(state.plq || ''), t = state.plt || '';
    const L = PL.map((p, i) => i).filter(i => (!t || PL[i].t === t) && (!q || norm(PL[i].n + ' ' + PL[i].e + ' ' + PL[i].a.map(a => a[3]).join(' ')).includes(q))).slice(0, 150);
    $('#plList').innerHTML = L.map(i => `<button data-pi="${i}" class="plbtn ${state.pl === i ? 'on' : ''}">${PIMG && PIMG[PL[i].i] ? `<span class="plth">${placeImg(PL[i], 120)}</span>` : ''}<span><b>${esc(PL[i].n)}</b><br><span class="mute small">${esc(PL[i].t)} · ${PL[i].r.length} versículo${PL[i].r.length === 1 ? '' : 's'}</span></span></button>`).join('') || '<p class="mute small">Sin resultados.</p>';
    $('#plList').querySelectorAll('[data-pi]').forEach(b => b.onclick = () => selectPlace(+b.dataset.pi, true));
  };
  $('#plQ').oninput = e => { state.plq = e.target.value; paintList(); drawPts(); };
  $('#plT').onchange = e => { state.plt = e.target.value; paintList(); drawPts(); };
  paintList(); setVB();
  if(state.pl != null) selectPlace(state.pl, true);
}
function visiblePlaces(){
  const q = norm(state.plq || ''), t = state.plt || '';
  return PL.map((p, i) => i).filter(i => (!t || PL[i].t === t) && (!q || norm(PL[i].n + ' ' + PL[i].e).includes(q)));
}
function drawPts(){
  const g = $('#pts'), lg = $('#lbl'), svg = $('#map'); if(!g || !MAP) return;
  const [x, y, w, h] = VB, r = svg.getBoundingClientRect(), s = Math.max(w / (r.width || 800), h / (r.height || 500));
  const inView = visiblePlaces().filter(i => { const a = PL[i].a[0], X = px(a[0]), Y = py(a[1]); return X >= x - w * .05 && X <= x + w * 1.05 && Y >= y - h * .05 && Y <= y + h * 1.05; });
  g.innerHTML = inView.map(i => { const p = PL[i], a = p.a[0], rad = (2 + Math.min(4, Math.log2(1 + p.r.length) * 0.6)) * s; return `<circle data-p="${i}" class="pt c${p.c}${state.pl === i ? ' sel' : ''}" cx="${px(a[0]).toFixed(1)}" cy="${py(a[1]).toFixed(1)}" r="${rad.toFixed(2)}" style="stroke-width:${(1.4 * s).toFixed(2)}"><title>${esc(p.n)}</title></circle>`; }).join('');
  // etiquetas sin superponerse
  const cells = new Set(), fs = 13 * s, out = [];
  const order = inView.slice().sort((a, z) => (z === state.pl) - (a === state.pl) || PL[z].r.length - PL[a].r.length);
  for(const i of order){ if(out.length > 45) break; const a = PL[i].a[0], X = px(a[0]), Y = py(a[1]); const k = Math.floor(X / (fs * 7)) + ':' + Math.floor(Y / (fs * 2.2)); if(cells.has(k) && i !== state.pl) continue; cells.add(k); out.push(`<text x="${(X + 6 * s).toFixed(1)}" y="${(Y + 4 * s).toFixed(1)}" style="font-size:${fs.toFixed(2)}px;stroke-width:${(3 * s).toFixed(2)}" class="${i === state.pl ? 'sel' : ''}">${esc(PL[i].n)}</text>`); }
  lg.innerHTML = out.join('');
}
function selectPlace(i, center){
  state.pl = i; const p = PL[i]; if(!p) return;
  if(center && VB && MAP){ const a = p.a[0], [, , w, h] = VB; let nw = w, nh = h; if(w > 900){ nw = w * 400 / w; nh = h * 400 / w; } VB = [px(a[0]) - nw / 2, py(a[1]) - nh / 2, nw, nh]; const svg = $('#map'); if(svg) svg.setAttribute('viewBox', VB.join(' ')); }
  drawPts();
  document.querySelectorAll('#plList .on').forEach(x => x.classList.remove('on')); const lb = document.querySelector(`#plList [data-pi="${i}"]`); if(lb) lb.classList.add('on');
  const det = $('#plDet'); if(!det) return;
  const lim = state.plAll === i ? 400 : 12;
  const im = PIMG && PIMG[p.i];
  det.innerHTML = `<div class="card">${im ? `<figure class="plimg">${placeImg(p, 960)}<figcaption>${im[4] ? esc(im[4]) + ' · ' : ''}Foto: <a href="${esc(im[3])}" target="_blank" rel="noopener">${esc(im[1] || 'Wikimedia Commons')}</a> · ${esc(LICN[im[2]] || im[2].replace(/-/g, ' '))} · Wikimedia Commons</figcaption></figure>` : ''}<span class="pill">${esc(p.t)}</span> <span class="pill ${p.c === 2 ? 'ok' : p.c === 0 ? 'warn' : ''}">${CONF[p.c]}</span>
   <h2 style="margin-top:10px">${esc(p.n)}</h2>${nameBox(NOM && NOM['l:' + p.i])}${norm(p.n) !== norm(p.e) ? `<p class="mute small">Nombre en la fuente: ${esc(p.e)}</p>` : ''}
   <h3>${p.m > 1 ? 'Identificaciones propuestas' : 'Identificación'}</h3>
   <ol class="small">${p.a.map(a => `<li>${esc(a[3] || 'Ubicación aproximada')} <span class="mute">· ${a[1].toFixed(3)}° N, ${a[0].toFixed(3)}° E · puntuación ${a[2]}</span></li>`).join('')}</ol>
   ${p.m > p.a.length ? `<p class="mute small">Y ${p.m - p.a.length} propuesta(s) más con menos apoyo.</p>` : ''}
   <p class="small mute">La puntuación resume cuántas obras de referencia apoyan la identificación y con qué seguridad; 500 o más indica alta confianza.</p>
   <h3>Aparece en ${p.r.length} versículo${p.r.length === 1 ? '' : 's'}</h3>
   <div>${p.r.slice(0, lim).map(v => { const [b, c, vv] = pv(v); return `<div class="res"><a href="#" data-ref="${v}">${esc(refName(b, c, vv))}</a> <span>${esc(verseText(v))}</span></div>`; }).join('')}</div>
   ${p.r.length > lim ? `<button id="plAll" style="margin-top:8px">Ver los ${p.r.length} versículos</button>` : ''}
  </div>`;
  bindRefs(det);
  const all = $('#plAll'); if(all) all.onclick = () => { state.plAll = i; selectPlace(i, false); };
  if(innerWidth < 860 && center === true && document.activeElement && document.activeElement.closest && document.activeElement.closest('#plList')) det.scrollIntoView({block:'start'});
}

/* ---- Cronología ---- */
let CHR = null;
function vChron(V){
  V.innerHTML = `<section class="band"><div class="wrap"><h1>Cronología bíblica</h1><div id="chr"><p class="mute">Cargando…</p></div></div></section>`;
  (CHR ? Promise.resolve(CHR) : fetch('data/cronologia.json').then(r => r.json()).then(d => CHR = d)).then(d => { if(route === 'cronologia' && d) chronUI(d); }).catch(() => { $('#chr').innerHTML = '<p>No se pudo cargar.</p>'; });
}
const yr = y => y < 0 ? -y + ' a.C.' : y + ' d.C.';
function chronUI(d){
  const A = -2150, Z = 110, pos = y => ((y - A) / (Z - A) * 100);
  const ticks = [-2000, -1500, -1000, -500, 1];
  const per = d.periodos, evs = d.eventos;
  const inPer = (e, p) => e.y != null && e.y >= p[1] && (e.y < p[2] || (p === per[per.length - 1]));
  $('#chr').innerHTML = `<p class="prose">Fechas aproximadas. Antes del siglo IX a.C. las fechas dependen de la cronología que se adopte; aquí se usa la llamada <b>cronología temprana</b>, que toma literalmente 1 Reyes 6:1, y en cada caso debatido se indica la alternativa.</p>
   <div class="tl card">
    <div class="axis">${ticks.map(t => `<span style="left:${pos(t)}%">${t === 1 ? '1 d.C.' : yr(t)}</span>`).join('')}</div>
    ${per.map((p, i) => `<button class="pbar" data-pp="${i}" style="margin-left:${pos(p[1])}%;width:${Math.max(pos(p[2]) - pos(p[1]), 1.2)}%" title="${esc(p[0])}"><span>${esc(p[0])}</span></button>`).join('')}
   </div>
   <p class="mute small">Escala proporcional desde Abraham hasta el año 100 d.C. Toca un periodo para ir a él.</p>
   <div class="scroll" style="margin:16px 0"><div class="row" style="flex-wrap:nowrap">${per.map((p, i) => `<a href="#" class="pill" data-pj="${i}" style="flex:none;text-decoration:none">${esc(p[0])}</a>`).join('')}</div></div>
   <section class="ev-sec"><h2>Antes de la historia datable</h2>${evs.filter(e => e.y == null).map(evHtml).join('')}</section>
   ${per.map((p, i) => `<section class="ev-sec" id="per${i}"><h2>${esc(p[0])}</h2><p class="mute">${p[1] < 0 ? 'c. ' + yr(p[1]) : yr(p[1])} – ${p[2] < 0 ? yr(p[2]) : yr(p[2])} · ${esc(p[3])}</p>${evs.filter(e => inPer(e, p)).map(evHtml).join('') || '<p class="mute">Sin eventos registrados.</p>'}</section>`).join('')}
   <p class="mute small" style="margin-top:20px">Cronología compilada para esta aplicación a partir de las referencias bíblicas indicadas y de fechas históricas ampliamente aceptadas (registros asirios, babilónicos, persas y romanos). No sustituye a una obra especializada.</p>`;
  const jump = i => { const el = document.getElementById('per' + i); if(el) el.scrollIntoView({block:'start'}); };
  document.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => jump(b.dataset.pp));
  document.querySelectorAll('[data-pj]').forEach(b => b.onclick = e => { e.preventDefault(); jump(b.dataset.pj); });
  bindRefs($('#chr'));
}
function evHtml(e){
  return `<div class="ev"><div class="evd">${esc(e.d || 'Sin fecha')}</div><div><b>${esc(e.t)}</b>${e.r.length ? `<div class="small">${e.r.map(exRef).join(' · ')}</div>` : ''}<p class="small mute" style="margin:4px 0 0">${esc(e.n)}</p></div></div>`;
}

/* ---- Personajes y genealogías ---- */
let PE = [], VPE = {}, PEL = null;
let NOM = null, NOML = null;
function loadNames(){ if(!NOML) NOML = fetch('data/nombres.json').then(r => r.json()).then(j => (NOM = j)).catch(() => { NOML = null; return null; }); return NOML; }
const nameBox = m => m ? `<p class="nmean"><span>Significado del nombre</span>${esc(m)}</p>` : '';
function loadPeople(){
  loadNames().then(() => { if(route === 'personajes' && state.pe != null && $('#peDet')) selectPerson(state.pe); });
  if(!PEL) PEL = fetch('data/personajes.json').then(r => r.json()).then(d => { PE = d; d.forEach((x, i) => x.r.forEach(v => (VPE[v] = VPE[v] || []).push(i))); return d; }).catch(() => { PEL = null; return null; });
  return PEL;
}
const JESUS = () => PE.findIndex(p => p.k === 'jesus_905');
function vPeople(V){
  V.innerHTML = `<section class="band"><div class="wrap"><h1>Personajes y genealogías</h1><div id="peo"><p class="mute">Cargando personajes…</p></div></div></section>`;
  loadPeople().then(d => { if(route !== 'personajes') return; if(!d){ $('#peo').innerHTML = '<p>No se pudieron cargar los personajes.</p>'; return; } peopleUI(); });
}
function peopleUI(){
  const box = $('#peo');
  box.innerHTML = `<p class="prose mute">${PE.length.toLocaleString('es')} personas mencionadas en la Biblia, con su familia, su línea genealógica y los versículos donde aparecen.</p>
   <div class="row" style="margin:10px 0"><button class="pri" id="peJ">Genealogía de Jesús</button><button id="peA">Desde Adán</button><button id="peAb">Abraham</button><button id="peD">David</button></div>
   <div class="ed">
    <div><input id="peQ" type="search" placeholder="Buscar: Rut, Pedro, Josías…" aria-label="Buscar personaje" value="${esc(state.peq || '')}">
     <select id="peF" aria-label="Filtro" style="margin-top:8px"><option value="">Todas las personas</option><option value="j" ${state.pef === 'j' ? 'selected' : ''}>En la genealogía de Jesús</option><option value="f" ${state.pef === 'f' ? 'selected' : ''}>Mujeres</option><option value="m" ${state.pef === 'm' ? 'selected' : ''}>Hombres</option></select>
     <div id="peList" class="slist" style="margin-top:8px;max-height:520px;overflow:auto"></div></div>
    <div id="peDet"></div>
   </div>
   <p class="mute small" style="margin-top:16px">Datos: Theographic Bible Metadata (CC BY-SA 4.0), con resúmenes del Diccionario Bíblico de Easton (1897, dominio público). Los nombres en español se tomaron de la RV1909; cuando no se encontraron, se muestra el nombre de la fuente.</p>`;
  const paint = () => {
    const q = norm(state.peq || ''), f = state.pef || '';
    const L = PE.map((p, i) => i).filter(i => { const p = PE[i]; if(f === 'j' && !p.j) return false; if((f === 'f' || f === 'm') && p.g !== f) return false; return !q || norm(p.n + ' ' + p.e + ' ' + (p.a || '')).includes(q); }).sort((a, z) => PE[z].r.length - PE[a].r.length).slice(0, 200);
    $('#peList').innerHTML = L.map(i => `<button data-pi="${i}" class="${state.pe === i ? 'on' : ''}"><b>${esc(PE[i].n)}</b><br><span class="mute small">${PE[i].r.length} versículo${PE[i].r.length === 1 ? '' : 's'}</span></button>`).join('') || '<p class="mute small">Sin resultados.</p>';
    $('#peList').querySelectorAll('[data-pi]').forEach(b => b.onclick = () => { selectPerson(+b.dataset.pi); if(innerWidth < 860) $('#peDet').scrollIntoView({block:'start'}); });
  };
  $('#peQ').oninput = e => { state.peq = e.target.value; paint(); };
  $('#peF').onchange = e => { state.pef = e.target.value; paint(); };
  const pick = k => { const i = PE.findIndex(p => p.k === k); if(i >= 0){ selectPerson(i); if(innerWidth < 860) $('#peDet').scrollIntoView({block:'start'}); } };
  $('#peJ').onclick = () => pick('jesus_905'); $('#peA').onclick = () => { const a = PE.filter(x => x.b === 'Adán').sort((x, z) => z.r.length - x.r.length)[0]; if(a) pick(a.k); };
  $('#peAb').onclick = () => pick('abraham_58'); $('#peD').onclick = () => pick('david_994');
  paint();
  selectPerson(state.pe != null ? state.pe : JESUS());
}
function chip(i, extra){ const p = PE[i]; return p ? `<button class="pchip ${p.g}" data-pp="${i}">${esc(p.n)}${extra ? ` <span class="mute small">${esc(extra)}</span>` : ''}</button>` : ''; }
function selectPerson(i){
  state.pe = i; const p = PE[i], det = $('#peDet'); if(!p || !det) return;
  document.querySelectorAll('#peList .on').forEach(x => x.classList.remove('on')); const lb = document.querySelector(`#peList [data-pi="${i}"]`); if(lb) lb.classList.add('on');
  // ascendencia paterna
  const up = []; let c = p.f; const seen = new Set([i]); while(c >= 0 && !seen.has(c) && up.length < 120){ seen.add(c); up.push(c); c = PE[c].f; }
  const showUp = state.peUp === i ? up : up.slice(0, 12);
  const kids = p.c.slice().sort((a, z) => PE[z].r.length - PE[a].r.length);
  const lim = state.peAll === i ? 500 : 10;
  const g = p.g === 'f' ? 'a' : 'o';
  det.innerHTML = `<div class="card">
   ${p.j ? '<span class="pill ok">En la genealogía de Jesús</span> ' : ''}${p.t ? p.t.map(t => `<span class="pill">Tribu: ${esc(t)}</span>`).join(' ') : ''}
   <h2 style="margin-top:10px">${esc(p.n)}</h2>
   ${nameBox(NOM && NOM['p:' + p.k])}
   <p class="mute small">Nombre en la fuente: ${esc(p.e)}${p.a ? ' · también llamad' + g + ': ' + esc(p.a.split(',').map(x => x.trim()).join(', ')) : ''} · ${p.r.length} versículo${p.r.length === 1 ? '' : 's'}</p>
   <div class="fam">
    ${p.f >= 0 ? `<div><span class="tag">Padre</span>${chip(p.f)}</div>` : ''}
    ${p.m >= 0 ? `<div><span class="tag">Madre</span>${chip(p.m)}</div>` : ''}
    ${p.p.length ? `<div><span class="tag">${p.g === 'f' ? 'Esposo' : 'Esposa'}${p.p.length > 1 ? 's' : ''}</span><div class="row">${p.p.map(x => chip(x)).join('')}</div></div>` : ''}
    ${p.s.length ? `<div><span class="tag">Hermanos</span><div class="row">${p.s.map(x => chip(x)).join('')}</div></div>` : ''}
    ${kids.length ? `<div><span class="tag">Hijos (${kids.length})</span><div class="row">${kids.map(x => chip(x)).join('')}</div></div>` : ''}
   </div>
   ${p.k === 'jesus_905' ? '<p class="note small">José figura como padre legal de Jesús (Mateo 1:16; Lucas 3:23). Mateo sigue la línea de José por Salomón; Lucas da otra línea por Natán, que muchos entienden como la de María (por eso Elí aparece aquí como su padre). Es una interpretación, no un dato explícito del texto.</p>' : ''}
   ${up.length ? `<h3 style="margin-top:20px">Ascendencia por línea paterna (${up.length} generaciones)</h3>
    <ol class="tree">${showUp.map((x, n) => `<li>${chip(x)}${n === 0 ? '' : ''}</li>`).join('')}</ol>${up.length > showUp.length ? `<button id="peUpAll">Ver las ${up.length} generaciones</button>` : ''}` : ''}
   ${kids.length ? `<h3 style="margin-top:20px">Descendencia</h3><ul class="desc">${kids.slice(0, 20).map(k => `<li>${chip(k)}${PE[k].c.length ? `<ul>${PE[k].c.slice(0, 12).map(g2 => `<li>${chip(g2)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>` : ''}
   <div id="peBio"></div>
   <h3 style="margin-top:20px">Aparece en ${p.r.length} versículo${p.r.length === 1 ? '' : 's'}</h3>
   <div>${p.r.slice(0, lim).map(v => { const [b, c2, vv] = pv(v); return `<div class="res"><a href="#" data-ref="${v}">${esc(refName(b, c2, vv))}</a> <span>${esc(verseText(v))}</span></div>`; }).join('')}</div>
   ${p.r.length > lim ? `<button id="peAllV" style="margin-top:8px">Ver los ${p.r.length} versículos</button>` : ''}
   <p class="mute small" style="margin-top:14px">Las relaciones familiares vienen de la base de datos citada abajo; algunas son interpretaciones de los estudiosos (por ejemplo, cuando dos genealogías se armonizan). Verifica cada una en los versículos.</p>
  </div>`;
  det.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => { selectPerson(+b.dataset.pp); det.scrollIntoView({block:'start'}); });
  bindRefs(det);
  const ua = $('#peUpAll'); if(ua) ua.onclick = () => { state.peUp = i; selectPerson(i); };
  const av = $('#peAllV'); if(av) av.onclick = () => { state.peAll = i; selectPerson(i); };
  personBio(i);
}
const cleanEaston = s => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
async function personBio(i){
  const p = PE[i], box = $('#peBio'); if(!box || !p.d) return;
  const k = p.k, orig = cleanEaston(p.d);
  const show = t => { if(state.pe !== i || !$('#peBio')) return; box.innerHTML = `<h3 style="margin-top:20px">Resumen</h3><span class="tag">Diccionario de Easton (1897) · traducción automática</span><p>${linkify(t)}</p><details><summary>Texto original (inglés)</summary><p class="small">${esc(orig)}</p></details>`; bindRefs(box); };
  box.innerHTML = `<h3 style="margin-top:20px">Resumen</h3><p class="mute">Buscando traducción…</p>`;
  let t = null;
  try{ t = localStorage.getItem('bb.pt.' + k); }catch(e){}
  if(!t){ try{ const db = await (window.claude && window.claude.use ? window.claude.use('db') : null); if(db){ const sn = await db.doc('persona/' + k).get(); if(sn.exists) t = sn.data().es; } }catch(e){} }
  if(t){ show(t); return; }
  const sample = await getSample();
  if(state.pe !== i) return;
  if(!sample){ box.innerHTML = `<h3 style="margin-top:20px">Resumen</h3><span class="tag">Diccionario de Easton (1897), en inglés</span><p class="small">${esc(orig)}</p><p class="mute small">La traducción automática funciona al abrir la página con tu sesión de Claude iniciada.</p>`; return; }
  box.innerHTML = `<h3 style="margin-top:20px">Resumen</h3><p class="mute">Traduciendo…</p>`;
  try{
    const res = await sample(`Traduce al español este artículo del Diccionario Bíblico de Easton (1897) sobre ${p.n}. Traduce con fidelidad, sin añadir ni quitar información. Usa los nombres propios como aparecen en la Biblia Reina-Valera y escribe las referencias bíblicas con el nombre completo del libro en español y el formato «Libro capítulo:versículo» (por ejemplo, Génesis 11:27). Responde solo con la traducción.\n\n${orig}`, {modelTier:'quick'});
    t = (res.text || '').trim(); if(!t) throw new Error('vacío');
    try{ localStorage.setItem('bb.pt.' + k, t); }catch(e){}
    try{ const db = await window.claude.use('db'); if(db) await db.doc('persona/' + k).set({es:t, auto:true, t:now()}); }catch(e){}
    show(t);
  }catch(e){ if(state.pe === i) box.innerHTML = `<h3 style="margin-top:20px">Resumen</h3><p class="small">${esc(orig)}</p><p class="mute small">No se pudo traducir ahora.</p>`; }
}

/* ---- Asistente ---- */
let sampleNS = undefined;
async function getSample(){ if(sampleNS !== undefined) return sampleNS; try{ sampleNS = window.claude && window.claude.use ? await window.claude.use('sample') : null; }catch(e){ sampleNS = null; } return sampleNS; }
const REF_RE = new RegExp('(' + BOOKS.map(([n]) => n.replace(/ /g, '\\s')).sort((a, z) => z.length - a.length).join('|') + ')\\s(\\d{1,3}):(\\d{1,3})(?:-(\\d{1,3}))?', 'g');
function linkify(text){
  return esc(text).replace(REF_RE, (m, bk, c, v, v2) => { const r = parseRef(bk + ' ' + c + ':' + v); return r ? `<a href="#" data-ref="${vid(r.b, r.c, r.v)}">${m}</a>` : m; });
}
function vAssist(V){
  V.innerHTML = `<section class="band"><div class="wrap">
   <h1>Asistente de investigación</h1>
   <p class="prose mute">Responde en español buscando primero en el texto bíblico cargado (${esc(curVer().abbr)}) y citando referencias que puedes abrir. No es una autoridad espiritual: verifica cada cita en su contexto.</p>
   <div class="chat" id="chat" aria-live="polite">${state.chat.map(m => `<div class="msg ${m.role === 'user' ? 'u' : 'a'}">${m.role === 'user' ? esc(m.content) : linkify(m.content)}</div>`).join('') || `<div class="card"><b>Ejemplos</b><div class="row" style="margin-top:8px">${['¿Qué enseña Hechos 2:38 en su contexto?','¿Dónde aparece «en el nombre de Jesús» en Hechos?','Explica Colosenses 2:9','¿Qué dice la Biblia sobre la santidad?'].map(x => `<button class="ex">${esc(x)}</button>`).join('')}</div></div>`}</div>
   <form id="aF" style="margin-top:16px;max-width:820px"><label for="aQ">Tu pregunta</label><textarea id="aQ" rows="3">${esc(state.prefill || '')}</textarea>
    <div class="row" style="margin-top:8px"><button class="pri" id="aGo">Preguntar</button><button type="button" id="aClr">Nueva conversación</button><span class="mute small" id="aSt"></span></div></form>
   <p class="mute small" id="aNo" hidden>El asistente no está disponible en esta vista. Funciona cuando abres la página con tu sesión de Claude iniciada.</p>
  </div></section>`;
  state.prefill = '';
  V.querySelectorAll('.ex').forEach(b => b.onclick = () => { $('#aQ').value = b.textContent; ask(); });
  $('#aF').onsubmit = e => { e.preventDefault(); ask(); };
  $('#aClr').onclick = () => { state.chat = []; render(); };
  bindRefs(V);
  getSample().then(s => { if(!s && route === 'asistente'){ $('#aNo').hidden = false; $('#aGo').disabled = true; } });
}
const SYS = `Eres el asistente de investigación de la aplicación «Biblioteca Bíblica». Responde siempre en español.
Reglas:
- Usa primero las herramientas buscar_texto y leer_pasaje para encontrar el texto bíblico en la versión cargada. Cita solo versículos que hayas leído con las herramientas, con el formato «Libro capítulo:versículo» y el nombre completo del libro en español (ej. Hechos 2:38, 1 Timoteo 3:16).
- No inventes citas, autores, obras, páginas, palabras hebreas o griegas, números Strong, fechas ni lugares. Si no encuentras evidencia en el texto, dilo.
- Distingue con encabezados: Resumen; Pasajes; Contexto; Análisis del texto; Enfoque doctrinal (pentecostal apostólico unicitario: unicidad de Dios, Jesucristo Dios manifestado en carne, arrepentimiento, bautismo en el nombre de Jesucristo, bautismo del Espíritu Santo, dones vigentes, santidad); Otras interpretaciones (cuando sea pertinente, con respeto y claramente identificadas); Límites de esta respuesta.
- La interpretación doctrinal es interpretación, no texto inspirado. No te presentes como autoridad espiritual ni como revelación.
- Texto plano, sin Markdown pesado: encabezados en línea propia, listas con guiones.`;
let busyAsk = false;
async function ask(){
  const q = $('#aQ').value.trim(); if(!q || busyAsk) return;
  const sample = await getSample(); if(!sample){ $('#aNo').hidden = false; return; }
  busyAsk = true; state.chat.push({role:'user', content:q}); $('#aQ').value = '';
  const chat = $('#chat'); if(state.chat.length === 1) chat.innerHTML = '';
  chat.insertAdjacentHTML('beforeend', `<div class="msg u">${esc(q)}</div>`);
  const out = document.createElement('div'); out.className = 'msg a'; out.textContent = 'Buscando en el texto…'; chat.appendChild(out);
  $('#aGo').disabled = true; $('#aSt').textContent = 'Consultando…';
  const msgs = state.chat.map((m, i) => ({role:m.role, content: i === 0 ? SYS + '\n\nPregunta: ' + m.content : m.content}));
  const tools = [
   {name:'buscar_texto', description:'Busca una palabra o frase en la versión bíblica cargada. Devuelve hasta 30 versículos y el total real de coincidencias.', inputSchema:{type:'object', properties:{consulta:{type:'string'}, libro:{type:'string', description:'Nombre de libro opcional para limitar'}}, required:['consulta']},
    execute: ({consulta, libro}) => { const qn = norm(consulta || ''); const bk = libro ? findBook(libro) : 0; const hits = flat(curVer()).filter(r => (!bk || r[0] === bk) && r[4].includes(qn)); return {version:curVer().name, total:hits.length, versiculos:hits.slice(0, 30).map(r => refName(r[0], r[1], r[2]) + ' — ' + r[3])}; }},
   {name:'leer_pasaje', description:'Lee un pasaje por referencia, por ejemplo "Hechos 2:36-41" o "Juan 1". Máximo 40 versículos.', inputSchema:{type:'object', properties:{referencia:{type:'string'}}, required:['referencia']},
    execute: ({referencia}) => { const r = parseRef(referencia || ''); if(!r) throw new Error('Referencia no reconocida'); const ch = BIBLE()[r.b-1][r.c-1]; const a = r.v || 1, z = r.v ? r.v2 : ch.length; const vs = []; for(let v = a; v <= Math.min(z, a + 39); v++) vs.push(v + ' ' + ch[v-1]); return {version:curVer().name, referencia:refName(r.b, r.c, r.v, r.v2), texto:vs}; }}
  ];
  try{
    const res = await sample(msgs, {tools, cache:false, onText: ({text}) => { out.textContent = text || 'Pensando…'; }});
    const text = res.text || '';
    state.chat.push({role:'assistant', content:text});
    out.innerHTML = linkify(text) + (res.truncated ? '<p class="mute small">(Respuesta recortada)</p>' : '');
    bindRefs(out);
  }catch(e){
    state.chat.pop();
    out.textContent = e && e.code === 'rate_limited' ? 'Se alcanzó el límite de uso. Intenta de nuevo en unos minutos.' : e && e.code === 'not_granted' ? 'El asistente no tiene permiso en esta vista.' : 'No se pudo obtener respuesta. Intenta de nuevo.';
  }
  busyAsk = false; const g = $('#aGo'); if(g) g.disabled = false; const st = $('#aSt'); if(st) st.textContent = '';
}

/* ---- Recursos, versiones e importador ---- */
function vResources(V){
  const vers = Object.values(VERS);
  V.innerHTML = `<section class="band"><div class="wrap">
   <h1>Versiones, fuentes y datos</h1>
   <h2 style="margin-top:20px">Versiones bíblicas</h2>
   <div class="scroll"><table class="stack"><thead><tr><th>Versión</th><th>Licencia</th><th>Cobertura</th><th>Estado</th></tr></thead><tbody>
    ${vers.map(x => { const cov = x.data ? x.data.filter(b => b && b.length).length : 0; return `<tr><td><b>${esc(x.name)}</b> <span class="mute">(${esc(x.abbr)})</span><br><span class="small mute">${esc(x.holder)}${x.src && /^https:\/\//.test(x.src) ? ` · <a href="${esc(x.src)}" target="_blank" rel="noopener">fuente</a>` : ''}</span></td><td>${esc(x.lic)}<br><span class="small mute">${esc(x.perm)}</span></td><td>${x.data ? cov + ' de 66 libros' : '66 libros (se carga al elegirla)'}</td><td>${x.builtin ? '<span class="pill ok">Incluida</span>' : `<span class="pill ok">Importada ${esc(x.date)}</span> <button class="ghost" data-rmv="${esc(x.id)}">Quitar</button>`}</td></tr>`; }).join('')}
   </tbody></table></div>
   <div class="note prose" style="margin-top:14px">La app usa solo versiones gratuitas: de dominio público o con licencia abierta. Elige la versión en el lector, o activa «Comparar» para ver la 1909 y la 1865 lado a lado.</div>

   <h2 style="margin-top:34px">Importar otra versión gratuita</h2>
   <div class="card prose">
    <p class="small">Solo se aceptan textos de dominio público o con licencia abierta (por ejemplo, CC BY o CC BY-SA). Las versiones con derechos de autor no se pueden importar aquí.</p>
    <p class="small mute">Formatos JSON aceptados: (1) <code>{"books":[{"chapters":[{"verses":[{"verse":1,"text":"…"}]}]}]}</code>; (2) una lista de 66 libros, cada uno con sus capítulos como listas de textos; (3) una lista de objetos <code>{"book":1,"chapter":1,"verse":1,"text":"…"}</code> con libro del 1 al 66.</p>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:4px 12px">
     <div><label for="iName">Nombre de la versión</label><input id="iName" placeholder="Ej. Biblia del Oso 1569"></div>
     <div><label for="iAbbr">Abreviatura</label><input id="iAbbr" placeholder="Ej. RV1569"></div>
     <div><label for="iHold">Titular de derechos</label><input id="iHold" placeholder="Dominio público"></div>
     <div><label for="iLic">Licencia</label><input id="iLic" placeholder="Dominio público"></div>
     <div><label for="iSrc">URL de la fuente</label><input id="iSrc" placeholder="https://…"></div>
     <div><label for="iPerm">Estado del permiso</label><select id="iPerm"><option value="">Elige…</option><option>Dominio público</option><option>Licencia abierta (CC BY, CC BY-SA u otra libre)</option></select></div>
    </div>
    <label for="iFile">Archivo JSON</label><input id="iFile" type="file" accept=".json,application/json">
    <div id="iRep" style="margin-top:12px"></div>
    <button class="pri" id="iGo" style="margin-top:10px" disabled>Validar y guardar</button>
   </div>

   ${PENDING.length ? `<h2 style="margin-top:34px">Módulos que necesitan una fuente</h2>
   <p class="prose mute">Estos módulos no se muestran con datos inventados. Se activarán cuando se importe una fuente con procedencia y licencia registradas.</p>
   <div class="grid">${PENDING.map(([t, d]) => `<div class="card"><h3>${t}</h3><p class="small">${d}</p><span class="pill warn">Pendiente</span></div>`).join('')}</div>` : ''}

   <h2 style="margin-top:34px">Tus datos y privacidad</h2>
   <div class="card prose"><p>Tus notas, marcadores, resaltados, predicaciones y progreso de lectura son privados: se guardan en tu cuenta (solo tú puedes verlos) y una copia en este navegador. <span id="pSync" class="mute"></span></p>
    <div class="row"><button id="pExp">Exportar todos mis datos</button><button class="ghost" id="pDel">Borrar todos mis datos</button></div></div>
  </div></section>`;
  $('#pSync').textContent = $('#sync').textContent + '.';
  V.querySelectorAll('[data-rmv]').forEach(b => b.onclick = () => confirmBox('¿Quitar esta versión de este navegador?', async () => { const id = b.dataset.rmv; try{ await idbDel(id); }catch(e){} delete VERS[id]; delete FLAT[id]; if(S.prof.ver === id) setProf({ver:'rv1909'}, true); if(S.prof.cmp === id) setProf({cmp:''}, true); render(); }, 'Quitar'));
  $('#pExp').onclick = () => offerFile('mis-datos-biblioteca-biblica.json', JSON.stringify({app:'Biblioteca Bíblica', fecha:new Date().toLocaleString('es'), profile:S.prof, notes:S.notes, bookmarks:S.bookmarks, highlights:S.highlights, sermons:S.sermons}, null, 1));
  $('#pDel').onclick = () => confirmBox('¿Borrar todas tus notas, marcadores, resaltados, predicaciones y progreso? No se puede deshacer.', () => { KINDS.forEach(k => Object.keys(S[k]).forEach(id => del(k, id))); setProf({read:{}, last:{b:43, c:3}}, true); toast('Datos borrados'); render(); }, 'Borrar todo');
  let parsed = null;
  $('#iFile').onchange = e => {
    const f = e.target.files[0]; if(!f) return; $('#iRep').innerHTML = '<p class="mute">Leyendo ' + esc(f.name) + '…</p>';
    const fr = new FileReader(); fr.onload = () => { try{ parsed = toBooks(JSON.parse(fr.result)); $('#iRep').innerHTML = validateReport(parsed); $('#iGo').disabled = false; }catch(err){ parsed = null; $('#iGo').disabled = true; $('#iRep').innerHTML = '<p class="note">No se pudo leer: ' + esc(err.message) + '</p>'; } }; fr.readAsText(f);
  };
  $('#iGo').onclick = async () => {
    const meta = {name:$('#iName').value.trim(), abbr:$('#iAbbr').value.trim(), holder:$('#iHold').value.trim(), lic:$('#iLic').value.trim(), src:$('#iSrc').value.trim(), perm:$('#iPerm').value};
    if(!parsed){ toast('Elige un archivo'); return; }
    if(!meta.name || !meta.abbr || !meta.holder || !meta.lic || !meta.perm){ toast('Completa nombre, abreviatura, titular, licencia y permiso'); return; }
    if(meta.src && !/^https:\/\//.test(meta.src)){ toast('La URL debe empezar con https://'); return; }
    const id = 'v_' + slug(meta.abbr);
    const o = Object.assign({id, date:new Date().toLocaleDateString('es'), data:parsed}, meta);
    try{ await idbPut(o); }catch(e){ toast('No se pudo guardar en este navegador'); return; }
    VERS[id] = o; delete FLAT[id];
    toast(meta.abbr + ' importada'); render();
  };
}
function toBooks(o){
  let books = Array.from({length:66}, () => []);
  const setV = (b, c, v, t) => { if(b < 1 || b > 66 || c < 1 || v < 1 || typeof t !== 'string') return; const bk = books[b-1]; while(bk.length < c) bk.push([]); const ch = bk[c-1]; while(ch.length < v) ch.push(''); ch[v-1] = t.trim(); };
  if(o && Array.isArray(o.books)) o.books.forEach((bk, bi) => (bk.chapters || []).forEach((ch, ci) => (ch.verses || []).forEach((vs, vi) => setV(bk.book || bk.id || bi + 1, ch.chapter || ci + 1, vs.verse || vi + 1, vs.text))));
  else if(Array.isArray(o) && o.length && Array.isArray(o[0])) o.forEach((bk, bi) => bk.forEach((ch, ci) => (ch || []).forEach((t, vi) => setV(bi + 1, ci + 1, vi + 1, t))));
  else if(Array.isArray(o)) o.forEach(r => r && setV(+(r.book || r.book_id || r.libro), +(r.chapter || r.capitulo), +(r.verse || r.versiculo), r.text || r.texto));
  else throw new Error('formato no reconocido');
  if(!books.some(b => b.length)) throw new Error('no se encontraron versículos');
  return books;
}
function validateReport(bks){
  const ref = VERS.rv1909.data, issues = []; let verses = 0, empty = 0;
  bks.forEach((bk, i) => {
    if(!bk.length){ issues.push(BOOKS[i][0] + ': falta el libro'); return; }
    if(bk.length !== ref[i].length) issues.push(`${BOOKS[i][0]}: ${bk.length} capítulos (se esperaban ${ref[i].length})`);
    bk.forEach((ch, c) => { verses += ch.filter(Boolean).length; empty += ch.filter(t => !t).length; if(!ch.length) issues.push(`${BOOKS[i][0]} ${c+1}: capítulo vacío`); });
  });
  const okBooks = bks.filter(b => b.length).length;
  return `<p><span class="pill ${okBooks === 66 ? 'ok' : 'warn'}">${okBooks} de 66 libros</span> <span class="pill">${verses.toLocaleString('es')} versículos</span> ${empty ? `<span class="pill warn">${empty} huecos</span>` : ''}</p>
   ${issues.length ? `<details><summary>${issues.length} aviso${issues.length === 1 ? '' : 's'} de cobertura</summary><ul class="small">${issues.slice(0, 80).map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : '<p class="small">Estructura completa: libros y capítulos coinciden con el canon de 66 libros.</p>'}`;
}

/* ---- Comentario bíblico en español (Poole, Gill, Barnes — trad. La suma de la Palabra, CC BY 4.0) ---- */
const CMA = {
  poole: {n:'Matthew Poole', d:'Matthew Poole (1624–1679), <i>Comentario de la Santa Biblia</i>: notas breves y claras, versículo por versículo.'},
  gill: {n:'John Gill', d:'John Gill (1697–1771), <i>Exposición de toda la Biblia</i>: comentario extenso, con mucho trasfondo judío y del idioma original.'},
  barnes: {n:'Albert Barnes', d:'Albert Barnes (1798–1870), <i>Notas sobre el Nuevo Testamento</i>: explicaciones prácticas para el lector común.'}
};
const CMD = {}; let CMCOB = null;
const loadCob = () => CMCOB || (CMCOB = fetch('data/com/cobertura.json?v=' + APPV).then(r => r.json()).catch(() => { CMCOB = null; return {}; }));
function loadCm(a, b){
  const k = a + '/' + b;
  if(!CMD[k]) CMD[k] = fetch('data/com/' + k + '.json?v=' + APPV).then(r => { if(!r.ok) throw 0; return r.json(); }).catch(() => { delete CMD[k]; return null; });
  return CMD[k];
}
function openComment(b, c, v){ state.cm = {b, c:Math.max(1, c || 1), v:v || 0}; go('comentarios'); }
function vComment(V){
  const B = BIBLE(), cur = state.cm || (state.cm = {b:S.prof.last.b, c:S.prof.last.c || 1, v:0});
  if(cur.c < 1) cur.c = 1;
  const {b, c} = cur;
  V.innerHTML = `<section class="band"><div class="wrap" style="max-width:820px">
   <h1>Comentario bíblico</h1>
   <div class="rbar" style="grid-template-columns:minmax(0,1fr) 5.5em">
     <select id="cmB" aria-label="Libro">${BOOKS.map(([n], i) => `<option value="${i+1}" ${i+1 === b ? 'selected' : ''}>${n}</option>`).join('')}</select>
     <select id="cmC" aria-label="Capítulo">${B[b-1].map((_, i) => `<option value="${i+1}" ${i+1 === c ? 'selected' : ''}>${i+1}</option>`).join('')}</select>
   </div>
   <div class="row" id="cmA" style="margin-top:12px" role="tablist" aria-label="Comentarista"></div>
   <div class="note small" id="cmNote" style="margin:14px 0"></div>
   <div id="cmOut"><p class="mute">Cargando el comentario…</p></div>
   <div class="row" style="justify-content:space-between;margin-top:18px"><button id="cmP">← Anterior</button><button id="cmR">Leer ${esc(refName(b, c))}</button><button id="cmN">Siguiente →</button></div>
  </div></section>`;
  $('#cmB').onchange = e => { state.cm = {b:+e.target.value, c:1, v:0}; render(); window.scrollTo(0, 0); };
  $('#cmC').onchange = e => { state.cm = {b, c:+e.target.value, v:0}; render(); window.scrollTo(0, 0); };
  const step = d => { let nb = b, nc = c + d; if(nc < 1){ nb = b - 1; if(nb < 1) return; nc = B[nb-1].length; } else if(nc > B[b-1].length){ nb = b + 1; if(nb > 66) return; nc = 1; } state.cm = {b:nb, c:nc, v:0}; render(); window.scrollTo(0, 0); };
  $('#cmP').onclick = () => step(-1); $('#cmN').onclick = () => step(1);
  $('#cmR').onclick = () => openPassage(b, c, cur.v || undefined);
  loadCob().then(cob => {
    if(state.cm !== cur || !$('#cmA')) return;
    const has = a => (cob[a] && cob[a][b] || []).includes(c);
    const avail = Object.keys(CMA).filter(has);
    let a = localStorage.getItem('bb.cmA') || 'poole';
    if(!has(a)) a = avail[0] || a;
    $('#cmA').innerHTML = Object.keys(CMA).filter(x => x !== 'barnes' || b > 39).map(x => `<button role="tab" data-a="${x}" class="${x === a ? 'pri' : ''}" aria-selected="${x === a}" ${has(x) ? '' : 'disabled title="Aún no traducido para este capítulo"'}>${CMA[x].n}</button>`).join('');
    $('#cmA').querySelectorAll('button').forEach(bt => bt.onclick = () => { try{ localStorage.setItem('bb.cmA', bt.dataset.a); }catch(e){} render(); });
    $('#cmNote').innerHTML = `${CMA[a].d} Traducción al español: <a href="https://somadapalavra.com.br/es/" target="_blank" rel="noopener">La suma de la Palabra</a> (somadapalavra.com.br), CC BY 4.0; original en dominio público. Son comentaristas protestantes de tradición trinitaria: en temas como la Deidad o la fórmula bautismal pueden diferir de la doctrina apostólica unicitaria. Úsalo como recurso de estudio, siempre a la luz de las Escrituras.`;
    const out = $('#cmOut');
    if(!avail.length){ out.innerHTML = `<p class="mute">Este capítulo todavía no está traducido al español. La traducción de estos comentarios avanza cada noche; mientras tanto puedes ver otros libros.</p>`; return; }
    loadCm(a, b).then(d => {
      if(state.cm !== cur || !$('#cmOut')) return;
      const rows = (d || []).filter(r => r[0] === c);
      if(!rows.length){ out.innerHTML = '<p class="mute">No se pudo cargar el comentario de este capítulo.</p>'; return; }
      out.innerHTML = rows.map((r, i) => {
        const long = r[2].length > 700, open = !long || r[1] === cur.v;
        return `<article class="card mh ${open ? 'open' : ''}" data-i="${i}" data-v="${r[1]}">
          <div class="mh-h"><h3>${esc(refName(b, c))}:${r[1]}</h3><span class="mute small">${Math.round(r[2].split(/\s+/).length / 200) || 1} min</span></div>
          <div class="mh-b">${mhParas(r[2])}</div>
          ${long ? `<div class="row mh-a"><button class="mh-more">${open ? 'Mostrar menos' : 'Leer todo'}</button></div>` : ''}
        </article>`;
      }).join('') + `<p class="small mute" style="margin-top:14px">${CMA[a].n} · Traducción: La suma de la Palabra (somadapalavra.com.br), CC BY 4.0.</p>`;
      out.querySelectorAll('.mh-more').forEach(btn => btn.onclick = () => { const card = btn.closest('.mh'); card.classList.toggle('open'); btn.textContent = card.classList.contains('open') ? 'Mostrar menos' : 'Leer todo'; });
      const tgt = cur.v && (out.querySelector(`.mh[data-v="${cur.v}"]`) || [...out.querySelectorAll('.mh')].reverse().find(x => +x.dataset.v < cur.v));
      if(tgt) setTimeout(() => tgt.scrollIntoView({block:'start', behavior:'smooth'}), 60);
    });
  });
}
const mhParas = t => t.split(/\n\s*\n/).map(x => x.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean)
  .reduce((a, p) => { if(a.length && /^[a-záéíóúñü(]/.test(p) && !/[.:;!?»)]$/.test(a[a.length-1])) a[a.length-1] += ' ' + p; else a.push(p); return a; }, [])
  .map(p => `<p>${esc(p)}</p>`).join('');

/* ---- Videos ---- */
const VREC = [
  ['R7pMLtr0bJ0', 'Cómo se construye la vida cristiana', 'Predicación', 'Álvaro Torres', ''],
  ['czpdqgpfeZA', 'El Espíritu Santo', 'Predicación', 'Álvaro Torres', 'Hch 2:4'],
  ['dXhaPI_bf4E', 'Uno en la doctrina (Convención IPUC «Somos UNO» 2019)', 'Predicación', 'Álvaro Torres', 'Ef 4:4-6'],
  ['QO4msyDj57k', 'Toda potestad me es dada (Convención IPUC Cali 2015)', 'Predicación', 'Álvaro Torres', 'Mt 28:18'],
  ['J9hbaMEW_lY', 'Ser hijos de Dios', 'Predicación', 'Álvaro Torres', 'Jn 1:12'],
  ['EwM5xqXj0gQ', '¿Cuál es el verdadero evangelio?', 'Predicación', 'Eliseo Duarte', ''],
  ['6k5wIELoQDs', 'Doctrina del nuevo nacimiento', 'Predicación', 'Eliseo Duarte', 'Jn 3:5'],
  ['4wkLG7l-wOE', '¿Qué es el Reino de Dios?', 'Predicación', 'Eliseo Duarte', ''],
  ['mZ7Q6jgoIpc', 'La oración', 'Predicación', 'Eliseo Duarte', ''],
  ['mzxkw03FbgQ', 'El día del Señor', 'Predicación', 'Eliseo Duarte', ''],
  ['2pNUDNVVDX8', '¿Quién te dijo que así es Dios?', 'Predicación', 'Wilson Rojas', ''],
  ['QWyImUUdDQ4', 'Él viene por su iglesia', 'Predicación', 'Wilson Rojas', ''],
  ['kxEtHFYR-IU', 'Podemos clamar: ¡Abba, Padre!', 'Predicación', 'Wilson Rojas', 'Ro 8:15'],
  ['fAVnY0ODsG8', 'Cómo sanar tu corazón, perdonar y ser libre (video corto)', 'Predicación', 'Wilson Rojas', ''],
  ['JRmanR4cKEo', 'Dios te ama y tiene planes para tu vida (video corto)', 'Predicación', 'Wilson Rojas', ''],
  ['_2cRTWs9ZNM', 'Jesús es el mayor de todos', 'Predicación', 'Jhon Fabio García', ''],
  ['XTwXk5inj5Y', '¿En dónde está tu confianza?', 'Predicación', 'Jhon Fabio García', ''],
  ['d4ws3Iw_HKY', 'La segunda venida de Cristo', 'Predicación', 'Jhon Fabio García', ''],
  ['gBJ1MdUHTGw', 'Un día en tus atrios (2017)', 'Predicación', 'Jhon Fabio García', 'Sal 84:10'],
  ['t28JOHW9I50', 'La casa abandonada', 'Predicación', 'David Alomía', 'Hag 1:9-11'],
  ['8BTlEM3WOKo', 'Un llamado solo para los sedientos', 'Predicación', 'David Alomía', ''],
  ['KmrOksCo1Mw', 'Aviva el fuego del don de Dios', 'Predicación', 'David Alomía', '2 Ti 1:6'],
  ['YrqgntQ7Mf0', 'Avivamiento apostólico', 'Predicación', 'David Alomía', ''],
  ['HODgHe3UfsM', 'La santificación', 'Predicación', 'David Alomía', '']
].map(([yt, title, cat, by, refs], i) => ['rec' + i, {yt, title, cat, by, refs, rec:true}]);
const vAny = id => S.videos[id] || (VREC.find(([k]) => k === id) || [])[1];
const VCATS = ['Predicación', 'Estudio bíblico', 'Alabanza', 'Testimonio', 'Enseñanza', 'Otro'];
function ytId(u){
  u = (u || '').trim(); let m;
  if((m = u.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/))) return m[1];
  if(/^[\w-]{11}$/.test(u)) return u;
  return '';
}
function ytStart(u){ const m = (u || '').match(/[?&](?:t|start)=(\d+)(s)?/); return m ? +m[1] : 0; }
function vVideos(V){
  const q = norm(state.vq || ''), cat = state.vcat || '';
  const all = Object.entries(S.videos).sort((a, z) => z[1].t - a[1].t);
  const list = all.filter(([, x]) => (!cat || x.cat === cat) && (!q || norm(x.title + ' ' + (x.note || '') + ' ' + (x.refs || '') + ' ' + (x.by || '')).includes(q)));
  const cats = VCATS.filter(c => all.concat(VREC).some(([, x]) => x.cat === c));
  V.innerHTML = `<section class="band"><div class="wrap" style="max-width:900px">
   <h1>Videos</h1>
   <p class="mute">Guarda predicaciones, estudios y alabanzas de YouTube y míralos aquí, con sus versículos y tus apuntes. <span class="small">(versión 7)</span></p>
   <form id="vAdd" class="card" style="margin:14px 0 18px">
     <label for="vUrl" style="margin-top:0">Enlace de YouTube</label>
     <input id="vUrl" inputmode="url" autocomplete="off" placeholder="https://youtu.be/…  o  https://www.youtube.com/watch?v=…">
     <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:0 12px">
       <div><label for="vTit">Título</label><input id="vTit" placeholder="Se completa solo si es posible"></div>
       <div><label for="vCat">Categoría</label><select id="vCat">${VCATS.map(c => `<option>${c}</option>`).join('')}</select></div>
       <div><label for="vRef">Versículos (opcional)</label><input id="vRef" placeholder="Hch 2:38; Jn 3:5"></div>
       <div><label for="vBy">Predicador o canal (opcional)</label><input id="vBy"></div>
     </div>
     <label for="vNote">Apuntes (opcional)</label><textarea id="vNote" style="min-height:70px" placeholder="Ideas principales, minuto importante…"></textarea>
     <div class="row" style="margin-top:12px"><button class="gold">Guardar video</button><span class="mute small" id="vMsg"></span></div>
   </form>
   ${`<div class="row" style="margin-bottom:12px"><input id="vQ" type="search" class="grow" placeholder="Buscar videos" value="${esc(state.vq || '')}" aria-label="Buscar videos">
     <div class="seg vcats"><button data-vc="" class="${!cat ? 'on' : ''}">Todos</button>${cats.map(c => `<button data-vc="${esc(c)}" class="${cat === c ? 'on' : ''}">${esc(c)}</button>`).join('')}</div></div>`}
   <h2 style="margin:8px 0 4px">Predicadores recomendados</h2>
   <p class="mute small" style="margin:0 0 12px">Prédicas de YouTube de Álvaro Torres, Eliseo Duarte, Wilson Rojas, Jhon Fabio García y David Alomía. Elige un predicador; puedes guardar cualquier video en tu lista para añadir apuntes.</p>
   <div class="seg vcats" style="margin-bottom:12px"><button data-vby="" class="${!state.vby ? 'on' : ''}">Todos</button>${[...new Set(VREC.map(([, x]) => x.by))].map(n => `<button data-vby="${esc(n)}" class="${state.vby === n ? 'on' : ''}">${esc(n)}</button>`).join('')}</div>
   <div class="vgrid">${VREC.filter(([, x]) => (!state.vby || x.by === state.vby) && (!cat || x.cat === cat) && (!q || norm(x.title + ' ' + x.refs + ' ' + x.by).includes(q))).map(([id, x]) => videoCard(id, x)).join('') || '<p class="mute">Ningún recomendado coincide.</p>'}</div>
   <h2 style="margin:28px 0 10px">Mis videos</h2>
   <div class="vgrid">${list.map(([id, x]) => videoCard(id, x)).join('') || `<p class="mute">${all.length ? 'Ningún video coincide.' : 'Aún no tienes videos propios. Pega arriba un enlace o guarda uno de los recomendados.'}</p>`}</div>
   ${inClaude() ? '<p class="mute small" style="margin-top:14px">Dentro de Claude los videos se abren en YouTube. En la app instalada desde GitHub se reproducen aquí mismo.</p>' : ''}
  </div></section>`;
  const url = $('#vUrl');
  url.oninput = async () => {
    const id = ytId(url.value); $('#vMsg').textContent = url.value && !id ? 'Ese enlace no parece de YouTube.' : '';
    if(id && !$('#vTit').value && !inClaude()){
      try{ const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id)); if(r.ok){ const j = await r.json(); if(!$('#vTit').value) $('#vTit').value = j.title || ''; if(!$('#vBy').value) $('#vBy').value = j.author_name || ''; } }catch(e){}
    }
  };
  $('#vAdd').onsubmit = e => {
    e.preventDefault(); const raw = url.value.trim(), id = ytId(raw);
    if(!id){ $('#vMsg').textContent = 'Pega un enlace de YouTube válido.'; url.focus(); return; }
    if(Object.values(S.videos).some(x => x.yt === id)){ $('#vMsg').textContent = 'Ese video ya está guardado.'; return; }
    put('videos', uid(), {yt:id, start:ytStart(raw), title:$('#vTit').value.trim().slice(0, 160) || 'Video sin título', cat:$('#vCat').value, refs:$('#vRef').value.trim().slice(0, 200), by:$('#vBy').value.trim().slice(0, 100), note:$('#vNote').value.trim().slice(0, 4000), t:now()});
    toast('Video guardado'); render();
  };
  const vq = $('#vQ'); if(vq) vq.oninput = () => { state.vq = vq.value; const pos = vq.selectionStart; render(); const n = $('#vQ'); if(n){ n.focus(); n.setSelectionRange(pos, pos); } };
  V.querySelectorAll('[data-vsave]').forEach(b => b.onclick = () => { const x = vAny(b.dataset.vsave); if(!x) return; put('videos', uid(), {yt:x.yt, start:0, title:x.title, cat:x.cat, refs:x.refs, by:x.by, note:'', t:now()}); toast('Guardado en mis videos'); render(); });
  V.querySelectorAll('[data-vby]').forEach(b => b.onclick = () => { state.vby = b.dataset.vby; render(); });
  V.querySelectorAll('[data-vc]').forEach(b => b.onclick = () => { state.vcat = b.dataset.vc; render(); });
  V.querySelectorAll('[data-play]').forEach(b => b.onclick = () => {
    const x = vAny(b.dataset.play); if(!x) return;
    if(inClaude()){ window.open('https://www.youtube.com/watch?v=' + x.yt + (x.start ? '&t=' + x.start + 's' : ''), '_blank', 'noopener'); return; }
    b.outerHTML = `<div class="vplayer"><iframe src="https://www.youtube-nocookie.com/embed/${x.yt}?autoplay=1&rel=0${x.start ? '&start=' + x.start : ''}" title="${esc(x.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
  });
  V.querySelectorAll('[data-vdel]').forEach(b => b.onclick = () => confirmBox('¿Quitar este video de tu lista?', () => { del('videos', b.dataset.vdel); render(); }, 'Quitar'));
  V.querySelectorAll('[data-vedit]').forEach(b => b.onclick = () => editVideo(b.dataset.vedit));
  bindRefs(V);
}
function refLinks(s){ return (s || '').split(/[;,]\s*/).map(r => { const x = parseRef(r); return x ? `<a href="#" class="ref" data-ref="${vid(x.b, x.c, x.v || 1)}">${esc(r.trim())}</a>` : (r.trim() ? esc(r.trim()) : ''); }).filter(Boolean).join(' · '); }
function videoCard(id, x){
  return `<article class="vcard card">
    <button class="vthumb" data-play="${id}" aria-label="Reproducir ${esc(x.title)}"><img src="https://i.ytimg.com/vi/${x.yt}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><span class="vplay">${ic('play')}</span></button>
    <div class="vinfo"><span class="pill">${esc(x.cat)}</span><h3>${esc(x.title)}</h3>${x.by ? `<p class="mute small">${esc(x.by)}</p>` : ''}
    ${x.refs ? `<p class="small">${refLinks(x.refs)}</p>` : ''}${x.note ? `<details class="small"><summary>Apuntes</summary><p style="white-space:pre-wrap">${esc(x.note)}</p></details>` : ''}
    <div class="row" style="margin-top:6px"><a class="ghost small" href="https://www.youtube.com/watch?v=${x.yt}" target="_blank" rel="noopener">Abrir en YouTube</a>${x.rec ? (Object.values(S.videos).some(v => v.yt === x.yt) ? '<span class="mute small">En mis videos ✓</span>' : `<button class="ghost" data-vsave="${id}">Guardar en mis videos</button>`) : `<button class="ghost" data-vedit="${id}">Editar</button><button class="ghost" data-vdel="${id}">Quitar</button>`}</div></div>
  </article>`;
}
function editVideo(id){
  const x = S.videos[id]; if(!x) return;
  sheet(`<h3>Editar video</h3>
   <label for="eT">Título</label><input id="eT" value="${esc(x.title)}">
   <label for="eC">Categoría</label><select id="eC">${VCATS.map(c => `<option ${c === x.cat ? 'selected' : ''}>${c}</option>`).join('')}</select>
   <label for="eR">Versículos</label><input id="eR" value="${esc(x.refs || '')}">
   <label for="eB">Predicador o canal</label><input id="eB" value="${esc(x.by || '')}">
   <label for="eN">Apuntes</label><textarea id="eN">${esc(x.note || '')}</textarea>
   <div class="row" style="margin-top:12px"><button class="pri" id="eS">Guardar</button><button id="shX">Cancelar</button></div>`);
  $('#eS').onclick = () => { put('videos', id, Object.assign({}, x, {title:$('#eT').value.trim().slice(0, 160) || x.title, cat:$('#eC').value, refs:$('#eR').value.trim().slice(0, 200), by:$('#eB').value.trim().slice(0, 100), note:$('#eN').value.trim().slice(0, 4000)})); closeSheet(); toast('Video actualizado'); render(); };
}

/* ========== Instalar como app ========== */
let INST = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const inClaude = () => !!(window.claude && window.claude.use);
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); INST = e; if(route === 'inicio') render(); });
window.addEventListener('appinstalled', () => { INST = null; toast('App instalada'); if(route === 'inicio') render(); });
function installCard(){
  if(isStandalone() || inClaude()) return '';
  if(INST) return `<div class="inst">${'<img src="icons/icon-192.png" alt="">'}<div><b>Instala la app</b><span class="mute small">Ábrela desde tu pantalla de inicio, también sin conexión.</span></div><button class="gold" id="instB">Instalar</button></div>`;
  if(isIOS()) return `<div class="inst"><img src="icons/icon-192.png" alt=""><div><b>Instala la app</b><span class="mute small">En Safari toca <b>Compartir</b> (el cuadro con la flecha) y luego <b>Agregar a pantalla de inicio</b>.</span></div></div>`;
  return '';
}
function bindInstall(V){ const b = V.querySelector('#instB'); if(b) b.onclick = async () => { if(!INST) return; INST.prompt(); try{ await INST.userChoice; }catch(e){} INST = null; render(); }; }
async function checkUpdate(manual){
  try{
    const r = await fetch('version.json?t=' + Date.now(), {cache:'no-store'}); if(!r.ok) throw 0; const j = await r.json();
    if(j.v > APPV){
      try{ if(sessionStorage.getItem('bb.upd') == j.v) return; sessionStorage.setItem('bb.upd', j.v); }catch(e){}
      if(manual) toast('Actualizando…');
      try{ const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(x => x.unregister())); }catch(e){}
      try{ const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }catch(e){}
      location.replace(location.pathname + '?u=' + j.v + location.hash); return;
    }
    if(manual) toast('Ya tienes la versión más reciente (' + APPV + ')');
  }catch(e){ if(manual) toast('No se pudo comprobar. Revisa tu conexión.'); }
}
if(!inClaude() && location.protocol === 'https:') window.addEventListener('load', () => setTimeout(() => checkUpdate(false), 1500));
document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible' && !inClaude() && location.protocol === 'https:') checkUpdate(false); });
if('serviceWorker' in navigator && !inClaude() && (location.protocol === 'https:' || location.hostname === 'localhost')){ window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'}).then(rg => rg.update()).catch(() => {}); let rl = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if(rl) return; rl = true; location.reload(); }); }); }

/* ========== Arranque ========== */
async function loadBible(){
  const res = await fetch('data/rv1909.json');
  const reader = res.body && res.body.getReader ? res.body.getReader() : null;
  if(!reader) return res.json();
  const chunks = []; let got = 0;
  for(;;){ const {done, value} = await reader.read(); if(done) break; chunks.push(value); got += value.length; $('#prog').textContent = 'Cargando la Biblia… ' + Math.min(99, Math.round(got / 39000)) + '%'; }
  const all = new Uint8Array(got); let o = 0; chunks.forEach(c => { all.set(c, o); o += c.length; });
  return JSON.parse(new TextDecoder().decode(all));
}
(async () => {
  route = location.hash.slice(1) || 'inicio';
  paintNav();
  try{ VERS.rv1909.data = await loadBible(); }
  catch(e){ $('#prog').textContent = 'No se pudo cargar. Recarga la página.'; return; }
  try{ const r = await fetch('data/diccionario.json'); DICT = await r.json(); DICT.forEach((e, i) => e.f.forEach(f => (DIDX[f] = DIDX[f] || []).push(i))); }catch(e){}
  try{ (await idbAll()).forEach(x => { if(x && x.id && x.data) VERS[x.id] = x; }); }catch(e){}
  for(const id of [S.prof.ver, S.prof.cmp]) if(id && VERS[id] && !VERS[id].data) await ensureVer(id);
  render();
  const sp = $('#loading'), done = () => { try{ sessionStorage.setItem('bb.sp', '1'); }catch(e){} sp.classList.add('out'); setTimeout(() => sp.remove(), 450); };
  let seen = false; try{ seen = !!sessionStorage.getItem('bb.sp'); }catch(e){}
  if(seen) sp.remove(); else { const g = $('#spGo'); g.disabled = false; g.innerHTML = 'Comenzar ' + ic('abajo', 'rot'); g.onclick = done; g.focus(); }
  connect();
  loadPlaces().then(() => { if(route === 'atlas') render(); }).then(loadPeople);
})();
}
