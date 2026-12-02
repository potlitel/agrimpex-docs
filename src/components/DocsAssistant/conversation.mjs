/**
 * Capa conversacional determinista del asistente del manual.
 *
 * Reconoce fórmulas sociales (saludos, agradecimientos, despedidas, identidad,
 * capacidades, etc.), temas fuera de alcance y órdenes de control («dame más»,
 * «repítelo», «otra opción») antes de enviar la consulta al índice.
 *
 * El catálogo es declarativo: cada intención declara `id`, `category`,
 * `priority`, un objeto `match` (`exact`, `startsWith`, `contains`, `regex`) y
 * sus `responses`. Para ampliar la conversación basta con añadir un objeto a
 * `CONVERSATION_INTENTS`; no hay que tocar el resolver.
 *
 * Todas las comparaciones se hacen contra el mensaje normalizado (minúsculas,
 * sin tildes ni signos), de modo que una consulta técnica con palabras
 * parecidas no se confunda con una fórmula social.
 */

export const DEFAULT_SUGGESTIONS = [
  '¿Cómo creo un usuario?',
  'Registrar un contenedor',
  'Desaduanaje',
  'Recuperar contraseña',
  'Consultar un cliente',
  'Ver reportes',
];

export const FALLBACK_SUGGESTIONS = [
  'usuario',
  'contenedor',
  'desaduanaje',
  'reportes',
  'contraseña',
];

const SHORT_SUGGESTIONS = [
  '¿Cómo creo un usuario?',
  'Registrar un contenedor',
  'Ver reportes',
];

const ONBOARDING_SUGGESTIONS = [
  '¿Cómo creo un usuario?',
  'Registrar un contenedor',
  'Desaduanaje',
  'Ver reportes',
];

/** Máximo de resultados que se conservan en memoria por consulta. */
export const MAX_RESULTS = 12;

/** Resultados que se muestran de entrada y en cada seguimiento. */
export const RESULT_WINDOW = 3;

export const CONVERSATION_GREETINGS = [
  {
    id: 'muy-buenos-dias',
    tokens: ['muy', 'buenos', 'dias'],
    display: '¡Muy buenos días! 👋',
  },
  {
    id: 'muy-buenas-tardes',
    tokens: ['muy', 'buenas', 'tardes'],
    display: '¡Muy buenas tardes! 👋',
  },
  {
    id: 'buenos-dias',
    tokens: ['buenos', 'dias'],
    display: '¡Buenos días! 👋',
  },
  {
    id: 'buen-dia',
    tokens: ['buen', 'dia'],
    display: '¡Buen día! 👋',
  },
  {
    id: 'buenas-tardes',
    tokens: ['buenas', 'tardes'],
    display: '¡Buenas tardes! 👋',
  },
  {
    id: 'buenas-noches',
    tokens: ['buenas', 'noches'],
    display: '¡Buenas noches! 👋',
  },
  {
    id: 'muy-buenas',
    tokens: ['muy', 'buenas'],
    display: '¡Muy buenas! 👋',
  },
  {
    id: 'que-tal',
    tokens: ['que', 'tal'],
    display: '¡Qué tal! 👋',
  },
  {
    id: 'hola',
    tokens: ['hola'],
    display: '¡Hola! 👋',
  },
  {
    id: 'holi',
    tokens: ['holi'],
    display: '¡Holi! 👋',
  },
  {
    id: 'saludos',
    tokens: ['saludos'],
    display: '¡Saludos! 👋',
  },
  {
    id: 'hey',
    tokens: ['hey'],
    display: '¡Hey! 👋',
  },
  {
    id: 'hi',
    tokens: ['hi'],
    display: '¡Hola! 👋',
  },
  {
    id: 'hello',
    tokens: ['hello'],
    display: '¡Hola! 👋',
  },
  {
    id: 'buenas',
    tokens: ['buenas'],
    display: '¡Buenas! 👋',
    // «Buenas prácticas» no es un saludo; solo se acepta si va seguido de una
    // fórmula social o del inicio de una petición.
    conditional: true,
  },
];

/**
 * Leads sociales que pueden anteceder a una intención o a una consulta. Se
 * retiran del inicio para no ocultar el mensaje real («Genial, ¿estás listo?»).
 */
const SOCIAL_LEADS = [
  {tokens: ['de', 'acuerdo'], display: '¡De acuerdo!'},
  {tokens: ['muy', 'bien'], display: '¡Muy bien!'},
  {tokens: ['genial'], display: '¡Genial!'},
  {tokens: ['perfecto'], display: '¡Perfecto!'},
  {tokens: ['excelente'], display: '¡Excelente!'},
  {tokens: ['estupendo'], display: '¡Estupendo!'},
  {tokens: ['magnifico'], display: '¡Magnífico!'},
  {tokens: ['okay'], display: '¡Ok!'},
  {tokens: ['ok'], display: '¡Ok!'},
  {tokens: ['vale'], display: '¡Vale!'},
  {tokens: ['bueno'], display: '¡Bueno!'},
  {tokens: ['bien'], display: '¡Bien!'},
  {tokens: ['claro'], display: '¡Claro!'},
  {tokens: ['listo'], display: '¡Listo!'},
  {tokens: ['entendido'], display: '¡Entendido!'},
];

const REQUEST_STARTERS = new Set([
  'ayuda',
  'ayudame',
  'busco',
  'como',
  'cuando',
  'debo',
  'deseo',
  'donde',
  'me',
  'necesito',
  'podrias',
  'puedes',
  'puedo',
  'que',
  'quiero',
  'quisiera',
  'tengo',
]);

/**
 * Temas que quedan fuera del manual. Se detectan por frases completas para no
 * bloquear consultas legítimas que contengan palabras como «estado», «tiempo»
 * o «presidente» dentro de un campo del sistema.
 */
export const OUT_OF_SCOPE_TOPICS = [
  {
    id: 'weather',
    label: 'el clima',
    phrases: [
      ['estado', 'del', 'tiempo'],
      ['estado', 'del', 'clima'],
      ['del', 'tiempo', 'de', 'hoy'],
      ['tiempo', 'de', 'hoy'],
      ['pronostico', 'del', 'tiempo'],
      ['pronostico', 'de', 'hoy'],
      ['como', 'esta', 'el', 'tiempo'],
      ['como', 'estara', 'el', 'tiempo'],
      ['como', 'esta', 'el', 'clima'],
      ['que', 'tiempo', 'hace'],
      ['el', 'tiempo', 'hoy'],
      ['tiempo', 'hoy'],
      ['clima'],
      ['temperatura'],
      ['lluvia'],
      ['llover'],
      ['llovera'],
      ['esta', 'lloviendo'],
      ['va', 'a', 'llover'],
      ['soleado'],
      ['humedad'],
      ['viento'],
      ['hace', 'frio'],
      ['hace', 'calor'],
    ],
  },
  {
    id: 'news',
    label: 'noticias o temas de actualidad',
    phrases: [
      ['noticias'],
      ['noticia'],
      ['actualidad'],
      ['elecciones'],
      ['quien', 'es', 'el', 'presidente'],
      ['presidente', 'de', 'cuba'],
      ['presidente', 'de', 'estados', 'unidos'],
      ['gobierno', 'de', 'cuba'],
      ['gobierno', 'de', 'estados', 'unidos'],
    ],
  },
  {
    id: 'time',
    label: 'la hora o la fecha',
    // Solo se aceptan como pregunta externa completa: «fecha de hoy» o
    // «a qué hora es…» pueden ser consultas legítimas del manual.
    exactPhrases: [
      ['que', 'hora', 'es'],
      ['que', 'dia', 'es', 'hoy'],
      ['que', 'fecha', 'es', 'hoy'],
      ['que', 'fecha', 'estamos'],
    ],
    phrases: [['que', 'hora', 'es', 'en']],
  },
  {
    id: 'sports',
    label: 'deportes',
    phrases: [
      ['futbol'],
      ['beisbol'],
      ['partido', 'de', 'futbol'],
      ['partido', 'de', 'beisbol'],
      ['mundial'],
      ['quien', 'gano'],
    ],
  },
  {
    id: 'cooking',
    label: 'recetas de cocina',
    phrases: [['receta'], ['recetas'], ['como', 'cocinar'], ['cocinar']],
  },
  {
    id: 'health',
    label: 'salud o medicina',
    phrases: [
      ['sintomas'],
      ['medicamento'],
      ['medicina'],
      ['enfermedad'],
      ['dolor', 'de'],
    ],
  },
  {
    id: 'translation',
    label: 'traducciones',
    phrases: [
      ['traduce'],
      ['traducir'],
      ['traduccion'],
      ['como', 'se', 'dice', 'en', 'ingles'],
      ['como', 'se', 'dice', 'en', 'frances'],
    ],
  },
  {
    id: 'math',
    label: 'cálculos',
    phrases: [['calcula'], ['calcular'], ['raiz', 'cuadrada']],
    test: (raw) => /\d\s*[+\-*/]\s*\d/.test(raw),
  },
];

/**
 * Catálogo declarativo de intenciones. Se evalúan de mayor a menor `priority` y
 * se detiene en la primera coincidencia. Las categorías `control` se resuelven
 * siempre con el estado de la conversación en `DocsAssistant`.
 */
export const CONVERSATION_INTENTS = [
  {
    id: 'greeting',
    category: 'greeting',
    priority: 40,
    match: {},
    responses: [
      'Soy el asistente del manual de Agrimpex. Puedo buscar procedimientos, campos, acciones y conceptos en el manual. ¿En qué puedo ayudarte?',
      'Estoy aquí para ayudarte con el manual de Agrimpex: puedo encontrar procedimientos, campos, acciones y conceptos. ¿Qué necesitas consultar?',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'out-of-scope',
    category: 'scope',
    priority: 10,
    match: {},
    responses: [
      'No puedo consultar {topic}: no tengo acceso a internet ni a fuentes externas. Solo tengo el contenido del manual de Agrimpex. Puedo ayudarte con procedimientos, campos, acciones o conceptos del sistema. ¿Qué necesitas buscar?',
      'Eso queda fuera de mi alcance ({topic}). Solo puedo buscar en el manual de Agrimpex: procedimientos, campos, acciones y conceptos. ¿Qué sección necesitas?',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'more-results',
    category: 'control',
    priority: 100,
    match: {
      exact: [
        ['dame', 'mas', 'resultados'],
        ['dame', 'mas'],
        ['mas', 'resultados'],
        ['muestrame', 'mas'],
        ['hay', 'mas'],
        ['profundiza'],
        ['profundizar'],
        ['quiero', 'profundizar'],
        ['cuentame', 'mas'],
      ],
      contains: [
        ['dame', 'mas', 'resultados'],
        ['mas', 'resultados'],
        ['muestrame', 'mas', 'resultados'],
        ['otros', 'resultados'],
        ['siguientes', 'resultados'],
        ['hay', 'mas', 'resultados'],
        ['quiero', 'profundizar'],
      ],
    },
    responses: [
      'Para mostrarte más resultados primero necesito una consulta. ¿Qué quieres buscar en el manual?',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'other-option',
    category: 'control',
    priority: 99,
    match: {
      exact: [
        ['otra', 'opcion'],
        ['muestrame', 'otra'],
        ['otro', 'resultado'],
        ['siguiente', 'resultado'],
      ],
      contains: [
        ['otra', 'opcion'],
        ['otro', 'resultado'],
        ['siguiente', 'opcion'],
      ],
    },
    responses: [
      'Todavía no hay una búsqueda de la que sacar otra opción. Dime qué necesitas consultar.',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'repeat',
    category: 'control',
    priority: 98,
    match: {
      exact: [
        ['repitelo'],
        ['repite'],
        ['repetir'],
        ['otra', 'vez'],
        ['dilo', 'otra', 'vez'],
        ['puedes', 'repetir'],
      ],
      contains: [['repitelo'], ['repite', 'la', 'respuesta'], ['dilo', 'otra', 'vez']],
    },
    responses: [
      'Todavía no hay una respuesta que repetir. Escribe una consulta y la respondo.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'reformulate',
    category: 'control',
    priority: 98,
    match: {
      exact: [
        ['no', 'entendi'],
        ['no', 'te', 'entendi'],
        ['no', 'lo', 'entendi'],
        ['no', 'entendi', 'nada'],
        ['no', 'entendido'],
        ['no', 'entiendo'],
        ['no', 'te', 'entiendo'],
        ['no', 'lo', 'entiendo'],
        ['no', 'entiendo', 'nada'],
        ['reformula'],
        ['reformular'],
        ['reformulalo'],
        ['reformulala'],
      ],
      startsWith: [['no', 'entendi', 'nada']],
      regex: [/^no (?:te |lo )?(?:entiendo|entendi)(?: nada)?$/, /^reformul/],
    },
    responses: [
      'Entendido. Dime qué parte no quedó clara o reformula la consulta con otras palabras y la busco de nuevo.',
      'Sin problema. Reformula la consulta o dame una palabra clave del manual y vuelvo a intentarlo.',
    ],
    suggestions: FALLBACK_SUGGESTIONS,
  },
  {
    id: 'correct',
    category: 'control',
    priority: 97,
    match: {
      exact: [['no', 'era', 'eso']],
      startsWith: [
        ['me', 'referia', 'a'],
        ['me', 'referia'],
        ['me', 'refiero', 'a'],
        ['me', 'refiero'],
      ],
      contains: [['no', 'era', 'eso']],
      regex: [/^no era eso\b/, /^me (?:referia|refiero) a\b/],
    },
    responses: [
      'Entendido. Dime el término correcto o la consulta que quieres buscar y la afino.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'previous-topic',
    category: 'control',
    priority: 96,
    match: {
      exact: [
        ['volvamos', 'a', 'lo', 'anterior'],
        ['volvamos'],
        ['lo', 'anterior'],
        ['tema', 'anterior'],
      ],
      contains: [
        ['volvamos', 'a', 'lo', 'anterior'],
        ['volvamos', 'al', 'tema'],
        ['tema', 'anterior'],
        ['lo', 'anterior'],
      ],
    },
    responses: [
      'Todavía no hay un tema anterior al que volver. Dime qué quieres consultar.',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'onboarding',
    category: 'onboarding',
    priority: 82,
    match: {
      exact: [
        ['soy', 'nuevo'],
        ['soy', 'nueva'],
        ['dame', 'un', 'tour'],
        ['hazme', 'un', 'tour'],
      ],
      startsWith: [
        ['por', 'donde', 'empiezo'],
        ['por', 'donde', 'comienzo'],
        ['guia', 'me', 'por'],
        ['hazme', 'un', 'tour'],
      ],
      contains: [
        ['soy', 'nuevo'],
        ['soy', 'nueva'],
        ['un', 'tour'],
        ['por', 'donde', 'empiezo'],
        ['que', 'me', 'recomiendas'],
        ['que', 'me', 'sugieres'],
        ['cual', 'me', 'sugieres'],
        ['cual', 'me', 'recomiendas'],
      ],
    },
    responses: [
      '¡Bienvenido! 👋 Un buen recorrido inicial es: 1) crear y gestionar usuarios, 2) registrar un contenedor, 3) seguir el desaduanaje y 4) revisar los reportes. Puedes empezar por cualquiera de estas consultas.',
      '¡Genial que empieces! Te sugiero este orden: conocer la autenticación, crear usuarios, registrar contenedores y consultar reportes. Elige una consulta y te llevo a la sección.',
    ],
    suggestions: ONBOARDING_SUGGESTIONS,
  },
  {
    id: 'availability',
    category: 'availability',
    priority: 80,
    match: {
      exact: [
        ['estas', 'ahi'],
        ['estas', 'listo'],
        ['estas', 'disponible'],
        ['sigues', 'ahi'],
      ],
      contains: [
        ['estas', 'ahi'],
        ['estas', 'listo'],
        ['estas', 'disponible'],
        ['estas', 'para', 'ayudar'],
        ['sigues', 'ahi'],
      ],
    },
    responses: [
      'Sí, estoy aquí y listo para ayudarte. 😊 ¿Qué necesitas consultar en el manual?',
      '¡Claro que sí! Estoy disponible. Dime qué procedimiento, campo o concepto quieres buscar.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'comprehension',
    category: 'comprehension',
    priority: 80,
    match: {
      contains: [
        ['me', 'sigues'],
        ['me', 'entiendes'],
        ['me', 'captas'],
        ['me', 'explico'],
        ['entiendes', 'lo', 'que'],
        ['sabes', 'a', 'que', 'me', 'refiero'],
        ['a', 'que', 'me', 'refiero'],
      ],
    },
    responses: [
      'Sí, te sigo. 😊 Si quieres, reformula la consulta o dime el módulo que buscas.',
      'Sí, te entiendo. Dime el término o la sección y la busco en el manual.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'meta-origin',
    category: 'meta',
    priority: 78,
    match: {
      contains: [
        ['de', 'donde', 'sacas'],
        ['de', 'donde', 'sale'],
        ['de', 'donde', 'viene'],
        ['de', 'donde', 'obtienes'],
        ['de', 'donde', 'tomas'],
        ['cual', 'es', 'tu', 'fuente'],
        ['que', 'fuente', 'usas'],
      ],
    },
    responses: [
      'La información sale del contenido del manual de Agrimpex incluido en este build. Consulto un índice local de sus secciones; no busco en internet ni en otras fuentes.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'meta-updated',
    category: 'meta',
    priority: 78,
    match: {
      contains: [
        ['estas', 'actualizado'],
        ['estas', 'al', 'dia'],
        ['cuando', 'se', 'actualiza'],
        ['que', 'tan', 'actualizado'],
      ],
    },
    responses: [
      'Depende de la versión del manual incluida en este build. Si el manual se actualiza y se vuelve a compilar, el asistente usa el contenido nuevo.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'meta-limits',
    category: 'meta',
    priority: 78,
    match: {
      exact: [
        ['tienes', 'internet'],
        ['usas', 'internet'],
        ['que', 'limites', 'tienes'],
      ],
      contains: [
        ['tienes', 'internet'],
        ['usas', 'internet'],
        ['accedes', 'a', 'internet'],
        ['tienes', 'acceso', 'a', 'internet'],
        ['estas', 'conectado', 'a', 'internet'],
        ['que', 'limites', 'tienes'],
        ['cuales', 'son', 'tus', 'limites'],
      ],
    },
    responses: [
      'No tengo acceso a internet ni a fuentes externas. Solo puedo consultar el contenido del manual de Agrimpex incluido en este build.',
      'Mi único alcance es el manual de Agrimpex: no navego por internet ni consulto sistemas externos.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'meta-system',
    category: 'meta',
    priority: 78,
    match: {
      contains: [
        ['ver', 'el', 'sistema', 'real'],
        ['puedes', 'ver', 'el', 'sistema'],
        ['acceso', 'al', 'sistema'],
        ['estas', 'conectado', 'al', 'sistema'],
        ['operas', 'el', 'sistema'],
      ],
    },
    responses: [
      'No puedo ver ni operar el sistema real. Solo consulto el contenido del manual; para ejecutar una acción debes hacerlo en Agrimpex.',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'privacy',
    category: 'meta',
    priority: 78,
    match: {
      contains: [
        ['guardas', 'lo', 'que', 'escribo'],
        ['guardas', 'mi', 'historial'],
        ['guardas', 'la', 'conversacion'],
        ['guardas', 'mis', 'datos'],
        ['guardas', 'mis', 'conversaciones'],
        ['guardas', 'datos'],
        ['guardas', 'mi', 'informacion'],
        ['envias', 'mis', 'datos'],
        ['envias', 'mi', 'informacion'],
        ['almacenas', 'mis', 'datos'],
        ['es', 'privado', 'esto'],
        ['privacidad'],
      ],
    },
    responses: [
      'No envío tus consultas a internet ni guardo el historial fuera de esta sesión. Todo se resuelve con el índice local del manual.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'human-handoff',
    category: 'meta',
    priority: 76,
    match: {
      contains: [
        ['hablar', 'con', 'una', 'persona'],
        ['necesito', 'un', 'humano'],
        ['me', 'pasas', 'con', 'alguien'],
        ['soporte', 'humano'],
        ['atencion', 'al', 'cliente'],
        ['hablar', 'con', 'soporte'],
        ['hablar', 'con', 'alguien'],
      ],
    },
    responses: [
      'No puedo transferirte con una persona ni abrir una incidencia, pero puedo ayudarte a encontrar la sección del manual que necesitas. Si el problema es del sistema, consulta con el equipo de soporte de Agrimpex.',
    ],
    suggestions: FALLBACK_SUGGESTIONS,
  },
  {
    id: 'praise',
    category: 'praise',
    priority: 66,
    match: {
      exact: [
        ['excelente'],
        ['genial'],
        ['perfecto'],
        ['estupendo'],
        ['magnifico'],
        ['brutal'],
        ['increible'],
        ['muy', 'util'],
        ['me', 'encanta'],
        ['te', 'felicito'],
        ['buen', 'trabajo'],
      ],
      contains: [['me', 'encanta'], ['muy', 'util'], ['te', 'felicito']],
    },
    responses: [
      '¡Gracias! 😊 Me alegra que te resulte útil. ¿Quieres consultar otra sección del manual?',
      '¡Me alegra mucho! Si necesitas otra cosa, aquí estoy.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'complaint',
    category: 'complaint',
    priority: 66,
    match: {
      exact: [
        ['no', 'sirves'],
        ['no', 'me', 'ayudas'],
        ['no', 'entiendes'],
        ['eres', 'inutil'],
        ['eres', 'un', 'inutil'],
        ['no', 'sabes', 'nada'],
        ['estas', 'mal'],
        ['no', 'funciona'],
        ['no', 'me', 'sirve'],
      ],
      contains: [
        ['no', 'sirves'],
        ['no', 'me', 'ayudas'],
        ['no', 'entiendes'],
        ['eres', 'inutil'],
        ['no', 'sabes', 'nada'],
        ['no', 'funciona'],
        ['no', 'me', 'sirve'],
      ],
    },
    responses: [
      'Lamento que la respuesta no haya sido útil. Puedo intentarlo de nuevo si reformulas la consulta o me das una palabra clave del manual.',
      'Siento no haber acertado. Dime el módulo, la pantalla o el término exacto y vuelvo a buscar en el manual.',
    ],
    suggestions: FALLBACK_SUGGESTIONS,
  },
  {
    id: 'empathy',
    category: 'empathy',
    priority: 64,
    match: {
      exact: [
        ['que', 'pena'],
        ['animo'],
        ['te', 'acompano'],
        ['estoy', 'perdido'],
        ['estoy', 'perdida'],
        ['esto', 'es', 'dificil'],
        ['me', 'rindo'],
        ['estoy', 'agotado'],
        ['estoy', 'agotada'],
      ],
      contains: [
        ['que', 'pena'],
        ['lo', 'lamento'],
        ['estoy', 'perdido'],
        ['estoy', 'perdida'],
        ['esto', 'es', 'dificil'],
        ['me', 'rindo'],
      ],
    },
    responses: [
      'No te preocupes, vamos por partes. 😊 Si estás empezando, puedo proponerte un recorrido corto por el manual o buscar el tema que necesites.',
      'Entiendo que pueda resultar abrumador. Dime el módulo o la tarea que tienes entre manos y te llevo a la sección adecuada.',
    ],
    suggestions: ONBOARDING_SUGGESTIONS,
  },
  {
    id: 'identity',
    category: 'identity',
    priority: 60,
    match: {
      exact: [
        ['quien', 'eres'],
        ['que', 'eres'],
        ['como', 'te', 'llamas'],
        ['cual', 'es', 'tu', 'nombre'],
        ['tienes', 'nombre'],
        ['eres', 'un', 'bot'],
        ['eres', 'un', 'chatbot'],
        ['eres', 'un', 'robot'],
        ['eres', 'humano'],
        ['eres', 'una', 'persona'],
        ['eres', 'una', 'ia'],
        ['eres', 'inteligencia', 'artificial'],
        ['quien', 'te', 'creo'],
        ['quien', 'te', 'hizo'],
        ['que', 'modelo', 'eres'],
        ['donde', 'vives'],
        ['de', 'donde', 'eres'],
        ['cuantos', 'anos', 'tienes'],
        ['hablame', 'de', 'ti'],
      ],
      contains: [
        ['quien', 'eres'],
        ['eres', 'un', 'bot'],
        ['eres', 'humano'],
        ['eres', 'una', 'ia'],
        ['que', 'modelo', 'eres'],
      ],
    },
    responses: [
      'Soy el asistente virtual del manual de Agrimpex. No soy una persona: funciono con un índice local del contenido del manual, así que puedo ayudarte a encontrar procedimientos, campos y acciones sin conexión a internet.',
      'Soy el asistente del manual de Agrimpex, una herramienta local de búsqueda conversacional. No tengo acceso a internet ni a sistemas externos; solo consulto el contenido del manual.',
    ],
    suggestions: ['¿Qué puedes hacer?', ...SHORT_SUGGESTIONS],
  },
  {
    id: 'capabilities',
    category: 'capabilities',
    priority: 58,
    match: {
      exact: [
        ['que', 'puedes', 'hacer'],
        ['que', 'puedes', 'hacer', 'por', 'mi'],
        ['para', 'que', 'sirves'],
        ['para', 'que', 'sirve'],
        ['en', 'que', 'me', 'puedes', 'ayudar'],
        ['en', 'que', 'me', 'ayudas'],
        ['me', 'puedes', 'ayudar'],
        ['puedes', 'ayudarme'],
        ['me', 'ayudas'],
        ['que', 'sabes', 'hacer'],
        ['como', 'funcionas'],
        ['que', 'tipo', 'de', 'preguntas'],
        ['que', 'temas', 'cubres'],
        ['que', 'informacion', 'tienes'],
        ['que', 'servicios', 'ofreces'],
        ['ayuda'],
        ['ayudame'],
        ['que', 'mas', 'puedes', 'hacer'],
      ],
      contains: [
        ['que', 'puedes', 'hacer'],
        ['para', 'que', 'sirves'],
        ['en', 'que', 'me', 'puedes', 'ayudar'],
        ['que', 'temas', 'cubres'],
      ],
    },
    responses: [
      'Puedo ayudarte a encontrar secciones del manual por tema, procedimiento, campo o acción. Por ejemplo, puedo buscar cómo registrar un contenedor, cómo crear un usuario o qué significa un campo. Escribe tu consulta o elige una sugerencia.',
      'Busco en el contenido del manual por tema, procedimiento, campo o acción. También puedo responder saludos y dudas sobre mi funcionamiento. ¿Qué necesitas consultar?',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'how-are-you',
    category: 'courtesy',
    priority: 56,
    match: {
      exact: [
        ['como', 'estas'],
        ['como', 'estas', 'hoy'],
        ['como', 'te', 'va'],
        ['como', 'te', 'encuentras'],
        ['como', 'andas'],
        ['como', 'va'],
        ['como', 'va', 'todo'],
        ['como', 'va', 'la', 'vida'],
        ['que', 'tal', 'estas'],
        ['que', 'tal', 'va'],
        ['todo', 'bien'],
      ],
      contains: [['como', 'estas'], ['como', 'te', 'va'], ['que', 'tal', 'estas']],
    },
    responses: [
      '¡Muy bien, gracias por preguntar! 😊 Estoy listo para ayudarte a encontrar lo que necesitas en el manual.',
      '¡Todo bien, gracias! 😊 Listo para buscar en el manual cuando quieras.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'thanks',
    category: 'courtesy',
    priority: 55,
    match: {
      exact: [
        ['gracias'],
        ['muchas', 'gracias'],
        ['mil', 'gracias'],
        ['te', 'lo', 'agradezco'],
        ['te', 'lo', 'agradezco', 'mucho'],
        ['te', 'agradezco'],
        ['agradezco'],
        ['agradecido'],
        ['agradecida'],
        ['muy', 'amable'],
        ['que', 'amable'],
      ],
      contains: [['muchas', 'gracias'], ['mil', 'gracias'], ['te', 'agradezco']],
    },
    responses: [
      '¡Con gusto! 😊 Me alegra poder ayudarte. Si quieres, puedo buscar otra sección del manual o resolver otra duda.',
      '¡De nada! 😊 Aquí estoy si necesitas consultar otra parte del manual.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'farewell',
    category: 'courtesy',
    priority: 55,
    match: {
      exact: [
        ['adios'],
        ['hasta', 'luego'],
        ['hasta', 'pronto'],
        ['hasta', 'la', 'vista'],
        ['nos', 'vemos'],
        ['chao'],
        ['bye'],
        ['me', 'voy'],
        ['cuidate'],
        ['que', 'tengas', 'buen', 'dia'],
        ['que', 'descanses'],
      ],
      contains: [['hasta', 'luego'], ['hasta', 'pronto'], ['nos', 'vemos']],
    },
    responses: [
      '¡Hasta luego! 👋 Que tengas un excelente día. Si necesitas volver al manual, aquí estaré.',
      '¡Nos vemos! 👋 Éxito con lo que tengas pendiente.',
    ],
    suggestions: [],
  },
  {
    id: 'apology',
    category: 'courtesy',
    priority: 55,
    match: {
      exact: [
        ['perdon'],
        ['perdona'],
        ['disculpa'],
        ['disculpame'],
        ['mil', 'disculpas'],
        ['lo', 'siento'],
        ['fue', 'mi', 'error'],
      ],
      contains: [['mil', 'disculpas'], ['fue', 'mi', 'error']],
    },
    responses: [
      'No te preocupes. 😊 ¿En qué puedo ayudarte con el manual?',
      'No hay problema. Estoy aquí para ayudarte; dime qué necesitas consultar.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'affirmation',
    category: 'courtesy',
    priority: 54,
    match: {
      exact: [
        ['ok'],
        ['okay'],
        ['vale'],
        ['entendido'],
        ['perfecto'],
        ['genial'],
        ['de', 'acuerdo'],
        ['listo'],
        ['correcto'],
        ['por', 'supuesto'],
        ['claro', 'que', 'si'],
        ['si'],
      ],
    },
    responses: [
      'Perfecto. ¿Hay algo más que quieras consultar en el manual?',
      'Muy bien. Si necesitas otra sección, solo dime.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'negation',
    category: 'courtesy',
    priority: 58,
    match: {
      exact: [
        ['no'],
        ['no', 'gracias'],
        ['para', 'nada'],
        ['nada', 'gracias'],
        ['no', 'por', 'favor'],
      ],
      contains: [['no', 'para', 'nada']],
    },
    responses: [
      'Entendido. Si cambias de idea, aquí estaré para buscar en el manual.',
      'De acuerdo. Cuando necesites algo del manual, solo pregúntame.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'joke',
    category: 'smalltalk',
    priority: 53,
    match: {
      exact: [
        ['cuentame', 'un', 'chiste'],
        ['sabes', 'algun', 'chiste'],
        ['dime', 'un', 'chiste'],
      ],
      contains: [['cuentame', 'un', 'chiste'], ['algun', 'chiste']],
    },
    responses: [
      'No soy muy bueno contando chistes, pero puedo ayudarte a encontrar algo en el manual. ¿Qué necesitas consultar?',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'smalltalk',
    category: 'smalltalk',
    priority: 52,
    match: {
      exact: [
        ['que', 'haces'],
        ['a', 'que', 'te', 'dedicas'],
        ['eres', 'real'],
        ['tienes', 'sentimientos'],
        ['te', 'gusta', 'tu', 'trabajo'],
        ['que', 'opinas'],
        ['cuentame', 'algo'],
        ['como', 'te', 'sientes'],
      ],
      contains: [
        ['que', 'haces'],
        ['tienes', 'sentimientos'],
        ['te', 'gusta', 'tu', 'trabajo'],
        ['cuentame', 'algo'],
      ],
    },
    responses: [
      'Mi trabajo es ayudarte a encontrar información en el manual de Agrimpex. No tengo vida propia ni sentimientos, pero puedo conversar un poco y buscar la sección que necesites.',
      'Soy una herramienta del manual: no tengo vida propia, pero estoy aquí para ayudarte a encontrar procedimientos y respuestas.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
];

const INTENT_BY_ID = new Map(
  CONVERSATION_INTENTS.map((intent) => [intent.id, intent]),
);

const ORDERED_INTENTS = [...CONVERSATION_INTENTS].sort(
  (left, right) => (right.priority ?? 0) - (left.priority ?? 0),
);

function normalizeConversation(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesPattern(tokens, pattern) {
  return (
    tokens.length === pattern.length &&
    pattern.every((token, index) => tokens[index] === token)
  );
}

function startsWithPattern(tokens, pattern) {
  return (
    tokens.length >= pattern.length &&
    pattern.every((token, index) => tokens[index] === token)
  );
}

function containsPattern(tokens, pattern) {
  if (pattern.length === 0 || pattern.length > tokens.length) {
    return false;
  }

  for (let start = 0; start <= tokens.length - pattern.length; start += 1) {
    if (pattern.every((token, index) => tokens[start + index] === token)) {
      return true;
    }
  }

  return false;
}

function matchesIntent(intent, tokens, normalized, options = {}) {
  const match = intent.match ?? {};
  const {exactOnly = false} = options;

  if (match.exact?.some((phrase) => matchesPattern(tokens, phrase))) {
    return true;
  }

  if (exactOnly) {
    return false;
  }

  if (match.startsWith?.some((phrase) => startsWithPattern(tokens, phrase))) {
    return true;
  }

  if (match.contains?.some((phrase) => containsPattern(tokens, phrase))) {
    return true;
  }

  if (match.regex?.some((pattern) => pattern.test(normalized))) {
    return true;
  }

  return false;
}

function resolveIntent(tokens, normalized, options = {}) {
  const {category, excludeCategory, exactOnly = false} = options;

  for (const intent of ORDERED_INTENTS) {
    if (category && intent.category !== category) {
      continue;
    }
    if (excludeCategory && intent.category === excludeCategory) {
      continue;
    }
    if (matchesIntent(intent, tokens, normalized, {exactOnly})) {
      return intent;
    }
  }

  return null;
}

function findExactGreeting(tokens) {
  return (
    CONVERSATION_GREETINGS.find((greeting) =>
      matchesPattern(tokens, greeting.tokens),
    ) ?? null
  );
}

function isGreetingContinuation(tokens) {
  if (tokens.length === 0) {
    return true;
  }

  return (
    Boolean(findExactGreeting(tokens)) ||
    Boolean(
      resolveIntent(tokens, tokens.join(' '), {excludeCategory: 'control'}),
    ) ||
    REQUEST_STARTERS.has(tokens[0])
  );
}

function findLeadingGreeting(tokens) {
  for (const greeting of CONVERSATION_GREETINGS) {
    if (!startsWithPattern(tokens, greeting.tokens)) {
      continue;
    }

    const rest = tokens.slice(greeting.tokens.length);
    if (greeting.conditional && !isGreetingContinuation(rest)) {
      continue;
    }

    return {greeting, rest};
  }

  return null;
}

/**
 * Retira del inicio uno o varios leads sociales («genial», «ok», «perfecto»).
 * Solo consume el lead si queda algo detrás; un mensaje que sea solo un lead se
 * resuelve como intención por coincidencia exacta.
 */
function stripLeads(tokens) {
  let rest = tokens;
  let lead = null;

  for (let guard = 0; guard < SOCIAL_LEADS.length; guard += 1) {
    const candidate = SOCIAL_LEADS.find(
      (item) =>
        rest.length > item.tokens.length && startsWithPattern(rest, item.tokens),
    );

    if (!candidate) {
      break;
    }

    lead = candidate;
    rest = rest.slice(candidate.tokens.length);
  }

  return {lead, rest};
}

function extractCorrection(normalized, tokens) {
  const direct = normalized.match(
    /^no era eso(?: me (?:referia|refiero) a)? (.+)$/,
  );
  if (direct) {
    return direct[1];
  }

  const marker = tokens.findIndex(
    (token) => token === 'referia' || token === 'refiero',
  );
  if (marker >= 0 && tokens[marker + 1] === 'a') {
    return tokens.slice(marker + 2).join(' ');
  }

  return '';
}

/**
 * Devuelve el tema externo detectado, si lo hay. No se usa para decidir si el
 * mensaje es técnico: solo para responder con honestidad cuando la consulta
 * pide información que no está en el manual.
 */
export function detectOutOfScope(normalized, raw = '') {
  const tokens = normalized ? normalized.split(' ') : [];

  for (const topic of OUT_OF_SCOPE_TOPICS) {
    if (
      topic.exactPhrases?.some((phrase) => matchesPattern(tokens, phrase)) ||
      topic.phrases?.some((phrase) => containsPattern(tokens, phrase)) ||
      topic.test?.(raw, normalized)
    ) {
      return topic;
    }
  }

  return null;
}

function buildAnalysis(base) {
  return {
    raw: base.raw,
    normalized: base.normalized,
    greeting: base.greeting ?? null,
    lead: base.lead ?? null,
    intent: base.intent ?? null,
    category: base.category ?? null,
    topic: base.topic ?? null,
    remainder: base.remainder ?? '',
    correction: base.correction ?? '',
    isSocial: Boolean(base.isSocial),
  };
}

/**
 * Clasifica un mensaje antes de buscar en el manual.
 *
 * @param {string} rawMessage
 * @returns {{
 *   raw: string,
 *   normalized: string,
 *   greeting: {id: string, tokens: string[], display: string} | null,
 *   lead: {tokens: string[], display: string} | null,
 *   intent: string | null,
 *   category: string | null,
 *   topic: {id: string, label: string} | null,
 *   remainder: string,
 *   correction: string,
 *   isSocial: boolean,
 * }}
 */
export function analyzeMessage(rawMessage) {
  const raw = String(rawMessage ?? '');
  const normalized = normalizeConversation(raw);
  const tokens = normalized ? normalized.split(' ') : [];
  const base = {raw, normalized, remainder: normalized};

  if (tokens.length === 0) {
    return buildAnalysis(base);
  }

  // 1. Órdenes de control con prioridad máxima.
  const control = resolveIntent(tokens, normalized, {category: 'control'});
  if (control) {
    return buildAnalysis({
      ...base,
      intent: control.id,
      category: control.category,
      remainder: '',
      correction: control.id === 'correct' ? extractCorrection(normalized, tokens) : '',
      isSocial: true,
    });
  }

  // 2. Intención social exacta sobre el mensaje completo.
  const exactIntent = resolveIntent(tokens, normalized, {
    exactOnly: true,
    excludeCategory: 'control',
  });
  if (exactIntent) {
    return buildAnalysis({
      ...base,
      intent: exactIntent.id,
      category: exactIntent.category,
      remainder: '',
      isSocial: true,
    });
  }

  // 3. Saludo exacto.
  const exactGreeting = findExactGreeting(tokens);
  if (exactGreeting) {
    return buildAnalysis({
      ...base,
      greeting: exactGreeting,
      intent: 'greeting',
      category: 'greeting',
      remainder: '',
      isSocial: true,
    });
  }

  // 4. Saludo inicial seguido de intención, tema externo o consulta técnica.
  const leading = findLeadingGreeting(tokens);
  if (leading) {
    const stripped = stripLeads(leading.rest);
    const restTokens = stripped.rest;

    if (restTokens.length === 0) {
      return buildAnalysis({
        ...base,
        greeting: leading.greeting,
        intent: 'greeting',
        category: 'greeting',
        remainder: '',
        isSocial: true,
      });
    }

    const restIntent = resolveIntent(restTokens, restTokens.join(' '), {});
    if (restIntent) {
      return buildAnalysis({
        ...base,
        greeting: leading.greeting,
        lead: stripped.lead,
        intent: restIntent.id,
        category: restIntent.category,
        remainder: '',
        correction:
          restIntent.id === 'correct'
            ? extractCorrection(restTokens.join(' '), restTokens)
            : '',
        isSocial: true,
      });
    }

    const restTopic = detectOutOfScope(restTokens.join(' '), raw);
    if (restTopic) {
      return buildAnalysis({
        ...base,
        greeting: leading.greeting,
        lead: stripped.lead,
        intent: 'out-of-scope',
        category: 'scope',
        topic: restTopic,
        remainder: '',
        isSocial: true,
      });
    }

    return buildAnalysis({
      ...base,
      greeting: leading.greeting,
      lead: stripped.lead,
      remainder: restTokens.join(' '),
      isSocial: false,
    });
  }

  // 5. Lead social seguido de intención, tema externo o consulta técnica.
  const stripped = stripLeads(tokens);
  if (stripped.lead && stripped.rest.length > 0) {
    const restIntent = resolveIntent(
      stripped.rest,
      stripped.rest.join(' '),
      {},
    );
    if (restIntent) {
      return buildAnalysis({
        ...base,
        lead: stripped.lead,
        intent: restIntent.id,
        category: restIntent.category,
        remainder: '',
        correction:
          restIntent.id === 'correct'
            ? extractCorrection(stripped.rest.join(' '), stripped.rest)
            : '',
        isSocial: true,
      });
    }

    const restTopic = detectOutOfScope(stripped.rest.join(' '), raw);
    if (restTopic) {
      return buildAnalysis({
        ...base,
        lead: stripped.lead,
        intent: 'out-of-scope',
        category: 'scope',
        topic: restTopic,
        remainder: '',
        isSocial: true,
      });
    }

    return buildAnalysis({
      ...base,
      lead: stripped.lead,
      remainder: stripped.rest.join(' '),
      isSocial: false,
    });
  }

  // 6. Intenciones no exactas (contains/startsWith/regex) sobre el mensaje.
  const intent = resolveIntent(tokens, normalized, {
    excludeCategory: 'control',
  });
  if (intent) {
    return buildAnalysis({
      ...base,
      intent: intent.id,
      category: intent.category,
      remainder: '',
      isSocial: true,
    });
  }

  // 7. Temas externos.
  const topic = detectOutOfScope(normalized, raw);
  if (topic) {
    return buildAnalysis({
      ...base,
      intent: 'out-of-scope',
      category: 'scope',
      topic,
      remainder: '',
      isSocial: true,
    });
  }

  return buildAnalysis(base);
}

function socialPrefix(analysis) {
  if (analysis.greeting?.display) {
    return `${analysis.greeting.display} `;
  }
  if (analysis.lead?.display) {
    return `${analysis.lead.display} `;
  }
  return '';
}

/**
 * Construye la respuesta social. Si el mensaje incluía un saludo o lead social,
 * se antepone al texto para que la contestación sea explícitamente cordial.
 */
export function buildSocialReply(analysis) {
  const intent =
    INTENT_BY_ID.get(analysis.intent) ?? INTENT_BY_ID.get('greeting');
  const prefix = socialPrefix(analysis);
  const response = pickResponse(intent.responses, analysis.normalized).replace(
    '{topic}',
    analysis.topic?.label ?? 'esa información',
  );

  return {
    text: `${prefix}${response}`.trim(),
    suggestions: intent.suggestions ?? [],
  };
}

/**
 * Prefijo cordial para respuestas técnicas cuando el usuario saludó o usó un
 * lead social antes de hacer la consulta.
 */
export function getTechnicalLead(analysis) {
  return socialPrefix(analysis);
}

/**
 * Devuelve la intención declarada por su id. Útil para construir respuestas
 * específicas desde la interfaz.
 */
export function getIntent(id) {
  return INTENT_BY_ID.get(id) ?? null;
}

function hashText(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
}

function pickResponse(responses, seed) {
  return responses[hashText(seed) % responses.length];
}

/** Estado conversacional mínimo, en memoria y sin persistencia. */
export function createConversationState() {
  return {
    lastQuery: '',
    lastResults: [],
    resultCursor: 0,
    lastIntent: null,
    lastReply: null,
    topicStack: [],
    turn: 0,
  };
}

function pushTopic(state, query) {
  if (!query) {
    return;
  }
  state.topicStack = [...state.topicStack, query].slice(-5);
}

/**
 * Registra una búsqueda nueva: conserva el tema anterior, reinicia el cursor y
 * devuelve la primera ventana de resultados que debe mostrarse.
 */
export function recordSearch(state, query, results) {
  if (state.lastQuery && state.lastQuery !== query) {
    pushTopic(state, state.lastQuery);
  }

  state.lastQuery = query;
  state.lastResults = results.slice(0, MAX_RESULTS);
  state.resultCursor = Math.min(RESULT_WINDOW, state.lastResults.length);
  state.lastIntent = 'search';
  state.turn += 1;

  return state.lastResults.slice(0, RESULT_WINDOW);
}

/** Consume los siguientes resultados cacheados sin volver a buscar. */
export function consumeResults(state, count = RESULT_WINDOW) {
  if (state.resultCursor >= state.lastResults.length) {
    return [];
  }

  const next = state.lastResults.slice(
    state.resultCursor,
    state.resultCursor + count,
  );
  state.resultCursor += next.length;
  return next;
}

/** Guarda la última respuesta para «repítelo». */
export function rememberReply(state, reply) {
  state.lastReply = reply;
  state.turn += 1;
}

/** Recupera y elimina el tema inmediatamente anterior de la pila. */
export function popPreviousTopic(state) {
  if (state.topicStack.length === 0) {
    return '';
  }
  return state.topicStack.pop();
}
