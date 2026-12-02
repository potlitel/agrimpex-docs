/**
 * Troceado determinista del contenido del manual por secciones H2/H3.
 *
 * La función es pura para poder probarla con fixtures sin depender de
 * Docusaurus. Las anclas se toman de `doc.toc`, que es la fuente que usa el
 * propio Docusaurus para generar los ids de los encabezados.
 */

import {createSlugger} from '@docusaurus/utils';

const MAX_CHUNK_LENGTH = 1000;
const MIN_BREAK_RATIO = 0.5;

function normalizeForMatch(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripFrontMatter(content) {
  return content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}

function stripCodeBlocks(content) {
  return content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ');
}

function stripMdxModuleLines(content) {
  return content
    .split(/\r?\n/)
    .filter((line) => !/^\s*(import|export)\s/.test(line))
    .join('\n');
}

function decodeEntities(text) {
  const entities = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
  };

  return text.replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp);/g, (entity) => entities[entity] ?? ' ');
}

export function cleanMarkdownToText(value) {
  const withoutHtmlComments = value.replace(/<!--[\s\S]*?-->/g, ' ');
  const withoutImages = withoutHtmlComments.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  const withoutLinks = withoutImages.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

  return decodeEntities(
    withoutLinks
      .replace(/<[^>]+>/g, ' ')
      .replace(/^[ \t]*>[ \t]?/gm, ' ')
      .replace(/^\s*#{1,6}\s+/gm, ' ')
      .replace(/`{1,3}/g, ' ')
      .replace(/[*_~|]/g, ' ')
      .replace(/(^|\s)-{3,}(?=\s|$)/g, ' ')
      .replace(/\{[^}]*\}/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  );
}

function flattenToc(toc, result = []) {
  for (const item of toc ?? []) {
    if (!item) {
      continue;
    }
    if (item.level >= 2 && item.level <= 3 && item.value && item.id) {
      result.push(item);
    }
    if (Array.isArray(item.children)) {
      flattenToc(item.children, result);
    }
  }
  return result;
}

function findAnchor(tocEntries, heading, level) {
  const normalizedHeading = normalizeForMatch(heading);
  const match = tocEntries.find(
    (entry) =>
      entry.level === level &&
      normalizeForMatch(entry.value) === normalizedHeading,
  );

  return match?.id ?? '';
}

function findOverlapStart(chunk) {
  const matches = [...chunk.matchAll(/[.!?;]\s+/g)];
  const lastMatch = matches[matches.length - 1];
  if (!lastMatch) {
    return 0;
  }

  const sentenceStart = lastMatch.index + lastMatch[0].length;
  return Math.min(chunk.length - sentenceStart, 220);
}

export function splitLongText(text, maxLength = MAX_CHUNK_LENGTH) {
  if (text.length <= maxLength) {
    return text ? [text] : [];
  }

  const chunks = [];
  let start = 0;

  while (start < text.length) {
    let end = Math.min(start + maxLength, text.length);

    if (end < text.length) {
      const window = text.slice(start, end);
      const sentenceBreak = Math.max(
        window.lastIndexOf('. '),
        window.lastIndexOf('? '),
        window.lastIndexOf('! '),
        window.lastIndexOf('; '),
      );

      if (sentenceBreak > maxLength * MIN_BREAK_RATIO) {
        end = start + sentenceBreak + 1;
      } else {
        const spaceBreak = text.lastIndexOf(' ', end);
        if (spaceBreak > start + maxLength * MIN_BREAK_RATIO) {
          end = spaceBreak;
        }
      }
    }

    const chunk = text.slice(start, end).trim();
    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= text.length) {
      break;
    }

    const overlapStart = findOverlapStart(chunk);
    const nextStart = end - overlapStart;
    start = nextStart > start ? nextStart : end;
  }

  return chunks;
}

function findH1End(content) {
  const match = /^#\s+(.+)$/m.exec(content);
  return match ? match.index + match[0].length : 0;
}

function collectHeadings(content) {
  const headings = [];
  const pattern = /^(#{2,3})\s+(.+)$/gm;
  let match = pattern.exec(content);

  while (match) {
    const rawHeading = match[2].replace(/\s+#+\s*$/, '').trim();
    const idMatch = /\s*\{#([^}]+)\}\s*$/.exec(rawHeading);
    const heading = cleanMarkdownToText(
      idMatch ? rawHeading.slice(0, idMatch.index) : rawHeading,
    );

    headings.push({
      level: match[1].length,
      heading,
      explicitId: idMatch?.[1] ?? '',
      start: match.index,
      end: match.index + match[0].length,
    });
    match = pattern.exec(content);
  }

  return headings;
}

function makeEntry({doc, category, heading, text, level, anchor, suffix}) {
  const permalink = doc.permalink ?? '';
  const url = anchor ? `${permalink.split('#')[0]}#${anchor}` : permalink;

  return {
    id: `${doc.id ?? permalink}#${anchor || 'intro'}-${suffix}`,
    title: doc.title ?? '',
    category,
    heading,
    text,
    permalink,
    anchor,
    url,
    level,
  };
}

/**
 * Devuelve una entrada por sección (y una de introducción). Las secciones que
 * superan el límite se dividen en fragmentos con solape de una frase.
 *
 * @param {{id?: string, title?: string, permalink?: string, toc?: Array}} doc
 * @param {string} content
 * @param {string} category
 * @returns {Array<{id: string, title: string, category: string, heading: string, text: string, permalink: string, anchor: string, url: string, level: number}>}
 */
export function buildSections(doc, content, category) {
  const source = stripMdxModuleLines(stripCodeBlocks(stripFrontMatter(content ?? '')));
  const headings = collectHeadings(source);
  const tocEntries = flattenToc(doc.toc);
  const slugger = createSlugger();
  const sections = [];
  const h1End = findH1End(source);
  const firstHeadingStart = headings[0]?.start ?? source.length;
  const introText = cleanMarkdownToText(source.slice(h1End, firstHeadingStart));

  if (introText) {
    const introChunks = splitLongText(introText);
    introChunks.forEach((text, index) => {
      sections.push(
        makeEntry({
          doc,
          category,
          heading: 'Introducción',
          text,
          level: 2,
          anchor: '',
          suffix: `intro-${index}`,
        }),
      );
    });
  }

  headings.forEach((heading, index) => {
    const nextHeading = headings[index + 1];
    const sectionEnd = nextHeading?.start ?? source.length;
    const rawText = source.slice(heading.end, sectionEnd);
    const text = cleanMarkdownToText(rawText);
    const tocAnchor = findAnchor(tocEntries, heading.heading, heading.level);
    const anchor =
      tocAnchor || heading.explicitId || slugger.slug(heading.heading);
    const chunks = splitLongText(text);

    if (chunks.length === 0) {
      sections.push(
        makeEntry({
          doc,
          category,
          heading: heading.heading,
          text: '',
          level: heading.level,
          anchor,
          suffix: `${index}-0`,
        }),
      );
      return;
    }

    chunks.forEach((chunk, chunkIndex) => {
      sections.push(
        makeEntry({
          doc,
          category,
          heading: heading.heading,
          text: chunk,
          level: heading.level,
          anchor,
          suffix: `${index}-${chunkIndex}`,
        }),
      );
    });
  });

  return sections;
}
