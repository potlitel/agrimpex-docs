/**
 * Capa conversacional determinista del asistente del manual.
 *
 * Reconoce fórmulas sociales (saludos, agradecimientos, despedidas, identidad,
 * capacidades, etc.) antes de enviar la consulta al índice. Los patrones se
 * comparan contra el mensaje completo, sin tildes ni signos, para no secuestrar
 * consultas técnicas que contengan palabras parecidas.
 *
 * Para ampliar la conversación basta con añadir patrones a
 * `CONVERSATION_GREETINGS` o un objeto nuevo a `CONVERSATION_INTENTS`.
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
    phrases: [['traduce'], ['traducir'], ['traduccion']],
  },
  {
    id: 'math',
    label: 'cálculos',
    phrases: [['calcula'], ['raiz', 'cuadrada']],
    test: (raw) => /\d\s*[+\-*/]\s*\d/.test(raw),
  },
];

export const CONVERSATION_INTENTS = [
  {
    id: 'greeting',
    patterns: [],
    responses: [
      'Soy el asistente del manual de Agrimpex. Puedo buscar procedimientos, campos, acciones y conceptos en el manual. ¿En qué puedo ayudarte?',
      'Estoy aquí para ayudarte con el manual de Agrimpex: puedo encontrar procedimientos, campos, acciones y conceptos. ¿Qué necesitas consultar?',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'out-of-scope',
    patterns: [],
    responses: [
      'No puedo consultar {topic}: no tengo acceso a internet ni a fuentes externas. Solo tengo el contenido del manual de Agrimpex. Puedo ayudarte con procedimientos, campos, acciones o conceptos del sistema. ¿Qué necesitas buscar?',
      'Eso queda fuera de mi alcance ({topic}). Solo puedo buscar en el manual de Agrimpex: procedimientos, campos, acciones y conceptos. ¿Qué sección necesitas?',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'how-are-you',
    patterns: [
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
    responses: [
      '¡Muy bien, gracias por preguntar! 😊 Estoy listo para ayudarte a encontrar lo que necesitas en el manual.',
      '¡Todo bien, gracias! 😊 Listo para buscar en el manual cuando quieras.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'identity',
    patterns: [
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
    responses: [
      'Soy el asistente virtual del manual de Agrimpex. No soy una persona: funciono con un índice local del contenido del manual, así que puedo ayudarte a encontrar procedimientos, campos y acciones sin conexión a internet.',
      'Soy el asistente del manual de Agrimpex, una herramienta local de búsqueda conversacional. No tengo acceso a internet ni a sistemas externos; solo consulto el contenido del manual.',
    ],
    suggestions: ['¿Qué puedes hacer?', ...SHORT_SUGGESTIONS],
  },
  {
    id: 'capabilities',
    patterns: [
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
    responses: [
      'Puedo ayudarte a encontrar secciones del manual por tema, procedimiento, campo o acción. Por ejemplo, puedo buscar cómo registrar un contenedor, cómo crear un usuario o qué significa un campo. Escribe tu consulta o elige una sugerencia.',
      'Busco en el contenido del manual por tema, procedimiento, campo o acción. También puedo responder saludos y dudas sobre mi funcionamiento. ¿Qué necesitas consultar?',
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  },
  {
    id: 'thanks',
    patterns: [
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
    responses: [
      '¡Con gusto! 😊 Me alegra poder ayudarte. Si quieres, puedo buscar otra sección del manual o resolver otra duda.',
      '¡De nada! 😊 Aquí estoy si necesitas consultar otra parte del manual.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'farewell',
    patterns: [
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
    responses: [
      '¡Hasta luego! 👋 Que tengas un excelente día. Si necesitas volver al manual, aquí estaré.',
      '¡Nos vemos! 👋 Éxito con lo que tengas pendiente.',
    ],
    suggestions: [],
  },
  {
    id: 'apology',
    patterns: [
      ['perdon'],
      ['perdona'],
      ['disculpa'],
      ['disculpame'],
      ['mil', 'disculpas'],
      ['lo', 'siento'],
      ['fue', 'mi', 'error'],
    ],
    responses: [
      'No te preocupes. 😊 ¿En qué puedo ayudarte con el manual?',
      'No hay problema. Estoy aquí para ayudarte; dime qué necesitas consultar.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'affirmation',
    patterns: [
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
    responses: [
      'Perfecto. ¿Hay algo más que quieras consultar en el manual?',
      'Muy bien. Si necesitas otra sección, solo dime.',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'human-handoff',
    patterns: [
      ['quiero', 'hablar', 'con', 'una', 'persona'],
      ['necesito', 'un', 'humano'],
      ['me', 'pasas', 'con', 'alguien'],
      ['soporte', 'humano'],
      ['atencion', 'al', 'cliente'],
      ['hablar', 'con', 'soporte'],
    ],
    responses: [
      'No puedo transferirte con una persona ni abrir una incidencia, pero puedo ayudarte a encontrar la sección del manual que necesitas. Si el problema es del sistema, consulta con el equipo de soporte de Agrimpex.',
    ],
    suggestions: FALLBACK_SUGGESTIONS,
  },
  {
    id: 'complaint',
    patterns: [
      ['no', 'sirves'],
      ['no', 'me', 'ayudas'],
      ['no', 'entiendes'],
      ['eres', 'inutil'],
      ['eres', 'un', 'inutil'],
      ['no', 'sabes', 'nada'],
      ['estas', 'mal'],
    ],
    responses: [
      'Lamento que la respuesta no haya sido útil. Puedo intentarlo de nuevo si reformulas la consulta o me das una palabra clave del manual.',
      'Siento no haber acertado. Dime el módulo, la pantalla o el término exacto y vuelvo a buscar en el manual.',
    ],
    suggestions: FALLBACK_SUGGESTIONS,
  },
  {
    id: 'joke',
    patterns: [
      ['cuentame', 'un', 'chiste'],
      ['sabes', 'algun', 'chiste'],
      ['dime', 'un', 'chiste'],
    ],
    responses: [
      'No soy muy bueno contando chistes, pero puedo ayudarte a encontrar algo en el manual. ¿Qué necesitas consultar?',
    ],
    suggestions: SHORT_SUGGESTIONS,
  },
  {
    id: 'smalltalk',
    patterns: [
      ['que', 'haces'],
      ['a', 'que', 'te', 'dedicas'],
      ['eres', 'real'],
      ['tienes', 'sentimientos'],
      ['te', 'gusta', 'tu', 'trabajo'],
      ['que', 'opinas'],
      ['cuentame', 'algo'],
      ['como', 'te', 'sientes'],
    ],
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

function findExactIntent(tokens) {
  if (tokens.length === 0) {
    return null;
  }

  for (const intent of CONVERSATION_INTENTS) {
    if (intent.patterns.some((pattern) => matchesPattern(tokens, pattern))) {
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
    Boolean(findExactIntent(tokens)) ||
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

/**
 * Clasifica un mensaje antes de buscar en el manual.
 *
 * @param {string} rawMessage
 * @returns {{
 *   raw: string,
 *   normalized: string,
 *   greeting: {id: string, tokens: string[], display: string} | null,
 *   intent: string | null,
 *   topic: {id: string, label: string} | null,
 *   remainder: string,
 *   isSocial: boolean,
 * }}
 */
export function analyzeMessage(rawMessage) {
  const raw = String(rawMessage ?? '');
  const normalized = normalizeConversation(raw);
  const tokens = normalized ? normalized.split(' ') : [];

  const exactIntent = findExactIntent(tokens);
  if (exactIntent) {
    return {
      raw,
      normalized,
      greeting: null,
      intent: exactIntent.id,
      topic: null,
      remainder: '',
      isSocial: true,
    };
  }

  const exactGreeting = findExactGreeting(tokens);
  if (exactGreeting) {
    return {
      raw,
      normalized,
      greeting: exactGreeting,
      intent: 'greeting',
      topic: null,
      remainder: '',
      isSocial: true,
    };
  }

  const leading = findLeadingGreeting(tokens);
  if (leading) {
    const restNormalized = leading.rest.join(' ');
    const restGreeting = findExactGreeting(leading.rest);
    const restIntent = findExactIntent(leading.rest);

    if (restGreeting || restIntent) {
      return {
        raw,
        normalized,
        greeting: leading.greeting,
        intent: restIntent?.id ?? 'greeting',
        topic: null,
        remainder: '',
        isSocial: true,
      };
    }

    const restTopic = detectOutOfScope(restNormalized, raw);
    if (restTopic) {
      return {
        raw,
        normalized,
        greeting: leading.greeting,
        intent: 'out-of-scope',
        topic: restTopic,
        remainder: '',
        isSocial: true,
      };
    }

    return {
      raw,
      normalized,
      greeting: leading.greeting,
      intent: null,
      topic: null,
      remainder: restNormalized,
      isSocial: false,
    };
  }

  const topic = detectOutOfScope(normalized, raw);
  if (topic) {
    return {
      raw,
      normalized,
      greeting: null,
      intent: 'out-of-scope',
      topic,
      remainder: '',
      isSocial: true,
    };
  }

  return {
    raw,
    normalized,
    greeting: null,
    intent: null,
    topic: null,
    remainder: normalized,
    isSocial: false,
  };
}

/**
 * Construye la respuesta social. Si el mensaje incluía un saludo, se antepone
 * al texto para que la contestación sea explícitamente cordial.
 */
export function buildSocialReply(analysis) {
  const intent =
    INTENT_BY_ID.get(analysis.intent) ?? INTENT_BY_ID.get('greeting');
  const prefix = analysis.greeting?.display
    ? `${analysis.greeting.display} `
    : '';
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
 * Prefijo cordial para respuestas técnicas cuando el usuario saludó antes de
 * hacer la consulta.
 */
export function getTechnicalLead(analysis) {
  return analysis.greeting?.display ? `${analysis.greeting.display} ` : '';
}
