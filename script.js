'use strict';

/* AulaQuest - banco y lógica basados únicamente en English Workbook 1, unidades 5 y 6. */
const STORAGE_KEY = 'aulaquest_english_workbook_v1';
const ATTEMPT_SIZE = 8; // Siempre menor al máximo solicitado de 20 preguntas por tema.

const TOPICS = [
  {
    id: 'simple-present', unit: 'Unidad 5', title: '5.1 Simple Present', icon: '✎', pages: '63–66',
    description: 'Usos del presente simple, formas afirmativa y negativa, vocabulario y rutinas.',
    subtopics: [
      { id: 'uso', title: 'Uso del presente simple', note: 'Se utiliza para hablar de cosas que hacemos regularmente y de hechos o verdades generales.', bullets: ['Things we do regularly.', 'Facts or general truths.'], examples: ['I play soccer.'] },
      { id: 'afirmativa', title: 'Forma afirmativa', note: 'Con I, You, We y They se usa el verbo en forma base. Con He, She e It se añade -s o -es al verbo.', bullets: ['I/You/We/They + verb (base form).', 'He/She/It + verb + s/-es.'], examples: ['I play soccer.', 'She plays soccer.'] },
      { id: 'negativa', title: 'Forma negativa', note: 'I/You/We/They usan don’t + verbo base. He/She/It usan doesn’t + verbo base.', bullets: ["I/You/We/They + don't + verb.", "He/She/It + doesn't + verb."], examples: ["I don't like homework.", "He doesn't like homework."] },
      { id: 'vocabulario', title: 'Vocabulary: Simple Present', note: 'El cuaderno reúne verbos y expresiones para hablar de actividades y hábitos.', bullets: ['eat, work, study, read, write, cook, clean, sleep.', 'dance, sing, run, walk, swim, learn, teach, ask, help.', 'speak, call, tell, listen to music, take photos, buy, want, like, love, hate, need.'], examples: ['I eat breakfast at 7:00 a.m.', 'Miguel takes the bus at 8:00 a.m.'] }
    ],
    flashcards: [
      ['¿Para qué se usa el simple present?', 'Para hablar de actividades regulares y hechos o verdades generales.'],
      ['¿Qué forma se usa con I / You / We / They?', 'Verbo en forma base.'],
      ['¿Qué forma se usa con He / She / It en afirmativo?', 'Verbo + -s o -es.'],
      ['¿Cómo se forma la negativa con He / She / It?', "He/She/It + doesn't + verbo en forma base."],
      ['Menciona verbos del vocabulario de la unidad.', 'eat, work, study, read, write, cook, clean, sleep, dance, sing, run, walk, swim, learn, teach, ask, help, speak, call, tell, buy, want, like, love, hate, need.']
    ]
  },
  {
    id: 'questions-habits', unit: 'Unidad 5', title: '5.2 Questions About Habits', icon: '?', pages: '67–69',
    description: 'Preguntas Yes/No y Wh-questions en presente simple para hablar de hábitos.',
    subtopics: [
      { id: 'yes-no', title: 'Yes/No Questions', note: 'Son preguntas que pueden responderse con yes o no.', bullets: ['Estructura: Do/Does + subject + base verb + ...?', 'Con You: Do you play soccer? — Yes, I do. / No, I don’t.', 'Con He: Does he eat breakfast? — Yes, he does. / No, he doesn’t.'], examples: ['Do you eat breakfast?', 'Does your mom work late?'] },
      { id: 'wh', title: 'Wh-Questions', note: 'Piden información específica, no solamente una respuesta de yes o no.', bullets: ['Estructura: Wh-word + do/does + subject + base verb + ...?', 'Los ejemplos del cuaderno incluyen What y Where.'], examples: ['What do you eat for lunch?', 'Where do you go on weekends?'] },
      { id: 'habitos', title: 'Preguntas sobre rutinas', note: 'Las actividades proponen preguntar sobre horarios, desayuno, ejercicio, agua, música, actividades antes de dormir, pasatiempos y actividades después de la escuela.', bullets: ['What time do you wake up?', 'What do you eat for breakfast?', 'How often do you exercise?'], examples: ['Do you listen to music daily?', 'What do you do after school?'] }
    ],
    flashcards: [
      ['¿Qué respuesta admite una Yes/No question?', 'Una respuesta con yes o no.'],
      ['¿Cuál es la estructura Yes/No?', 'Do/Does + subject + base verb + ...?'],
      ['¿Qué solicitan las Wh-questions?', 'Información específica.'],
      ['¿Cuál es la estructura Wh-question?', 'Wh-word + do/does + subject + base verb + ...?'],
      ['Da un ejemplo de pregunta sobre hábitos.', 'What time do you wake up? / What do you eat for breakfast? / How often do you exercise?']
    ]
  },
  {
    id: 'frequency', unit: 'Unidad 5', title: '5.3 Adverbs of Frequency', icon: '◷', pages: '70–71',
    description: 'Adverbios que indican con qué frecuencia ocurre una acción o hábito.',
    subtopics: [
      { id: 'escala', title: 'Adverbs of Frequency', note: 'Los adverbios indican qué tan a menudo sucede algo y se usan con el presente simple.', bullets: ['Always: 100% of the time.', 'Usually: around 80–90% of the time.', 'Often: around 70% of the time.', 'Sometimes: around 50% of the time.', 'Rarely: around 10–20% of the time.', 'Never: 0% of the time.'], examples: ['I always eat breakfast.', 'She usually walks to school.', 'They often play soccer.', 'We sometimes go to the park.', 'He rarely eats junk food.', 'I never drink soda.'] },
      { id: 'uso', title: 'Uso en rutinas', note: 'Se emplean para describir acciones regulares y hábitos diarios.', bullets: ['El cuaderno pide escribir acciones usando always, usually, often o sometimes.', 'Los ejemplos se presentan en presente simple.'], examples: ['I always eat breakfast.', 'I never drink soda.'] },
      { id: 'rutina', title: 'Build a Routine', note: 'La actividad propone crear un personaje y escribir seis oraciones sobre su rutina usando simple present y al menos tres adverbios de frecuencia.', bullets: ['always, usually, often, sometimes, never.'], examples: ['My character’s name is Max. He wakes up at 3:00 a.m. every morning.'] }
    ],
    flashcards: [
      ['¿Qué porcentaje representa always?', '100% del tiempo.'],
      ['¿Qué porcentaje aproximado representa usually?', 'Alrededor de 80–90% del tiempo.'],
      ['¿Qué porcentaje aproximado representa often?', 'Alrededor de 70% del tiempo.'],
      ['¿Qué porcentaje aproximado representa sometimes?', 'Alrededor de 50% del tiempo.'],
      ['¿Qué porcentaje representa never?', '0% del tiempo.']
    ]
  },
  {
    id: 'time-connectors', unit: 'Unidad 5', title: '5.4 Time Prepositions + Connectors', icon: '◫', pages: '72–74',
    description: 'Uso de in, on y at; conectores and, but y then para organizar ideas y horarios.',
    subtopics: [
      { id: 'prepositions', title: 'Prepositions of Time', note: 'In, on y at se utilizan con diferentes expresiones de tiempo según qué tan específica sea la referencia.', bullets: ['IN: months, years, centuries and parts of the day.', 'ON: specific days, dates and special days.', 'AT: clock times, holidays without “day” and specific moments.'], examples: ['In June, in 2024, in the morning.', 'On Monday, on July 4th, on my birthday.', 'At 7:00 a.m., at Christmas, at night.'] },
      { id: 'connectors', title: 'Connectors: and, but, then', note: 'Los conectores unen ideas en una oración o párrafo y ayudan a que el discurso sea natural, organizado y claro.', bullets: ['AND: agrega ideas similares o relacionadas.', 'BUT: muestra contraste o diferencia.', 'THEN: muestra la siguiente acción o paso.'], examples: ['I like music and movies.', "I study hard, but I don't like tests.", 'I eat breakfast, then I go to school.'] },
      { id: 'schedule', title: 'Plan Your Week', note: 'La actividad combina preposiciones de tiempo y conectores al completar oraciones sobre horarios semanales.', bullets: ['Usa in, on y at según la expresión de tiempo.', 'Usa and, but y then para relacionar ideas.'], examples: ['I have English class on Monday at 4:00 p.m.'] }
    ],
    flashcards: [
      ['¿Con qué expresiones se usa in?', 'Meses, años, siglos y partes del día.'],
      ['¿Con qué expresiones se usa on?', 'Días específicos, fechas y días especiales.'],
      ['¿Con qué expresiones se usa at?', 'Horas del reloj, holidays sin “day” y momentos específicos.'],
      ['¿Qué función tiene but?', 'Mostrar contraste o diferencia.'],
      ['¿Qué función tiene then?', 'Mostrar la siguiente acción o paso.']
    ]
  },
  {
    id: 'can-could', unit: 'Unidad 5', title: '5.4.3 Can / Could for Abilities', icon: '↗', pages: '75–76',
    description: 'Uso de los verbos modales can y could para expresar habilidades presentes y pasadas.',
    subtopics: [
      { id: 'uso-modal', title: 'Can and Could', note: 'Can habla de habilidades presentes. Could habla de habilidades pasadas y también se usa para solicitudes amables o posibilidades.', bullets: ['Can: present abilities.', 'Could: past abilities; polite requests or possibilities.'], examples: ['She can run fast.', 'I could speak two languages when I was five.'] },
      { id: 'formas', title: 'Affirmative, Negative and Question', note: 'Después de can/could se utiliza un verbo simple en forma base. El modal no cambia según el sujeto.', bullets: ['Affirmative: Subject + can/could + simple present verb.', "Negative: Subject + can/could + not + simple present verb (can't / couldn't).", 'Question: Can/Could + subject + simple present verb?'], examples: ["I can't lift heavy boxes.", "She couldn't remember names well.", 'Can you swim?'] },
      { id: 'abilities', title: 'Tipos de habilidades', note: 'La actividad menciona habilidades físicas, cognitivas y sociales.', bullets: ['Physical skills.', 'Cognitive skills.', 'Social skills.'], examples: ['She can run fast.', 'He can solve difficult problems.', 'Can they join the group?'] }
    ],
    flashcards: [
      ['¿Para qué se usa can?', 'Para hablar de habilidades presentes.'],
      ['¿Para qué se usa could?', 'Para habilidades pasadas, solicitudes amables o posibilidades.'],
      ['¿Cómo se forma una afirmación?', 'Subject + can/could + simple present verb.'],
      ['¿Cómo se forma una pregunta?', 'Can/Could + subject + simple present verb?'],
      ['¿Qué tipos de habilidades menciona la actividad?', 'Physical, cognitive and social skills.']
    ]
  },
  {
    id: 'countable', unit: 'Unidad 6', title: '6.1 Countable and Uncountable Nouns', icon: '▤', pages: '77–80',
    description: 'Diferencias entre sustantivos que se pueden contar y los que no se cuentan individualmente.',
    subtopics: [
      { id: 'countable-nouns', title: '6.1.1 Countable Nouns', note: 'Son cosas que se pueden contar una por una. Se pueden usar formas singular y plural.', bullets: ['Ejemplos: pens, bananas, people, books, cars.', 'Se puede decir: one apple, two apples, three apples.', 'También: a chair, some chairs, many chairs.', 'Usan a/an, many y how many.'], examples: ['I have three pencils in my bag.', 'How many cookies did you eat?'] },
      { id: 'uncountable-nouns', title: '6.1.2 Uncountable Nouns', note: 'Son cosas que no se pueden contar individualmente; a menudo son líquidos, materiales o ideas abstractas.', bullets: ['Ejemplos: water, honey, rice, sugar, information, time.', 'No se dice “one milk, two milks” ni “a homework”.', 'No usan a/an ni formas plurales.', 'Se usan some, much y how much.'], examples: ['I drink some water after practice.', 'How much sugar do you want in your tea?'] },
      { id: 'cafeteria', title: '6.1.3 What’s in the School Cafeteria?', note: 'La actividad pide clasificar elementos de la cafetería escolar como countable o uncountable nouns.', bullets: ['La página 80 muestra una tabla vacía para separar COUNTABLES y UNCOUNTABLES.'], examples: ['La lista de ejemplos de las páginas anteriores incluye bananas, books, water y rice.'] }
    ],
    flashcards: [
      ['¿Qué son los countable nouns?', 'Cosas que se pueden contar una por una.'],
      ['¿Qué son los uncountable nouns?', 'Cosas que no se pueden contar individualmente; suelen ser líquidos, materiales o ideas abstractas.'],
      ['Menciona ejemplos de countable nouns.', 'pens, bananas, people, books, cars.'],
      ['Menciona ejemplos de uncountable nouns.', 'water, honey, rice, sugar, information, time.'],
      ['¿Qué no usan los uncountable nouns?', 'No usan a/an ni formas plurales.']
    ]
  },
  {
    id: 'quantifiers', unit: 'Unidad 6', title: '6.2 How Much / How Many + Quantifiers', icon: '≋', pages: '81–82',
    description: 'Preguntas para conocer cantidades y cuantificadores para expresar cantidades no específicas.',
    subtopics: [
      { id: 'how-much-many', title: 'How Much / How Many', note: 'Se utilizan para preguntar por una cantidad. La elección depende del tipo de sustantivo.', bullets: ['HOW MUCH: se usa con uncountable nouns.', 'HOW MANY: se usa con countable nouns.'], examples: ['How much sugar do you want in your tea?', 'How many cookies did you eat?'] },
      { id: 'quantifier-table', title: 'Quantifiers', note: 'Some, a few, a little y a lot (of) sirven para hablar de cantidades no específicas.', bullets: ['A lot (of): con contables e incontables; cantidad grande.', 'Some: con contables e incontables; cantidad no especificada.', 'A few: con sustantivos contables; cantidad pequeña.', 'A little: con sustantivos incontables; cantidad pequeña.'], examples: ['I drink a lot of coffee.', 'There are some oranges.', 'I have a few horror books.', 'She has a little bit of sugar with her tea.'] },
      { id: 'shopping', title: '6.2.1 Let’s Go Shopping!', note: 'La actividad propone planear un picnic y utilizar sustantivos contables e incontables junto con palabras de cantidad.', bullets: ['Drinks: water, juice, soda (uncountable).', 'Snacks: sandwiches, chips, fruit (mix of countable/uncountable).', 'Desserts: cookies, cake, chocolate (mix of countable/uncountable).', 'Supplies: cups, plates, napkins (countable).'], examples: ['We need some water and a few bottles of soda.'] }
    ],
    flashcards: [
      ['¿Con qué se usa how much?', 'Con uncountable nouns.'],
      ['¿Con qué se usa how many?', 'Con countable nouns.'],
      ['¿Qué significa a lot of?', 'Una cantidad grande; se usa con contables e incontables.'],
      ['¿Qué diferencia hay entre a few y a little?', 'A few se usa con contables; a little, con incontables.'],
      ['¿Qué ejemplo de picnic aparece en el cuaderno?', 'We need some water and a few bottles of soda.']
    ]
  }
];

function question(id, topic, subtopic, level, type, prompt, options, answer, explanation, page, instruction, pairs) {
  return { id, topic, subtopic, level, type, prompt, options: options || [], answer, explanation, page, instruction: instruction || '', pairs: pairs || null };
}

const QUESTIONS = [
  // 5.1 Simple Present · páginas 63–66
  question('sp01','simple-present','uso',1,'choice','¿Para qué se utiliza el simple present según el cuaderno?', ['Para hablar de acciones regulares y hechos generales.','Únicamente para describir acciones pasadas.','Solo para hacer preguntas de cantidad.'], 'Para hablar de acciones regulares y hechos generales.','El cuaderno indica que el presente simple habla de cosas que hacemos regularmente y de hechos o verdades generales.','63'),
  question('sp02','simple-present','afirmativa',1,'tf','Con I, You, We y They se utiliza el verbo en forma base en una oración afirmativa.', [], true,'La estructura mostrada es I/You/We/They + verb (base form).','63'),
  question('sp03','simple-present','afirmativa',2,'choice','¿Qué forma afirmativa corresponde a She?', ['She + verbo en forma base sin cambio.','She + verbo + s/-es.','She + do + verbo.'], 'She + verbo + s/-es.','El cuaderno muestra: He/She/It + verb + s/-es.','63'),
  question('sp04','simple-present','afirmativa',2,'fill','Completa el ejemplo del cuaderno: “She ____ soccer.”', [], ['plays'],'Con She, el verbo play toma la terminación -s: plays.','63','Escribe la palabra que falta.'),
  question('sp05','simple-present','negativa',3,'tf','En la negativa con He, She o It, después de doesn’t se utiliza el verbo en forma base.', [], true,'La estructura del cuaderno es He/She/It + doesn’t + verb.','64'),
  question('sp06','simple-present','negativa',3,'match','Relaciona cada grupo de sujetos con el auxiliar de la forma negativa.', [], ['don’t','doesn’t'],'I/You/We/They se relacionan con don’t; He/She/It con doesn’t.','64','Selecciona el auxiliar correcto para cada grupo.', [{left:'I / You / We / They',right:'don’t'},{left:'He / She / It',right:'doesn’t'}]),
  question('sp07','simple-present','negativa',4,'choice','¿Cuál oración sigue la estructura negativa que presenta el cuaderno?', ["She doesn't play soccer.","She doesn't plays soccer.",'She not play soccer.'], "She doesn't play soccer.",'Después de doesn’t se usa el verbo en forma base, sin añadir -s/-es.','64'),
  question('sp08','simple-present','vocabulario',4,'choice','¿Cuál de estas opciones contiene únicamente verbos o expresiones del vocabulario de la unidad?', ['read, write, cook, clean, sleep','blue, tall, cold, happy','table, window, pencil, door'], 'read, write, cook, clean, sleep','El vocabulario de la página incluye read, write, cook, clean y sleep, entre otros verbos.','64'),
  question('sp09','simple-present','afirmativa',5,'match','Relaciona cada forma del presente simple con su estructura.', [], ['Subject + base verb','Subject + verb + s/-es','Subject + don’t/doesn’t + base verb'],'El cuaderno distingue la forma base para I/You/We/They, -s/-es para He/She/It y el auxiliar don’t/doesn’t en negativo.','63–64','Relaciona cada descripción con la estructura.', [{left:'Afirmativa: I / You / We / They',right:'Subject + base verb'},{left:'Afirmativa: He / She / It',right:'Subject + verb + s/-es'},{left:'Negativa',right:'Subject + don’t/doesn’t + base verb'}]),
  question('sp10','simple-present','uso',5,'choice','¿Qué par de oraciones corresponde a los ejemplos de presente simple que aparecen en el material?', ['I play soccer. / She plays soccer.','I played soccer. / She will play soccer.','I am playing soccer. / She was playing soccer.'], 'I play soccer. / She plays soccer.','Estos dos ejemplos aparecen juntos al explicar las formas afirmativas para distintos sujetos.','63'),

  // 5.2 Questions about habits · páginas 67–69
  question('qh01','questions-habits','yes-no',1,'tf','Las Yes/No questions se pueden responder con yes o no.', [], true,'El cuaderno señala que estas preguntas pueden responderse con yes o no.','67'),
  question('qh02','questions-habits','wh',1,'choice','¿Qué tipo de información solicitan las Wh-questions?', ['Información específica.','Solo una respuesta de yes o no.','Una cantidad con how much únicamente.'], 'Información específica.','El material explica que estas preguntas piden información específica, no solo yes o no.','68'),
  question('qh03','questions-habits','yes-no',2,'fill','Completa la pregunta del ejemplo: “____ you play soccer?”', [], ['do'],'El ejemplo de la página 67 es “Do you play soccer?”.','67','Escribe el auxiliar que falta.'),
  question('qh04','questions-habits','yes-no',2,'match','Relaciona el sujeto con el auxiliar que inicia la pregunta.', [], ['Do','Does'],'La tabla muestra Do con You y Does con He.','67','Selecciona el auxiliar correspondiente.', [{left:'You',right:'Do'},{left:'He',right:'Does'}]),
  question('qh05','questions-habits','wh',3,'choice','¿Cuál es la estructura de una Wh-question que presenta el cuaderno?', ['Wh-word + do/does + subject + base verb + ...?','Do/Does + subject + Wh-word + verb + ...?','Wh-word + subject + verb + -s + ...?'], 'Wh-word + do/does + subject + base verb + ...?','La página 68 muestra la estructura Wh-word + do/does + subject + base verb + ...?','68'),
  question('qh06','questions-habits','yes-no',3,'choice','¿Cuál es la respuesta afirmativa que corresponde al ejemplo “Does he eat breakfast?”?', ['Yes, he does.','Yes, he do.','Yes, he is.'], 'Yes, he does.','La tabla de la página 67 presenta: Does he eat breakfast? — Yes, he does.','67'),
  question('qh07','questions-habits','wh',4,'tf','“Where do you go on weekends?” es un ejemplo de Wh-question.', [], true,'El cuaderno la presenta como ejemplo de Wh-question; pregunta por un lugar o información específica.','68'),
  question('qh08','questions-habits','habitos',4,'match','Relaciona cada pregunta de la actividad con el tema que solicita.', [], ['Hora de despertar','Alimentos del desayuno','Frecuencia del ejercicio'],'Las preguntas del cuaderno son What time do you wake up?, What do you eat for breakfast? y How often do you exercise?','65','Relaciona cada pregunta con la información que busca.', [{left:'What time do you wake up?',right:'Hora de despertar'},{left:'What do you eat for breakfast?',right:'Alimentos del desayuno'},{left:'How often do you exercise?',right:'Frecuencia del ejercicio'}]),
  question('qh09','questions-habits','yes-no',5,'choice','¿Cuál opción presenta correctamente la pregunta y la respuesta negativa del ejemplo del cuaderno?', ["Does he eat breakfast? — No, he doesn't.",'Do he eat breakfast? — No, he don’t.','Does he eats breakfast? — No, he isn’t.'], "Does he eat breakfast? — No, he doesn't.",'La tabla presenta la pregunta con Does y la respuesta negativa No, he doesn’t.','67'),
  question('qh10','questions-habits','wh',5,'tf','Una Wh-question se construye con Wh-word + do/does + subject + verbo base.', [], true,'Esa es la estructura que aparece en la sección 5.2.1.','68'),

  // 5.3 Adverbs of Frequency · página 70
  question('af01','frequency','escala',1,'choice','¿Qué adverbio representa el 100% del tiempo?', ['Always','Sometimes','Never'], 'Always','La tabla indica Always = 100% of the time.','70'),
  question('af02','frequency','escala',1,'tf','Never representa 0% del tiempo.', [], true,'La tabla muestra Never = 0% of the time.','70'),
  question('af03','frequency','escala',2,'match','Relaciona cada adverbio con su porcentaje aproximado.', [], ['80–90%','70%','50%','10–20%'],'La tabla ofrece estos porcentajes para usually, often, sometimes y rarely.','70','Selecciona el porcentaje que corresponde.', [{left:'Usually',right:'80–90%'},{left:'Often',right:'70%'},{left:'Sometimes',right:'50%'},{left:'Rarely',right:'10–20%'}]),
  question('af04','frequency','uso',2,'choice','¿Qué indican los adverbs of frequency?', ['Qué tan a menudo sucede algo.','En qué lugar sucede algo.','Cuántos objetos existen.'], 'Qué tan a menudo sucede algo.','El texto indica que muestran how often something happens y describen acciones regulares y hábitos diarios.','70'),
  question('af05','frequency','escala',3,'fill','Completa el ejemplo: “She ____ walks to school.”', [], ['usually'],'La tabla usa el ejemplo “She usually walks to school”.','70','Escribe el adverbio que falta.'),
  question('af06','frequency','escala',3,'choice','¿Qué adverbio corresponde aproximadamente al 70% del tiempo?', ['Often','Always','Rarely'], 'Often','La tabla indica Often = around 70% of the time.','70'),
  question('af07','frequency','escala',4,'match','Ordena la relación entre los extremos y los adverbios correspondientes.', [], ['100%','0%','10–20%'],'Always equivale a 100%, Never a 0% y Rarely a 10–20%.','70','Selecciona el porcentaje correcto.', [{left:'Always',right:'100%'},{left:'Never',right:'0%'},{left:'Rarely',right:'10–20%'}]),
  question('af08','frequency','escala',4,'tf','Usually representa una frecuencia aproximada de 50% del tiempo.', [], false,'Usually corresponde aproximadamente a 80–90%; Sometimes corresponde a 50%.','70'),
  question('af09','frequency','rutina',5,'choice','La actividad “Build a Routine” pide escribir seis oraciones usando simple present y al menos tres...', ['adverbs of frequency','prepositions of place','countable nouns'], 'adverbs of frequency','Las instrucciones de la página 71 piden usar simple present y al menos tres adverbs of frequency.','71'),
  question('af10','frequency','escala',5,'match','Relaciona los seis adverbios con su significado de frecuencia.', [], ['100%','80–90%','70%','50%','10–20%','0%'],'La tabla completa presenta los seis adverbios y sus porcentajes aproximados.','70','Relaciona cada adverbio con su porcentaje.', [{left:'Always',right:'100%'},{left:'Usually',right:'80–90%'},{left:'Often',right:'70%'},{left:'Sometimes',right:'50%'},{left:'Rarely',right:'10–20%'},{left:'Never',right:'0%'}]),

  // 5.4 Prepositions and connectors · páginas 72–74
  question('tc01','time-connectors','prepositions',1,'choice','¿Con qué expresiones de tiempo se utiliza in?', ['Meses, años, siglos y partes del día.','Días y fechas específicas.','Horas exactas del reloj.'], 'Meses, años, siglos y partes del día.','La tabla de la página 72 asigna in a months, years, centuries y parts of the day.','72'),
  question('tc02','time-connectors','prepositions',1,'tf','On se usa con días específicos, fechas y días especiales.', [], true,'La tabla de preposiciones indica ese uso para on.','72'),
  question('tc03','time-connectors','connectors',2,'match','Relaciona cada conector con su función.', [], ['Agregar ideas relacionadas','Mostrar contraste','Siguiente acción o paso'],'And agrega ideas similares o relacionadas; but expresa contraste; then señala la siguiente acción o paso.','73','Selecciona la función de cada conector.', [{left:'And',right:'Agregar ideas relacionadas'},{left:'But',right:'Mostrar contraste'},{left:'Then',right:'Siguiente acción o paso'}]),
  question('tc04','time-connectors','connectors',2,'choice','¿Qué conector se utiliza para mostrar contraste o diferencia?', ['But','And','Then'], 'But','La tabla define but como el conector que muestra contraste o diferencia.','73'),
  question('tc05','time-connectors','prepositions',3,'fill','Completa el ejemplo: “I have English class ____ Monday.”', [], ['on'],'El ejemplo de la actividad dice “on Monday”.','73','Escribe la preposición que falta.'),
  question('tc06','time-connectors','prepositions',3,'fill','Completa el ejemplo: “At 7:00 a.m.”. La preposición que acompaña la hora es ____.', [], ['at'],'La tabla usa at con clock times y da “At 7:00 a.m.” como ejemplo.','72','Escribe la preposición.'),
  question('tc07','time-connectors','prepositions',4,'match','Relaciona in, on y at con el tipo de expresión.', [], ['Meses / años / partes del día','Días / fechas / días especiales','Horas / momentos específicos'],'La tabla distingue in, on y at según las expresiones de tiempo.','72','Selecciona el grupo de expresiones correspondiente.', [{left:'In',right:'Meses / años / partes del día'},{left:'On',right:'Días / fechas / días especiales'},{left:'At',right:'Horas / momentos específicos'}]),
  question('tc08','time-connectors','connectors',4,'choice','En “I study hard, but I don’t like tests”, ¿qué relación expresa but?', ['Contraste entre dos ideas.','Una secuencia de acciones.','Una cantidad no específica.'], 'Contraste entre dos ideas.','El cuaderno usa esa oración para ilustrar but como contraste.','73'),
  question('tc09','time-connectors','connectors',5,'tf','En el ejemplo “I eat breakfast, then I go to school”, then presenta la acción que sigue.', [], true,'El cuaderno define then como la siguiente acción o paso y muestra ese ejemplo.','73'),
  question('tc10','time-connectors','prepositions',5,'match','Relaciona cada ejemplo del cuaderno con la preposición que lo acompaña.', [], ['in','on','at'],'In June utiliza in; On Monday utiliza on; At 7:00 a.m. utiliza at.','72','Selecciona in, on o at.', [{left:'June',right:'in'},{left:'Monday',right:'on'},{left:'7:00 a.m.',right:'at'}]),

  // 5.4.3 Can / Could · páginas 75–76
  question('cc01','can-could','uso-modal',1,'choice','¿Qué modal se usa para hablar de habilidades presentes?', ['Can','Could','Much'], 'Can','El cuaderno indica que can habla de present abilities.','75'),
  question('cc02','can-could','uso-modal',1,'tf','Could se utiliza para hablar de habilidades pasadas.', [], true,'El texto define could como modal para past abilities.','75'),
  question('cc03','can-could','formas',2,'choice','¿Cuál es la estructura afirmativa que muestra el cuaderno?', ['Subject + can/could + simple present verb','Can/could + verb + subject','Subject + can/could + verb + -s'], 'Subject + can/could + simple present verb','La tabla de formas presenta Subject + can/could + simple present verb.','75'),
  question('cc04','can-could','formas',2,'match','Relaciona cada forma con su estructura.', [], ['Subject + can/could + verb','Subject + can/could + not + verb','Can/Could + subject + verb?'],'La tabla presenta las estructuras afirmativa, negativa e interrogativa.','75','Relaciona la forma con su estructura.', [{left:'Affirmative',right:'Subject + can/could + verb'},{left:'Negative',right:'Subject + can/could + not + verb'},{left:'Question',right:'Can/Could + subject + verb?'}]),
  question('cc05','can-could','abilities',3,'choice','¿Qué ejemplo expresa una habilidad cognitiva según las categorías mencionadas en la unidad?', ['He can solve difficult problems.','She can run fast.','Can they join the group?'], 'He can solve difficult problems.','La unidad distingue habilidades físicas, cognitivas y sociales; resolver problemas corresponde al ejemplo de habilidad cognitiva.','75'),
  question('cc06','can-could','uso-modal',3,'tf','Además de habilidades pasadas, could también se usa para solicitudes amables o posibilidades.', [], true,'El texto introductorio de la página 75 menciona polite requests y possibilities.','75'),
  question('cc07','can-could','uso-modal',4,'fill','Completa el ejemplo de habilidad pasada: “I ____ speak two languages when I was five.”', [], ['could'],'El ejemplo del cuaderno utiliza could para una habilidad pasada.','75','Escribe el modal que falta.'),
  question('cc08','can-could','abilities',4,'match','Relaciona cada ejemplo con el tipo de habilidad que representa.', [], ['Physical','Cognitive','Social'],'Run fast es una habilidad física; solve difficult problems es cognitiva; join the group corresponde a social skills.','75','Selecciona el tipo correspondiente.', [{left:'She can run fast.',right:'Physical'},{left:'He can solve difficult problems.',right:'Cognitive'},{left:'Can they join the group?',right:'Social'}]),
  question('cc09','can-could','formas',5,'choice','¿Cuál opción presenta correctamente una forma negativa con el modal?', ["I can't lift heavy boxes.","I don't can lift heavy boxes.",'I can not lifts heavy boxes.'], "I can't lift heavy boxes.",'El ejemplo del cuaderno es “I can’t lift heavy boxes”; la forma negativa usa can’t + verbo base.','75'),
  question('cc10','can-could','uso-modal',5,'tf','Could se limita exclusivamente a hablar de habilidades pasadas.', [], false,'El material también indica que could puede utilizarse para solicitudes amables o posibilidades.','75'),

  // 6.1 Countable / Uncountable nouns · páginas 78–80
  question('cu01','countable','countable-nouns',1,'choice','¿Qué describe a los countable nouns?', ['Cosas que puedes contar una por una.','Cosas que no puedes contar individualmente.','Solamente líquidos.'], 'Cosas que puedes contar una por una.','La definición de countable nouns indica que son cosas que puedes contar one by one.','78'),
  question('cu02','countable','uncountable-nouns',1,'tf','Los uncountable nouns no se pueden contar individualmente.', [], true,'El cuaderno los define como cosas que no puedes contar individually.','78'),
  question('cu03','countable','countable-nouns',2,'match','Relaciona cada sustantivo con la categoría que presenta el material.', [], ['Countable','Uncountable'],'Bananas y books aparecen entre los ejemplos contables; water y rice entre los incontables.','78–79','Selecciona Countable o Uncountable.', [{left:'Bananas',right:'Countable'},{left:'Books',right:'Countable'},{left:'Water',right:'Uncountable'},{left:'Rice',right:'Uncountable'}]),
  question('cu04','countable','countable-nouns',2,'choice','¿Cuál opción contiene únicamente ejemplos de countable nouns de la página 78?', ['Pens, bananas, people, books, cars','Water, honey, rice, sugar, time','Water, information, books, honey, rice'], 'Pens, bananas, people, books, cars','La lista de ejemplos de countable nouns incluye pens, bananas, people, books y cars.','78'),
  question('cu05','countable','uncountable-nouns',3,'tf','Los uncountable nouns utilizan a/an y formas plurales.', [], false,'La nota del cuaderno dice que no usan a/an ni plural forms.','79'),
  question('cu06','countable','countable-nouns',3,'match','Relaciona cada tipo de sustantivo con los cuantificadores que muestra el cuaderno.', [], ['a/an, many, how many','some, much, how much'],'Los countable nouns usan a/an, many y how many; los uncountable nouns usan some, much y how much.','78–79','Selecciona el grupo correcto.', [{left:'Countable nouns',right:'a/an, many, how many'},{left:'Uncountable nouns',right:'some, much, how much'}]),
  question('cu07','countable','uncountable-nouns',4,'choice','¿Cuál de estos elementos aparece como uncountable noun en la lista del material?', ['Homework','Bananas','Cars'], 'Homework','La página 78 indica que no se dice “a homework”; homework se presenta como incontable.','78'),
  question('cu08','countable','countable-nouns',4,'choice','¿Qué secuencia coincide con los ejemplos de countable nouns del cuaderno?', ['one apple, two apples, three apples','one milk, two milks','a homework'], 'one apple, two apples, three apples','El cuaderno muestra esa secuencia para ilustrar que los sustantivos contables se cuentan uno por uno.','78'),
  question('cu09','countable','uncountable-nouns',5,'match','Relaciona cada ejemplo con la razón o categoría descrita.', [], ['Countable: se cuenta uno por uno','Uncountable: no se cuenta individualmente','Uncountable: idea abstracta'],'Pens se encuentra en los ejemplos contables; water es incontable y la lista incluye information como idea abstracta.','78–79','Relaciona cada elemento con la descripción.', [{left:'Pens',right:'Countable: se cuenta uno por uno'},{left:'Water',right:'Uncountable: no se cuenta individualmente'},{left:'Information',right:'Uncountable: idea abstracta'}]),
  question('cu10','countable','uncountable-nouns',5,'choice','¿Cuál afirmación reúne correctamente las reglas de los uncountable nouns?', ['No se cuentan individualmente y no usan a/an ni formas plurales.','Se cuentan uno por uno y usan many.','Siempre se escriben en plural.'], 'No se cuentan individualmente y no usan a/an ni formas plurales.','La definición y la nota de la página 79 indican ambas características.','78–79'),

  // 6.2 How Much / How Many + Quantifiers · páginas 81–82
  question('hq01','quantifiers','how-much-many',1,'choice','¿Con qué tipo de sustantivos se usa How much?', ['Uncountable nouns','Countable nouns','Únicamente nombres de personas'], 'Uncountable nouns','La tabla indica How much → uncountable nouns.','81'),
  question('hq02','quantifiers','how-much-many',1,'tf','How many se utiliza con countable nouns.', [], true,'La tabla de la página 81 indica How many → countable nouns.','81'),
  question('hq03','quantifiers','quantifier-table',2,'match','Relaciona cada cuantificador con el tipo de sustantivo indicado.', [], ['Countable y uncountable','Solo countable','Solo uncountable'],'A lot of y some se usan con ambos; a few con countable; a little con uncountable.','81','Selecciona el uso que corresponde.', [{left:'A lot (of)',right:'Countable y uncountable'},{left:'Some',right:'Countable y uncountable'},{left:'A few',right:'Solo countable'},{left:'A little',right:'Solo uncountable'}]),
  question('hq04','quantifiers','quantifier-table',2,'choice','¿Qué cuantificador indica una cantidad grande y se usa con sustantivos contables e incontables?', ['A lot (of)','A few','A little'], 'A lot (of)','La tabla define a lot (of) como large quantity y lo usa con countable & uncountable.','81'),
  question('hq05','quantifiers','quantifier-table',3,'fill','Completa el ejemplo: “I have ____ horror books.”', [], ['a few'],'El ejemplo de la tabla es “I have a few horror books”; a few se usa con countable nouns.','81','Escribe el cuantificador que falta.'),
  question('hq06','quantifiers','quantifier-table',3,'fill','Completa el ejemplo: “She has ____ bit of sugar with her tea.”', [], ['a little'],'El ejemplo del cuaderno es “She has a little bit of sugar with her tea”.','81','Escribe el cuantificador que falta.'),
  question('hq07','quantifiers','quantifier-table',4,'choice','¿Qué explica el uso de some en la tabla?', ['Una cantidad no especificada; se usa con contables e incontables.','Una cantidad pequeña solo con contables.','Una cantidad pequeña solo con incontables.'], 'Una cantidad no especificada; se usa con contables e incontables.','La tabla indica some = an unspecified amount y countable & uncountable.','81'),
  question('hq08','quantifiers','quantifier-table',4,'tf','A little se usa con countable nouns para expresar una cantidad pequeña.', [], false,'A little se utiliza con uncountable nouns; a few se utiliza con countable nouns.','81'),
  question('hq09','quantifiers','shopping',5,'choice','¿Cuál oración coincide con el ejemplo de la actividad de compras?', ['We need some water and a few bottles of soda.','We need many water and a little bottles of soda.','We need a water and two informations.'], 'We need some water and a few bottles of soda.','La actividad “Let’s Go Shopping!” presenta exactamente ese ejemplo de cantidad.','82'),
  question('hq10','quantifiers','shopping',5,'match','Relaciona cada categoría de la actividad de picnic con los ejemplos que aparecen.', [], ['Water, juice, soda — uncountable','Sandwiches, chips, fruit — mix of countable/uncountable','Cookies, cake, chocolate — mix of countable/uncountable','Cups, plates, napkins — countable'],'La tabla de compras divide los ejemplos en Drinks, Snacks, Desserts y Supplies, e indica si son contables, incontables o una mezcla.','82','Selecciona los elementos de cada categoría.', [{left:'Drinks',right:'Water, juice, soda — uncountable'},{left:'Snacks',right:'Sandwiches, chips, fruit — mix of countable/uncountable'},{left:'Desserts',right:'Cookies, cake, chocolate — mix of countable/uncountable'},{left:'Supplies',right:'Cups, plates, napkins — countable'}])
];

const LEVELS = [
  { name: 'Básico', hint: 'Reconocer conceptos, definiciones y datos explícitos.' },
  { name: 'Intermedio', hint: 'Comprender estructuras y relaciones directas.' },
  { name: 'Avanzado', hint: 'Interpretar, clasificar y comparar ideas.' },
  { name: 'Experto', hint: 'Distinguir detalles y aplicar varias reglas.' },
  { name: 'Dominio', hint: 'Integrar los puntos principales del tema.' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
let state = loadState();
let currentView = 'home';
let currentTopicId = null;
let currentReviewResult = null;
let flashIndex = 0;
let flashFlipped = false;
let currentDisplayOptions = [];
let currentMatchOptions = [];

function defaultState() {
  return {
    theme: 'light', activeTopicId: null, activeAttempt: null, lastAttemptIds: {},
    topicLevels: {}, summariesViewed: [], results: [], topicStats: {}, subtopicStats: {},
    seenQuestionIds: [], correctQuestionIds: [], wrongQuestionIds: [],
    lastTopicId: null, totalAnswered: 0
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return { ...base, ...parsed, topicLevels: parsed.topicLevels || {}, topicStats: parsed.topicStats || {}, subtopicStats: parsed.subtopicStats || {}, lastAttemptIds: parsed.lastAttemptIds || {}, results: Array.isArray(parsed.results) ? parsed.results : [], summariesViewed: Array.isArray(parsed.summariesViewed) ? parsed.summariesViewed : [], seenQuestionIds: Array.isArray(parsed.seenQuestionIds) ? parsed.seenQuestionIds : [], correctQuestionIds: Array.isArray(parsed.correctQuestionIds) ? parsed.correctQuestionIds : [], wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [] };
  } catch (error) {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    showToast('El navegador no permitió guardar el progreso. La sesión seguirá funcionando mientras esta pestaña permanezca abierta.');
    return false;
  }
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[char]));
}
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function normalizeText(value) {
  return String(value ?? '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[.!?,'";]/g, '').replace(/\s+/g, ' ');
}
function getTopic(topicId) { return TOPICS.find(topic => topic.id === topicId); }
function getQuestion(questionId) { return QUESTIONS.find(item => item.id === questionId); }
function getQuestionTypeLabel(type) { return ({ choice:'Opción múltiple', tf:'Verdadero o falso', fill:'Completar enunciado', match:'Relacionar conceptos' })[type] || 'Pregunta'; }
function getLevelLabel(level) { return LEVELS[Math.max(0, Math.min(4, level - 1))].name; }
function getTopicStats(topicId) { return state.topicStats[topicId] || { correct: 0, total: 0, attempts: 0, best: 0 }; }
function getSubtopicStats(topicId, subtopicId) { return state.subtopicStats[`${topicId}:${subtopicId}`] || { correct: 0, total: 0 }; }
function getPercent(correct, total) { return total ? Math.round((correct / total) * 100) : 0; }
function topicStatus(percent, total) {
  if (!total) return { label: 'Sin iniciar', className: 'status-learning' };
  if (percent >= 85) return { label: 'Dominado', className: 'status-mastered' };
  if (percent >= 60) return { label: 'En proceso', className: 'status-learning' };
  return { label: 'Reforzar', className: 'status-review' };
}
function overallProgress() {
  const touched = TOPICS.filter(topic => getTopicStats(topic.id).total > 0).length;
  return { touched, total: TOPICS.length, percent: Math.round((touched / TOPICS.length) * 100) };
}
function showToast(message) {
  const existing = $('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role','status');
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3500);
}
function setView(view) {
  currentView = view;
  $$('.nav-link[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === view));
  if (view === 'home') renderHome();
  if (view === 'topics') renderTopics();
  if (view === 'progress') renderProgress();
  updateSidebarProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function updateSidebarProgress() {
  const data = overallProgress();
  const bar = $('#side-progress-bar');
  const value = $('#side-progress-value');
  const count = $('#side-progress-count');
  if (bar) bar.style.width = `${data.percent}%`;
  if (value) value.textContent = `${data.percent}%`;
  if (count) count.textContent = `${data.touched} de ${data.total} temas`;
}
function setScreen(html) {
  const screen = $('#screen');
  screen.innerHTML = html;
  screen.setAttribute('aria-busy','false');
}
function pageHeading(eyebrow, title, description, action = '') {
  return `<div class="page-heading"><div><div class="eyebrow">${escapeHTML(eyebrow)}</div><h1>${escapeHTML(title)}</h1><p>${escapeHTML(description)}</p></div>${action}</div>`;
}
function renderHome() {
  const progress = overallProgress();
  const totalCorrect = state.results.reduce((sum, result) => sum + result.correct, 0);
  const totalQuestions = state.results.reduce((sum, result) => sum + result.total, 0);
  const avg = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const subtopicCount = TOPICS.reduce((sum, topic) => sum + topic.subtopics.length, 0);
  const continueButton = (state.activeAttempt || state.lastTopicId)
    ? `<button class="btn btn-light" type="button" data-action="resume">Continuar donde me quedé →</button>`
    : `<button class="btn btn-light" type="button" data-action="topics">Comenzar a estudiar →</button>`;
  const latest = state.results[0];
  const latestInfo = latest ? `<span>Último intento: ${escapeHTML(getTopic(latest.topicId)?.title || 'Tema')} · ${latest.percent}%</span>` : '<span>Tu primer intento está por comenzar.</span>';
  setScreen(`
    <section class="hero">
      <div class="hero-content">
        <div class="eyebrow">✦ TU RUTA DE APRENDIZAJE</div>
        <h1>Aprende inglés.<br>Avanza a tu ritmo.</h1>
        <p>Estudia, practica y comprueba lo que sabes de las unidades 5 y 6 de <strong>English Workbook 1</strong>. Las preguntas ajustan su dificultad según tus respuestas.</p><div class="hero-facts">7 temas <span>·</span> ${subtopicCount} subtemas <span>·</span> ${QUESTIONS.length} preguntas</div>
        ${continueButton}
      </div>
      <div class="hero-art" aria-hidden="true"><div class="hero-orbit"><div class="hero-book">✎</div></div></div>
    </section>
    <div class="stats-row">
      <div class="stat-card"><div class="stat-icon">▦</div><div><strong>7</strong><small>Bloques de estudio</small></div></div>
      <div class="stat-card"><div class="stat-icon">✓</div><div><strong>${subtopicCount}</strong><small>Subtemas detectados</small></div></div>
      <div class="stat-card"><div class="stat-icon">％</div><div><strong>${QUESTIONS.length}</strong><small>Preguntas del banco</small></div></div>
    </div>
    <div class="section-head"><div><h2>Tu espacio de estudio</h2><p>${latestInfo}</p></div><button class="text-link" type="button" data-view="topics">Ver todos los temas →</button></div>
    <div class="topic-grid">${TOPICS.slice(0,4).map(topicCardHTML).join('')}</div>
    <div class="callout"><span class="callout-icon">✦</span><div><strong>¿Cómo funciona AulaQuest?</strong>Lee el resumen, practica hasta 8 preguntas por intento y observa cómo cambia el nivel según tu desempeño reciente. Tu avance se guarda en este navegador.</div></div>
  `);
  updateSidebarProgress();
}
function topicCardHTML(topic) {
  const stats = getTopicStats(topic.id);
  const percent = getPercent(stats.correct, stats.total);
  const status = topicStatus(percent, stats.total);
  const count = QUESTIONS.filter(questionItem => questionItem.topic === topic.id).length;
  return `<article class="topic-card">
    <div class="topic-card-top"><span class="topic-symbol">${escapeHTML(topic.icon)}</span><span class="unit-tag">${escapeHTML(topic.unit)} · págs. ${escapeHTML(topic.pages)}</span></div>
    <h3>${escapeHTML(topic.title)}</h3><p>${escapeHTML(topic.description)}</p>
    <div class="topic-meta"><span>${topic.subtopics.length} subtemas · ${count} preguntas</span><span class="status-tag ${status.className}">${status.label}</span></div>
    <div class="topic-progress"><span style="width:${percent}%"></span></div>
    <div class="topic-card-actions"><button class="btn btn-small btn-outline" type="button" data-action="study" data-topic="${topic.id}">Estudiar resumen</button><button class="btn btn-small" type="button" data-action="start-quiz" data-topic="${topic.id}">Practicar quiz</button></div>
  </article>`;
}
function renderTopics() {
  const unit5 = TOPICS.filter(topic => topic.unit === 'Unidad 5');
  const unit6 = TOPICS.filter(topic => topic.unit === 'Unidad 6');
  setScreen(`${pageHeading('CONTENIDO DEL CUADERNO','Temas de estudio','Selecciona un bloque para leer su resumen, consultar tarjetas de estudio o practicar preguntas.')}
    <div class="unit-heading"><span class="unit-bullet"></span><h2>Unidad 5 · My Week, My Way</h2><small>páginas 63–76</small></div>
    <div class="topic-grid">${unit5.map(topicCardHTML).join('')}</div>
    <div class="unit-heading"><span class="unit-bullet" style="background:var(--teal)"></span><h2>Unidad 6 · Count It or Don’t!</h2><small>páginas 77–82</small></div>
    <div class="topic-grid">${unit6.map(topicCardHTML).join('')}</div>
    <div class="callout"><span class="callout-icon">ⓘ</span><div><strong>Sobre el material</strong>La aplicación utiliza los títulos, reglas y ejemplos legibles de las páginas adjuntas. La tabla de la página 80 aparece vacía en la fotografía, por lo que no se agregaron respuestas a esa actividad.</div></div>
  `);
}
function renderTopic(topicId) {
  const topic = getTopic(topicId);
  if (!topic) { setView('topics'); return; }
  currentTopicId = topicId;
  state.lastTopicId = topicId;
  saveState();
  const stats = getTopicStats(topicId);
  const percent = getPercent(stats.correct, stats.total);
  const status = topicStatus(percent, stats.total);
  flashIndex = 0;
  flashFlipped = false;
  const flash = topic.flashcards[0] || ['Repasa el resumen','Consulta los puntos clave de este tema.'];
  const sections = topic.subtopics.map(sub => `
    <div class="subtopic-block" id="sub-${escapeHTML(sub.id)}">
      <h3>${escapeHTML(sub.title)}</h3>
      <p>${escapeHTML(sub.note)}</p>
      ${sub.bullets.length ? `<ul class="study-list">${sub.bullets.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>` : ''}
      ${sub.examples.length ? `<div style="margin-top:7px">${sub.examples.map(item => `<span class="example-chip">${escapeHTML(item)}</span>`).join('')}</div>` : ''}
    </div>`).join('');
  setScreen(`
    <div class="topic-banner"><span class="topic-symbol">${escapeHTML(topic.icon)}</span><div><div class="eyebrow">${escapeHTML(topic.unit)} · PÁGINAS ${escapeHTML(topic.pages)}</div><h1>${escapeHTML(topic.title)}</h1><p>${escapeHTML(topic.description)}</p></div><div class="topic-banner-actions"><button class="btn btn-small btn-outline" type="button" data-action="topics">Volver a temas</button><button class="btn btn-small" type="button" data-action="start-quiz" data-topic="${topic.id}">Practicar preguntas →</button><button class="btn btn-small btn-outline" type="button" data-action="start-quiz-basic" data-topic="${topic.id}">Practicar desde básico</button></div></div>
    <div class="content-panel"><h2>Resumen para estudiar</h2>${sections}</div>
    <div class="flashcard-area">
      <h2>Tarjetas de estudio</h2><p>Piensa en la respuesta y pulsa la tarjeta para comprobarla.</p>
      <button class="flashcard" type="button" id="flashcard" aria-label="Voltear tarjeta de estudio">
        <span><span class="flash-label">${flashFlipped ? 'RESPUESTA' : 'PREGUNTA'}</span><strong>${escapeHTML(flashFlipped ? flash[1] : flash[0])}</strong><span class="flash-hint">Pulsa para ${flashFlipped ? 'ver la pregunta' : 'voltear la tarjeta'}</span></span>
      </button>
      <div class="flash-controls"><button class="btn btn-small btn-outline" type="button" data-action="flash-prev">← Anterior</button><span class="flash-counter">Tarjeta ${flashIndex + 1} de ${topic.flashcards.length}</span><button class="btn btn-small btn-outline" type="button" data-action="flash-next">Siguiente →</button></div>
    </div>
    <div class="callout"><span class="callout-icon">◎</span><div><strong>Tu rendimiento en este tema: ${status.label}</strong>${stats.total ? `${percent}% de aciertos en ${stats.attempts} intento(s).` : 'Todavía no hay resultados registrados en este tema.'} La dificultad inicial del próximo intento tomará en cuenta tu nivel guardado.</div></div>
    <div class="results-actions"><button class="btn" type="button" data-action="start-quiz" data-topic="${topic.id}">Practicar preguntas →</button><button class="btn btn-outline" type="button" data-action="topics">Elegir otro tema</button></div>
  `);
  flashIndex = 0;
  flashFlipped = false;
  state.summariesViewed = Array.from(new Set([...state.summariesViewed, topicId]));
  saveState();
}
function flipFlashcard() {
  const topic = getTopic(currentTopicId);
  if (!topic) return;
  flashFlipped = !flashFlipped;
  const card = $('#flashcard');
  const data = topic.flashcards[flashIndex];
  card.innerHTML = `<span><span class="flash-label">${flashFlipped ? 'RESPUESTA' : 'PREGUNTA'}</span><strong>${escapeHTML(data[flashFlipped ? 1 : 0])}</strong><span class="flash-hint">Pulsa para ${flashFlipped ? 'ver la pregunta' : 'voltear la tarjeta'}</span></span>`;
}
function changeFlashcard(direction) {
  const topic = getTopic(currentTopicId);
  if (!topic) return;
  flashIndex = (flashIndex + direction + topic.flashcards.length) % topic.flashcards.length;
  flashFlipped = false;
  const data = topic.flashcards[flashIndex];
  const card = $('#flashcard');
  if (card) card.innerHTML = `<span><span class="flash-label">PREGUNTA</span><strong>${escapeHTML(data[0])}</strong><span class="flash-hint">Pulsa para voltear la tarjeta</span></span>`;
  const counter = $('.flash-counter');
  if (counter) counter.textContent = `Tarjeta ${flashIndex + 1} de ${topic.flashcards.length}`;
}

function startQuiz(topicId, startBasic = false) {
  const topic = getTopic(topicId);
  if (!topic) return;
  currentTopicId = topicId;
  state.lastTopicId = topicId;
  const savedLevel = Number(state.topicLevels[topicId] || 1);
  state.activeAttempt = {
    topicId, total: Math.min(ATTEMPT_SIZE, QUESTIONS.filter(q => q.topic === topicId).length),
    askedIds: [], answers: [], correctCount: 0, maxLevel: savedLevel,
    currentLevel: startBasic ? 1 : savedLevel, forceBasicQuestion: startBasic, recent: [], subtopicCounts: {}, feedback: null,
    currentQuestionId: null, startedAt: Date.now()
  };
  chooseNextQuestion();
  saveState();
  currentView = 'quiz';
  renderQuiz();
  updateSidebarProgress();
}
function chooseNextQuestion() {
  const attempt = state.activeAttempt;
  if (!attempt) return;
  const topicQuestions = QUESTIONS.filter(q => q.topic === attempt.topicId && !attempt.askedIds.includes(q.id));
  if (!topicQuestions.length) { finishAttempt(); return; }
  const priorIds = state.lastAttemptIds[attempt.topicId] || [];
  let candidatePool;
  if (attempt.forceBasicQuestion) {
    // El estudiante puede iniciar una práctica básica incluso si ya había alcanzado niveles altos.
    const basicQuestions = topicQuestions.filter(q => q.level === 1);
    const basicMissed = basicQuestions.filter(q => state.wrongQuestionIds.includes(q.id));
    const basicUnseen = basicQuestions.filter(q => !state.seenQuestionIds.includes(q.id));
    candidatePool = basicMissed.length ? basicMissed : basicUnseen.length ? basicUnseen : basicQuestions;
    attempt.forceBasicQuestion = false;
  } else {
    // Primero se refuerzan preguntas falladas; después se priorizan preguntas aún no vistas.
    const missedBefore = topicQuestions.filter(q => state.wrongQuestionIds.includes(q.id));
    const unseen = topicQuestions.filter(q => !state.seenQuestionIds.includes(q.id));
    if (missedBefore.length) candidatePool = missedBefore;
    else if (unseen.length) candidatePool = unseen;
    else {
      const notRecentlyUsed = topicQuestions.filter(q => !priorIds.includes(q.id));
      candidatePool = notRecentlyUsed.length ? notRecentlyUsed : topicQuestions;
    }
  }
  const targetLevel = attempt.currentLevel;
  const distance = q => Math.abs(q.level - targetLevel);
  const minDistance = Math.min(...candidatePool.map(distance));
  let levelPool = candidatePool.filter(q => distance(q) === minDistance);
  const weakSubtopics = Object.entries(state.subtopicStats)
    .filter(([key, value]) => key.startsWith(`${attempt.topicId}:`) && value.total > 0 && getPercent(value.correct, value.total) < 60)
    .map(([key]) => key.split(':')[1]);
  const minCoverage = Math.min(...levelPool.map(q => attempt.subtopicCounts[q.subtopic] || 0));
  let balanced = levelPool.filter(q => (attempt.subtopicCounts[q.subtopic] || 0) === minCoverage);
  const weakPool = balanced.filter(q => weakSubtopics.includes(q.subtopic));
  if (weakPool.length) balanced = weakPool;
  const next = shuffle(balanced)[0];
  attempt.currentQuestionId = next.id;
  attempt.askedIds.push(next.id);
  attempt.subtopicCounts[next.subtopic] = (attempt.subtopicCounts[next.subtopic] || 0) + 1;
  attempt.maxLevel = Math.max(attempt.maxLevel, next.level);
  attempt.feedback = null;
  saveState();
}
function resumeAttempt() {
  if (!state.activeAttempt) {
    const fallback = state.lastTopicId || TOPICS[0].id;
    renderTopic(fallback);
    return;
  }
  currentView = 'quiz';
  currentTopicId = state.activeAttempt.topicId;
  renderQuiz();
}
function renderQuiz() {
  const attempt = state.activeAttempt;
  if (!attempt) { setView('topics'); return; }
  const topic = getTopic(attempt.topicId);
  const questionItem = getQuestion(attempt.currentQuestionId);
  if (!questionItem) { finishAttempt(); return; }
  const answered = attempt.answers.length;
  const lastAnswer = attempt.feedback ? attempt.answers[attempt.answers.length - 1] : null;
  const percent = Math.round((answered / attempt.total) * 100);
  const level = attempt.currentLevel;
  const displayLevel = getLevelLabel(level);
  let answerMarkup = '';
  currentDisplayOptions = [];
  currentMatchOptions = [];
  if (questionItem.type === 'choice') {
    currentDisplayOptions = shuffle(questionItem.options);
    answerMarkup = `<div class="answer-options">${currentDisplayOptions.map((option,index) => { const selected = lastAnswer && lastAnswer.given === option; const isCorrect = option === questionItem.answer; const resultClass = lastAnswer && isCorrect ? ' correct' : lastAnswer && selected && !lastAnswer.correct ? ' wrong' : ''; return `<button class="answer-option${resultClass}" type="button" data-action="answer-choice" data-index="${index}" ${lastAnswer ? 'disabled' : ''}><span class="option-letter">${String.fromCharCode(65+index)}</span><span>${escapeHTML(option)}</span></button>`; }).join('')}</div>`;
  } else if (questionItem.type === 'tf') {
    currentDisplayOptions = [true,false];
    answerMarkup = `<div class="answer-options">${[true,false].map(value => { const selected = lastAnswer && lastAnswer.given === value; const isCorrect = value === questionItem.answer; const resultClass = lastAnswer && isCorrect ? ' correct' : lastAnswer && selected && !lastAnswer.correct ? ' wrong' : ''; return `<button class="answer-option${resultClass}" type="button" data-action="answer-tf" data-value="${value}" ${lastAnswer ? 'disabled' : ''}><span class="option-letter">${value ? '✓' : '✕'}</span><span>${value ? 'Verdadero' : 'Falso'}</span></button>`; }).join('')}</div>`;
  } else if (questionItem.type === 'fill') {
    answerMarkup = `<form id="fill-form" class="fill-row"><input class="text-answer" id="fill-answer" type="text" autocomplete="off" placeholder="Escribe tu respuesta" aria-label="Tu respuesta" value="${escapeHTML(lastAnswer?.given ?? '')}" ${lastAnswer ? 'disabled' : ''}><button class="btn" type="submit" ${lastAnswer ? 'disabled' : ''}>Comprobar</button></form>`;
  } else if (questionItem.type === 'match') {
    currentMatchOptions = shuffle([...new Set(questionItem.pairs.map(pair => pair.right))]);
    answerMarkup = `<div class="match-list">${questionItem.pairs.map((pair,index) => `<label class="match-row"><span class="match-term">${escapeHTML(pair.left)}</span><select class="match-select" data-match-index="${index}" aria-label="Respuesta para ${escapeHTML(pair.left)}" ${lastAnswer ? 'disabled' : ''}><option value="">Elige una opción</option>${currentMatchOptions.map(option => `<option value="${escapeHTML(option)}" ${lastAnswer?.given?.[index] === option ? 'selected' : ''}>${escapeHTML(option)}</option>`).join('')}</select></label>`).join('')}</div>${lastAnswer ? '' : '<div style="margin-top:14px"><button class="btn" type="button" data-action="submit-match">Comprobar relaciones</button></div>'}`;
  }
  let feedbackMarkup = '';
  if (attempt.feedback) {
    const feedbackClass = attempt.feedback.correct ? 'success' : 'error';
    feedbackMarkup = `<div class="feedback ${feedbackClass}" role="status"><strong>${attempt.feedback.correct ? '¡Correcto!' : 'Respuesta incorrecta'}</strong>${attempt.feedback.correct ? 'Has identificado la respuesta adecuada.' : `<p><b>Respuesta correcta:</b> ${escapeHTML(attempt.feedback.expected)}</p>`}<p>${escapeHTML(attempt.feedback.explanation)}</p><div class="reference">Repasa: ${escapeHTML(attempt.feedback.reference)}</div></div>`;
  }
  const questionNumber = attempt.feedback ? answered : answered + 1;
  const subtopicTitle = topic.subtopics.find(sub => sub.id === questionItem.subtopic)?.title || questionItem.subtopic.replaceAll('-', ' ');
  const actionButton = attempt.feedback
    ? `<button class="btn" type="button" data-action="next-question">${answered >= attempt.total ? 'Ver resultados →' : 'Siguiente pregunta →'}</button>`
    : '';
  setScreen(`<div class="quiz-wrap">
    <div class="quiz-top"><div class="quiz-topic"><small>${escapeHTML(topic.unit)} · ${escapeHTML(topic.title)}</small><strong>${escapeHTML(subtopicTitle)}</strong></div><span class="level-pill">◆ Nivel ${questionItem.level} · ${escapeHTML(getLevelLabel(questionItem.level))}</span></div>
    <div class="quiz-progress-card"><div class="quiz-progress-head"><span><strong>Pregunta ${questionNumber}</strong> de ${attempt.total}</span><span>${attempt.total - answered} restantes</span></div><div class="quiz-progress-track"><span style="width:${percent}%"></span></div><div class="quiz-stats"><span>✓ Aciertos: <b>${attempt.correctCount}</b></span><span>✕ Errores: <b>${answered - attempt.correctCount}</b></span><span>◎ Nivel actual: <b>${level}</b></span></div></div>
    <article class="question-card"><span class="question-type">${getQuestionTypeLabel(questionItem.type)}</span><h2>${escapeHTML(questionItem.prompt)}</h2><p class="question-instruction">${escapeHTML(questionItem.instruction || 'Elige la respuesta que corresponde al contenido estudiado.')}</p>${answerMarkup}${feedbackMarkup}<div class="quiz-actions"><span class="muted-note">Fuente: ${escapeHTML(questionItem.page ? `English Workbook 1 · pág. ${questionItem.page}` : 'English Workbook 1')}</span>${actionButton}</div></article>
    <div class="results-actions"><button class="btn btn-quiet" type="button" data-action="study-from-quiz" data-topic="${topic.id}">← Volver al resumen</button><button class="btn btn-quiet" type="button" data-action="topics">Salir del quiz</button></div>
  </div>`);
  const fillForm = $('#fill-form');
  if (fillForm) fillForm.addEventListener('submit', event => { event.preventDefault(); submitAnswer($('#fill-answer').value); });
}
function expectedLabel(q) {
  if (q.type === 'choice') return q.answer;
  if (q.type === 'tf') return q.answer ? 'Verdadero' : 'Falso';
  if (q.type === 'fill') return q.answer[0];
  if (q.type === 'match') return q.pairs.map((pair,index) => `${pair.left} → ${pair.right}`).join('; ');
  return '';
}
function evaluateAnswer(q, given) {
  if (q.type === 'choice') return given === q.answer;
  if (q.type === 'tf') return given === q.answer;
  if (q.type === 'fill') return q.answer.some(value => normalizeText(value) === normalizeText(given));
  if (q.type === 'match') return Array.isArray(given) && given.length === q.pairs.length && given.every((value,index) => value === q.pairs[index].right);
  return false;
}
function updateDifficulty(attempt, isCorrect) {
  attempt.recent.push(isCorrect);
  if (attempt.recent.length > 3) attempt.recent.shift();
  // Se ajusta solo después de observar tres respuestas; una respuesta aislada nunca cambia el nivel.
  if (attempt.recent.length === 3) {
    const correct = attempt.recent.filter(Boolean).length;
    if (correct === 3) attempt.currentLevel = Math.min(5, attempt.currentLevel + 1);
    else if (correct <= 1) attempt.currentLevel = Math.max(1, attempt.currentLevel - 1);
    // Se cierra el bloque de tres respuestas antes de evaluar el siguiente ajuste.
    attempt.recent = [];
  }
  state.topicLevels[attempt.topicId] = attempt.currentLevel;
}
function recordStats(q, isCorrect) {
  const topicStats = state.topicStats[q.topic] || { correct:0,total:0,attempts:0,best:0 };
  topicStats.total += 1;
  topicStats.correct += isCorrect ? 1 : 0;
  topicStats.best = Math.max(topicStats.best, getPercent(topicStats.correct, topicStats.total));
  state.topicStats[q.topic] = topicStats;
  const key = `${q.topic}:${q.subtopic}`;
  const subStats = state.subtopicStats[key] || { correct:0,total:0 };
  subStats.total += 1;
  subStats.correct += isCorrect ? 1 : 0;
  state.subtopicStats[key] = subStats;
  state.totalAnswered += 1;
}
function submitAnswer(given) {
  const attempt = state.activeAttempt;
  if (!attempt || attempt.feedback) return;
  const q = getQuestion(attempt.currentQuestionId);
  const isCorrect = evaluateAnswer(q, given);
  const entry = {
    questionId: q.id, given: Array.isArray(given) ? given : given, correct: isCorrect,
    expected: expectedLabel(q), explanation: q.explanation, subtopic: q.subtopic, level: q.level, page: q.page
  };
  attempt.answers.push(entry);
  if (isCorrect) attempt.correctCount += 1;
  if (!state.seenQuestionIds.includes(q.id)) state.seenQuestionIds.push(q.id);
  if (isCorrect) {
    if (!state.correctQuestionIds.includes(q.id)) state.correctQuestionIds.push(q.id);
    state.wrongQuestionIds = state.wrongQuestionIds.filter(id => id !== q.id);
  } else if (!state.correctQuestionIds.includes(q.id) && !state.wrongQuestionIds.includes(q.id)) {
    state.wrongQuestionIds.push(q.id);
  }
  recordStats(q, isCorrect);
  updateDifficulty(attempt, isCorrect);
  attempt.feedback = { correct:isCorrect, expected:entry.expected, explanation:q.explanation, reference:`${getTopic(q.topic).title} · pág. ${q.page}` };
  saveState();
  renderQuiz();
}
function submitMatch() {
  const q = getQuestion(state.activeAttempt?.currentQuestionId);
  if (!q || q.type !== 'match') return;
  const values = $$('.match-select').map(select => select.value);
  if (values.some(value => !value)) { showToast('Completa todas las relaciones antes de comprobar.'); return; }
  submitAnswer(values);
}
function finishAttempt() {
  const attempt = state.activeAttempt;
  if (!attempt) return;
  const topic = getTopic(attempt.topicId);
  const total = attempt.answers.length;
  const correct = attempt.correctCount;
  const percent = getPercent(correct, total);
  const result = {
    id: `${attempt.topicId}-${Date.now()}`, topicId: attempt.topicId, total, correct,
    wrong: total - correct, percent, maxLevel: Math.max(attempt.maxLevel, attempt.currentLevel),
    answers: attempt.answers, finishedAt: new Date().toISOString()
  };
  state.results.unshift(result);
  state.results = state.results.slice(0, 40);
  state.lastAttemptIds[attempt.topicId] = [...attempt.askedIds];
  const topicStats = state.topicStats[attempt.topicId] || { correct:0,total:0,attempts:0,best:0 };
  topicStats.attempts += 1;
  topicStats.best = Math.max(topicStats.best, percent);
  state.topicStats[attempt.topicId] = topicStats;
  state.activeAttempt = null;
  state.lastTopicId = attempt.topicId;
  currentReviewResult = result;
  currentView = 'results';
  saveState();
  renderResults(result);
  updateSidebarProgress();
}
function renderResults(result) {
  if (!result) { setView('progress'); return; }
  const topic = getTopic(result.topicId);
  const subtopicIds = [...new Set(result.answers.map(answer => answer.subtopic))];
  const subtopicRows = subtopicIds.map(id => {
    const items = result.answers.filter(answer => answer.subtopic === id);
    const correct = items.filter(answer => answer.correct).length;
    const percent = getPercent(correct, items.length);
    const status = topicStatus(percent, items.length);
    const label = topic.subtopics.find(sub => sub.id === id)?.title || id;
    return `<div class="subtopic-result"><span>${escapeHTML(label)}</span><span>${percent}% · ${correct}/${items.length} <span class="status-tag ${status.className}">${status.label}</span></span></div>`;
  }).join('');
  const missed = result.answers.filter(answer => !answer.correct);
  setScreen(`<div class="results-hero"><div><div class="eyebrow" style="color:#d5defe">INTENTO COMPLETADO</div><h1>¡Buen trabajo!</h1><p>${escapeHTML(topic.title)} · revisa tus resultados y refuerza lo que haga falta.</p></div><div class="score-circle">${result.percent}%</div></div>
    <div class="result-stats"><div class="result-stat"><strong>${result.correct}</strong><small>Respuestas correctas</small></div><div class="result-stat"><strong>${result.wrong}</strong><small>Respuestas incorrectas</small></div><div class="result-stat"><strong>${result.maxLevel}/5</strong><small>Nivel máximo alcanzado</small></div></div>
    <section class="result-panel"><h2>Desempeño por subtema</h2>${subtopicRows || '<p>No hay respuestas registradas.</p>'}</section>
    <section class="result-panel"><h2>Preguntas que conviene repasar (${missed.length})</h2>${missed.length ? missed.map(answer => { const q = getQuestion(answer.questionId); return `<div class="missed-item"><strong>${escapeHTML(q.prompt)}</strong><p><b>Respuesta correcta:</b> ${escapeHTML(answer.expected)}</p><p>${escapeHTML(answer.explanation)}</p><p class="reference">${escapeHTML(topic.title)} · pág. ${escapeHTML(answer.page)}</p></div>`; }).join('') : '<p>¡No hubo errores en este intento! Puedes avanzar a otro tema o practicar de nuevo con otra selección de preguntas.</p>'}</section>
    <div class="results-actions"><button class="btn" type="button" data-action="start-quiz" data-topic="${topic.id}">Repetir intento →</button><button class="btn btn-outline" type="button" data-action="review-latest">Revisar errores</button><button class="btn btn-outline" type="button" data-action="study" data-topic="${topic.id}">Volver al resumen</button><button class="btn btn-quiet" type="button" data-action="topics">Elegir otro tema</button></div>
  `);
}
function renderReview(result) {
  if (!result) return;
  const topic = getTopic(result.topicId);
  const wrong = result.answers.filter(answer => !answer.correct);
  currentReviewResult = result;
  setScreen(`${pageHeading('REPASO DE RESPUESTAS','Revisar errores',`Repasa las preguntas incorrectas de ${topic.title}. Cada explicación se basa en el cuaderno.`)}
    <div class="content-panel"><h2>${wrong.length ? `${wrong.length} pregunta(s) para reforzar` : '¡Todas las respuestas fueron correctas!'}</h2>${wrong.length ? wrong.map(answer => { const q = getQuestion(answer.questionId); return `<div class="subtopic-block"><span class="question-type">${getQuestionTypeLabel(q.type)}</span><h3>${escapeHTML(q.prompt)}</h3><p><b>Respuesta correcta:</b> ${escapeHTML(answer.expected)}</p><p>${escapeHTML(answer.explanation)}</p><span class="reference">${escapeHTML(topic.title)} · pág. ${escapeHTML(answer.page)}</span></div>`; }).join('') : '<p>No hay errores en este intento.</p>'}</div>
    <div class="results-actions"><button class="btn" type="button" data-action="show-results">Volver a resultados</button><button class="btn btn-outline" type="button" data-action="study" data-topic="${topic.id}">Estudiar resumen</button></div>
  `);
}
function renderProgress() {
  const totalCorrect = state.results.reduce((sum, result) => sum + result.correct, 0);
  const totalAnswered = state.results.reduce((sum, result) => sum + result.total, 0);
  const avg = getPercent(totalCorrect,totalAnswered);
  const rows = TOPICS.map(topic => {
    const stats = getTopicStats(topic.id);
    const percent = getPercent(stats.correct,stats.total);
    const status = topicStatus(percent,stats.total);
    return `<div class="progress-topic-row"><div class="progress-topic-head"><div class="progress-topic-name"><span class="topic-symbol">${escapeHTML(topic.icon)}</span><div><strong>${escapeHTML(topic.title)}</strong><small>${escapeHTML(topic.unit)} · ${escapeHTML(topic.pages)}</small></div></div><strong>${stats.total ? `${percent}%` : '—'}</strong></div><div class="topic-progress"><span style="width:${percent}%"></span></div><div class="progress-details"><span>${stats.correct}/${stats.total} aciertos · ${stats.attempts} intentos</span><span class="status-tag ${status.className}">${status.label}</span></div></div>`;
  }).join('');
  const results = state.results.slice(0,8).map(result => `<div class="subtopic-result"><span>${escapeHTML(getTopic(result.topicId)?.title || result.topicId)}</span><span>${result.percent}% · ${result.correct}/${result.total} <button class="text-link" type="button" data-action="open-result" data-result="${escapeHTML(result.id)}">Ver resultado</button></span></div>`).join('');
  const resetAction = '<button class="btn btn-outline" type="button" data-action="reset-progress">Borrar progreso</button>';
  setScreen(`${pageHeading('RESUMEN DE APRENDIZAJE','Mi progreso','Consulta los resultados de tus intentos y detecta qué temas conviene reforzar.',resetAction)}
    <div class="stats-row"><div class="stat-card"><div class="stat-icon">✓</div><div><strong>${totalCorrect}</strong><small>Aciertos acumulados</small></div></div><div class="stat-card"><div class="stat-icon">◎</div><div><strong>${avg}%</strong><small>Porcentaje de aciertos</small></div></div><div class="stat-card"><div class="stat-icon">▤</div><div><strong>${state.results.length}</strong><small>Intentos terminados</small></div></div></div>
    <div class="content-panel"><h2>Estado de cada tema</h2><p style="margin-top:-5px">Criterios: <b>Dominado</b> = 85–100%, <b>En proceso</b> = 60–84%, <b>Reforzar</b> = menos de 60%. Sin intentos, el tema aparece como sin iniciar.</p>${rows}</div>
    <div class="content-panel"><h2>Intentos recientes</h2>${results || '<p>Aún no hay intentos terminados. Entra a Temas de estudio para comenzar.</p>'}</div>
  `);
}
function findResult(resultId) { return state.results.find(result => result.id === resultId); }
function resetProgress() {
  const confirmed = window.confirm('¿Seguro que quieres borrar todos los resultados, niveles y avances guardados en este navegador?');
  if (!confirmed) return;
  const theme = state.theme;
  state = defaultState();
  state.theme = theme;
  saveState();
  showToast('Se borró el progreso guardado.');
  setView('home');
}
function applyTheme() {
  document.body.classList.toggle('dark', state.theme === 'dark');
  const label = $('#theme-label');
  const icon = $('#theme-icon');
  if (label) label.textContent = state.theme === 'dark' ? 'Modo claro' : 'Modo oscuro';
  if (icon) icon.textContent = state.theme === 'dark' ? '☼' : '◐';
  const topIcon = $('#theme-toggle-top');
  if (topIcon) topIcon.textContent = state.theme === 'dark' ? '☼' : '◐';
}

// Acciones de navegación e interacción.
document.addEventListener('click', event => {
  const navButton = event.target.closest('[data-view]');
  if (navButton) { setView(navButton.dataset.view); return; }
  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;
  const action = actionButton.dataset.action;
  const topicId = actionButton.dataset.topic;
  if (action === 'home') { setView('home'); return; }
  if (action === 'topics') { setView('topics'); return; }
  if (action === 'study') { renderTopic(topicId); return; }
  if (action === 'study-from-quiz') { const id = topicId; state.activeAttempt = null; saveState(); renderTopic(id); return; }
  if (action === 'start-quiz') { startQuiz(topicId); return; }
  if (action === 'start-quiz-basic') { startQuiz(topicId, true); return; }
  if (action === 'reset-progress') { resetProgress(); return; }
  if (action === 'resume') { resumeAttempt(); return; }
  if (action === 'flash-prev') { changeFlashcard(-1); return; }
  if (action === 'flash-next') { changeFlashcard(1); return; }
  if (action === 'answer-choice') { const q = getQuestion(state.activeAttempt?.currentQuestionId); if (q) submitAnswer(currentDisplayOptions[Number(actionButton.dataset.index)]); return; }
  if (action === 'answer-tf') { submitAnswer(actionButton.dataset.value === 'true'); return; }
  if (action === 'submit-match') { submitMatch(); return; }
  if (action === 'next-question') {
    const attempt = state.activeAttempt;
    if (!attempt) return;
    if (attempt.answers.length >= attempt.total) finishAttempt();
    else { chooseNextQuestion(); renderQuiz(); }
    return;
  }
  if (action === 'review-latest') { renderReview(state.results[0]); return; }
  if (action === 'show-results') { renderResults(currentReviewResult || state.results[0]); return; }
  if (action === 'open-result') { const result = findResult(actionButton.dataset.result); if (result) renderResults(result); return; }
});

document.addEventListener('click', event => {
  if (event.target.closest('#flashcard')) flipFlashcard();
});

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
}
$('#theme-toggle').addEventListener('click', toggleTheme);
$('#theme-toggle-top').addEventListener('click', toggleTheme);
$('#reset-progress').addEventListener('click', resetProgress);

// Comprobación del banco al iniciar: evita preguntas huérfanas o respuestas incompletas.
function validateQuestionBank() {
  const errors = [];
  const ids = new Set();
  for (const q of QUESTIONS) {
    if (ids.has(q.id)) errors.push(`ID duplicado: ${q.id}`);
    ids.add(q.id);
    if (!getTopic(q.topic)) errors.push(`Tema desconocido en ${q.id}`);
    if (!q.prompt || !q.explanation || !q.page) errors.push(`Pregunta incompleta: ${q.id}`);
    if (q.type === 'choice' && (!q.options.length || !q.options.includes(q.answer))) errors.push(`Opciones/respuesta inválidas: ${q.id}`);
    if (q.type === 'fill' && (!Array.isArray(q.answer) || !q.answer.length)) errors.push(`Respuesta fill inválida: ${q.id}`);
    if (q.type === 'match' && (!q.pairs || q.pairs.length < 2 || q.pairs.some(pair => !pair.left || !pair.right))) errors.push(`Relación inválida: ${q.id}`);
  }
  if (errors.length) console.error('AulaQuest: errores en el banco de preguntas', errors);
  return errors.length === 0;
}

applyTheme();
validateQuestionBank();
if (state.activeAttempt && getTopic(state.activeAttempt.topicId) && getQuestion(state.activeAttempt.currentQuestionId)) {
  renderHome();
} else {
  state.activeAttempt = null;
  renderHome();
}
updateSidebarProgress();
