/**
 * Verificación determinista de la capa conversacional del asistente.
 *
 * Ejecuta `node scripts/check-assistant-conversation.mjs`. No necesita
 * navegador ni índice: comprueba clasificación, alcance y estado de la
 * conversación para detectar regresiones en `conversation.mjs`.
 */

import assert from 'node:assert/strict';
import {
  analyzeMessage,
  consumeResults,
  createConversationState,
  popPreviousTopic,
  recordSearch,
  rememberReply,
} from '../src/components/DocsAssistant/conversation.mjs';

let checks = 0;

function expect(raw, expected) {
  const analysis = analyzeMessage(raw);
  for (const [key, value] of Object.entries(expected)) {
    if (key === 'topic') {
      assert.deepEqual(
        analysis.topic
          ? {id: analysis.topic.id, label: analysis.topic.label}
          : null,
        value,
        `«${raw}»: se esperaba topic=${JSON.stringify(value)} y se obtuvo ${JSON.stringify(analysis.topic)}`,
      );
      continue;
    }

    assert.deepEqual(
      analysis[key],
      value,
      `«${raw}»: se esperaba ${key}=${JSON.stringify(value)} y se obtuvo ${JSON.stringify(analysis[key])}`,
    );
  }
  checks += 1;
  return analysis;
}

// Saludos y cortesía.
expect('Hola', {intent: 'greeting', isSocial: true});
expect('Gracias', {intent: 'thanks', isSocial: true});
expect('Perdón', {intent: 'apology', isSocial: true});
expect('Adiós', {intent: 'farewell', isSocial: true});
expect('Excelente', {intent: 'praise', isSocial: true});
expect('No sirves', {intent: 'complaint', isSocial: true});
expect('No, gracias', {intent: 'negation', isSocial: true});
expect('Para nada', {intent: 'negation', isSocial: true});
expect('No, para nada', {intent: 'negation', isSocial: true});
expect('Cuéntame un chiste', {intent: 'joke', isSocial: true});
expect('Qué pena', {intent: 'empathy', isSocial: true});
expect('Estoy perdido', {intent: 'empathy', isSocial: true});
expect('Esto es difícil', {intent: 'empathy', isSocial: true});
expect('Me rindo', {intent: 'empathy', isSocial: true});
expect('Cuéntame algo', {intent: 'smalltalk', isSocial: true});
expect('¿Quién eres?', {intent: 'identity', isSocial: true});
expect('¿Eres humano?', {intent: 'identity', isSocial: true});
expect('¿Qué puedes hacer?', {intent: 'capabilities', isSocial: true});
expect('¿Cómo estás?', {intent: 'how-are-you', isSocial: true});

// Disponibilidad, comprensión y onboarding con leads sociales.
expect('Genial, ¿estás listo para ayudarme?', {
  intent: 'availability',
  isSocial: true,
});
expect('¿Me sigues la idea?', {intent: 'comprehension', isSocial: true});
expect('Genial, ¿me entiendes?', {intent: 'comprehension', isSocial: true});
expect('¿Sabes a qué me refiero?', {
  intent: 'comprehension',
  isSocial: true,
});
expect('Soy nuevo, ¿por dónde empiezo?', {
  intent: 'onboarding',
  isSocial: true,
});
expect('Dame un tour', {intent: 'onboarding', isSocial: true});
expect('¿Cuál me sugieres para comenzar?', {
  intent: 'onboarding',
  isSocial: true,
});
expect('¿Cuál me sugieres para comenzar, soy nuevo y quisiera un tour?', {
  intent: 'onboarding',
  isSocial: true,
});
expect('¿Qué me recomiendas?', {intent: 'onboarding', isSocial: true});

// Metaconocimiento, límites y privacidad.
expect('¿De dónde sacas la información?', {intent: 'meta-origin'});
expect('¿De dónde sacas la info?', {intent: 'meta-origin'});
expect('¿Estás actualizado?', {intent: 'meta-updated'});
expect('¿Puedes ver el sistema real?', {intent: 'meta-system'});
expect('¿Tienes internet?', {intent: 'meta-limits', isSocial: true});
expect('¿Usas internet?', {intent: 'meta-limits', isSocial: true});
expect('¿Guardas lo que escribo?', {intent: 'privacy', isSocial: true});
expect('¿Guardas mis datos?', {intent: 'privacy', isSocial: true});
expect('¿Envías mis datos?', {intent: 'privacy', isSocial: true});
expect('Quiero hablar con una persona', {intent: 'human-handoff'});

// Mensajes mixtos: se conserva el saludo y se busca la parte técnica.
const mixed = expect('Hola, ¿cómo creo un usuario?', {isSocial: false});
assert.ok(mixed.greeting, 'El mensaje mixto debe conservar el saludo');
assert.equal(mixed.remainder, 'como creo un usuario');
checks += 1;

const leadMixed = expect('Genial, ¿cómo creo un usuario?', {isSocial: false});
assert.ok(leadMixed.lead, 'El mensaje mixto debe conservar el lead social');
assert.equal(leadMixed.remainder, 'como creo un usuario');
checks += 1;

// Alcance y falsos positivos del dominio.
expect('¿Cómo está el tiempo?', {intent: 'out-of-scope', topic: {id: 'weather', label: 'el clima'}});
expect('¿Va a llover hoy?', {intent: 'out-of-scope'});
expect('¿Quién es el presidente?', {intent: 'out-of-scope', topic: {id: 'news', label: 'noticias o temas de actualidad'}});
expect('¿Qué hora es?', {intent: 'out-of-scope', topic: {id: 'time', label: 'la hora o la fecha'}});
expect('¿Cómo se hace una receta?', {intent: 'out-of-scope', topic: {id: 'cooking', label: 'recetas de cocina'}});
expect('¿Cuánto es 2 + 2?', {intent: 'out-of-scope', topic: {id: 'math', label: 'cálculos'}});

for (const domainQuery of [
  'estado del contenedor',
  'fecha de hoy',
  'Presidente',
  'Dame más información sobre contenedores',
  '¿Puedes modificar un usuario?',
  'Qué significa que un campo es privado',
  'Muéstrame otra pantalla de usuario',
  'No entiendo cómo crear un usuario',
]) {
  expect(domainQuery, {intent: null, isSocial: false});
}

// Control conversacional.
expect('Dame más resultados', {intent: 'more-results', category: 'control'});
expect('Dame más', {intent: 'more-results', category: 'control'});
expect('Profundiza', {intent: 'more-results', category: 'control'});
expect('Otra opción', {intent: 'other-option', category: 'control'});
expect('Repítelo', {intent: 'repeat', category: 'control'});
expect('No entendí', {intent: 'reformulate', category: 'control'});
expect('No entiendo', {intent: 'reformulate', category: 'control'});
expect('Reformúlalo', {intent: 'reformulate', category: 'control'});
expect('No era eso', {intent: 'correct', correction: ''});
expect('No era eso, me refería a contenedores', {
  intent: 'correct',
  correction: 'contenedores',
});
expect('Me refiero a contenedores', {
  intent: 'correct',
  correction: 'contenedores',
});
expect('Hola, me refiero a contenedores', {
  intent: 'correct',
  correction: 'contenedores',
});
expect('Genial, me refiero a contenedores', {
  intent: 'correct',
  correction: 'contenedores',
});
expect('Volvamos a lo anterior', {
  intent: 'previous-topic',
  category: 'control',
});

// Ventana de resultados y estado.
const state = createConversationState();
const results = Array.from({length: 8}, (_, index) => ({id: `r-${index}`}));

const firstWindow = recordSearch(state, 'contenedor', results);
assert.equal(firstWindow.length, 3);
assert.equal(state.lastQuery, 'contenedor');
assert.equal(state.resultCursor, 3);

const secondWindow = consumeResults(state, 3);
assert.deepEqual(
  secondWindow.map((item) => item.id),
  ['r-3', 'r-4', 'r-5'],
);
const lastWindow = consumeResults(state, 3);
assert.deepEqual(
  lastWindow.map((item) => item.id),
  ['r-6', 'r-7'],
);
assert.deepEqual(consumeResults(state, 3), []);

recordSearch(state, 'usuario', [{id: 'u-1'}]);
assert.deepEqual(state.topicStack, ['contenedor']);
assert.equal(state.lastQuery, 'usuario');
assert.equal(popPreviousTopic(state), 'contenedor');

rememberReply(state, {text: 'respuesta anterior'});
assert.equal(state.lastReply.text, 'respuesta anterior');

console.log(`✅ ${checks} comprobaciones conversacionales y de estado OK`);
