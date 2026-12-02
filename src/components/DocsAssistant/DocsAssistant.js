import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import LucideIcon from '@site/src/components/icons/LucideIcon';
import {createSearchIndex, getSnippet, searchSections} from './search.mjs';

const GREETING =
  'Hola 👋 Soy el asistente del manual de Agrimpex. Puedo ayudarte a encontrar procedimientos, campos y acciones. Prueba con una consulta o elige una sugerencia.';

const SUGGESTIONS = [
  '¿Cómo creo un usuario?',
  'Registrar un contenedor',
  'Desaduanaje',
  'Recuperar contraseña',
  'Consultar un cliente',
  'Ver reportes',
];

const FALLBACK_SUGGESTIONS = [
  'usuario',
  'contenedor',
  'desaduanaje',
  'reportes',
  'contraseña',
];

function getMessageCounter() {
  let counter = 0;
  return () => {
    counter += 1;
    return `ag-assistant-message-${counter}`;
  };
}

function getScrollBehavior() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

function ResultCard({result, query, onNavigate}) {
  return (
    <article className="ag-assistant-card">
      <div className="ag-assistant-card-meta">
        <span>{result.category}</span>
        <span aria-hidden="true">·</span>
        <span>{result.title}</span>
      </div>
      <h3 className="ag-assistant-card-heading">{result.heading}</h3>
      <p className="ag-assistant-card-snippet">
        {getSnippet(result.text, query)}
      </p>
      <Link
        className="ag-assistant-card-link"
        to={result.url}
        onClick={onNavigate}>
        Ver en el manual
        <LucideIcon name="ArrowRight" size={14} />
      </Link>
    </article>
  );
}

function Message({message, onSuggestion, onNavigate}) {
  return (
    <div
      className={`ag-assistant-message ag-assistant-message--${message.role}`}>
      <div className="ag-assistant-message-text">{message.text}</div>

      {message.results?.length > 0 && (
        <div className="ag-assistant-results">
          {message.results.map((result) => (
            <ResultCard
              key={result.id ?? result.url}
              result={result}
              query={message.query}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}

      {message.suggestions?.length > 0 && (
        <div className="ag-assistant-chips">
          {message.suggestions.map((suggestion) => (
            <button
              type="button"
              className="ag-assistant-chip"
              key={suggestion}
              onClick={() => onSuggestion(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DocsAssistant() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [index, setIndex] = useState(null);
  const [preparing, setPreparing] = useState(false);
  const pluginData = usePluginData('local-search-index');
  const sections = useMemo(() => pluginData?.sections ?? [], [pluginData]);
  const bubbleRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const messagesRef = useRef(null);
  const previousFocusRef = useRef(null);
  const greetedRef = useRef(false);
  const nextMessageId = useMemo(getMessageCounter, []);

  useEffect(() => {
    if (!open || greetedRef.current) {
      return;
    }

    greetedRef.current = true;
    setMessages([
      {
        id: nextMessageId(),
        role: 'assistant',
        text: GREETING,
        suggestions: SUGGESTIONS,
      },
    ]);
  }, [nextMessageId, open]);

  useEffect(() => {
    if (!open || index || sections.length === 0) {
      return undefined;
    }

    let cancelled = false;
    setPreparing(true);
    const timer = window.setTimeout(() => {
      try {
        if (!cancelled) {
          setIndex(createSearchIndex(sections));
        }
      } finally {
        if (!cancelled) {
          setPreparing(false);
        }
      }
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [index, open, sections]);

  const openAssistant = useCallback(() => {
    previousFocusRef.current = document.activeElement;
    setOpen(true);
  }, []);

  const closeAssistant = useCallback(() => {
    setOpen(false);
    setQuery('');
    previousFocusRef.current?.focus?.();
  }, []);

  useEffect(() => {
    if (open) {
      panelRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open && index && panelRef.current?.contains(document.activeElement)) {
      inputRef.current?.focus();
    }
  }, [index, open]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const onPointerDown = (event) => {
      if (
        panelRef.current?.contains(event.target) ||
        bubbleRef.current?.contains(event.target)
      ) {
        return;
      }
      closeAssistant();
    };

    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [closeAssistant, open]);

  useEffect(() => {
    if (!open || !messagesRef.current) {
      return;
    }

    messagesRef.current.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: getScrollBehavior(),
    });
  }, [messages, open, preparing]);

  const ask = useCallback(
    (question) => {
      const trimmed = question.trim();
      if (!trimmed || !index) {
        return;
      }

      const results = searchSections(index, trimmed, 3);
      const answer =
        results.length > 0
          ? {
              id: nextMessageId(),
              role: 'assistant',
              text:
                results.length === 1
                  ? 'Encontré esta sección del manual:'
                  : 'Encontré estas secciones del manual:',
              query: trimmed,
              results,
            }
          : {
              id: nextMessageId(),
              role: 'assistant',
              text: `No lo encontré en el manual. Prueba con otra palabra o elige una de estas consultas:`,
              tone: 'fallback',
              suggestions: FALLBACK_SUGGESTIONS,
            };

      setMessages((current) => [
        ...current,
        {id: nextMessageId(), role: 'user', text: trimmed},
        answer,
      ]);
      setQuery('');
    },
    [index, nextMessageId],
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    ask(query);
  };

  const onPanelKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeAssistant();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const focusable = panelRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled])',
    );
    if (!focusable?.length) {
      event.preventDefault();
      panelRef.current?.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="ag-assistant-root">
      {open && (
        <section
          id="ag-docs-assistant-panel"
          className="ag-assistant-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ag-assistant-title"
          tabIndex={-1}
          ref={panelRef}
          onKeyDown={onPanelKeyDown}>
          <header className="ag-assistant-header">
            <div className="ag-assistant-heading">
              <span className="ag-assistant-eyebrow">Asistente del manual</span>
              <h2 id="ag-assistant-title">Buscar en lenguaje natural</h2>
            </div>
            <button
              type="button"
              className="ag-assistant-close"
              onClick={closeAssistant}
              aria-label="Cerrar asistente">
              <LucideIcon name="X" size={18} />
            </button>
          </header>

          <div
            className="ag-assistant-messages"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            ref={messagesRef}>
            {messages.map((message) => (
              <Message
                key={message.id}
                message={message}
                onSuggestion={ask}
                onNavigate={closeAssistant}
              />
            ))}
            {preparing && (
              <div className="ag-assistant-preparing" role="status">
                Preparando el índice del manual…
              </div>
            )}
          </div>

          <form className="ag-assistant-form" onSubmit={handleSubmit}>
            <input
              id="ag-assistant-input"
              className="ag-assistant-input"
              type="search"
              value={query}
              ref={inputRef}
              disabled={!index}
              autoComplete="off"
              placeholder={
                preparing
                  ? 'Preparando búsqueda…'
                  : index
                    ? 'Escribe tu consulta…'
                    : 'Buscador no disponible'
              }
              aria-label="Escribe tu consulta para el asistente del manual"
              onChange={(event) => setQuery(event.target.value)}
            />
            <button
              type="submit"
              className="ag-assistant-send"
              disabled={!index || !query.trim()}
              aria-label="Buscar en el manual">
              <LucideIcon name="Send" size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`ag-assistant-bubble ${open ? 'ag-assistant-bubble--open' : ''}`}
        ref={bubbleRef}
        aria-expanded={open}
        aria-controls="ag-docs-assistant-panel"
        aria-label={open ? 'Cerrar asistente del manual' : 'Abrir asistente del manual'}
        onClick={open ? closeAssistant : openAssistant}>
        <LucideIcon name={open ? 'X' : 'MessageCircle'} size={22} />
        <span className="ag-assistant-bubble-label">
          {open ? 'Cerrar' : 'Asistente'}
        </span>
      </button>
    </div>
  );
}
