import MiniSearch from 'minisearch';
import {normalizeText, processTerm, tokenize} from './normalization.mjs';

const SEARCH_OPTIONS = {
  boost: {title: 3, heading: 2, text: 1},
  fuzzy: 0.2,
  prefix: true,
};

/**
 * Construye el índice en memoria. Se llama de forma perezosa la primera vez
 * que se abre el asistente.
 */
export function createSearchIndex(sections) {
  const index = new MiniSearch({
    fields: ['title', 'heading', 'text'],
    storeFields: [
      'id',
      'title',
      'category',
      'heading',
      'text',
      'permalink',
      'anchor',
      'url',
    ],
    tokenize: (value) => tokenize(value),
    processTerm,
    searchOptions: SEARCH_OPTIONS,
  });

  index.addAll(sections);
  return index;
}

/**
 * Devuelve como máximo tres fragmentos ordenados por relevancia.
 */
export function searchSections(index, query, limit = 3) {
  if (!index || !query?.trim()) {
    return [];
  }

  return index.search(query, SEARCH_OPTIONS).slice(0, limit);
}

/**
 * Extrae un fragmento alrededor de la primera coincidencia. El texto que se
 * muestra siempre sale del contenido indexado del manual.
 */
export function getSnippet(text, query, maxLength = 180) {
  if (!text) {
    return '';
  }
  if (text.length <= maxLength) {
    return text;
  }

  const terms = tokenize(query);
  const comparable = normalizeTextPreservingLength(text);
  const matchIndex = terms.reduce((found, term) => {
    const index = comparable.indexOf(term);
    return index >= 0 && (found < 0 || index < found) ? index : found;
  }, -1);

  if (matchIndex < 0) {
    return `${text.slice(0, maxLength).trim()}…`;
  }

  const start = Math.max(0, matchIndex - Math.floor(maxLength * 0.35));
  const end = Math.min(text.length, start + maxLength);

  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${
    end < text.length ? '…' : ''
  }`;
}

function normalizeTextPreservingLength(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}
