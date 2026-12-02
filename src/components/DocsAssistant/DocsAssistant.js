import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import LucideIcon from '@site/src/components/icons/LucideIcon';
import {
  DEFAULT_SUGGESTIONS,
  FALLBACK_SUGGESTIONS,
  MAX_RESULTS,
  RESULT_WINDOW,
  analyzeMessage,
  buildSocialReply,
  consumeResults,
  createConversationState,
  getTechnicalLead,
  popPreviousTopic,
  recordSearch,
  rememberReply,
} from './conversation.mjs';
import {createSearchIndex, getSnippet, searchSections} from './search.mjs';

const INITIAL_GREETING =
  'Hola 👋 Soy el asistente del manual de Agrimpex. Puedo conversar brevemente y ayudarte a encontrar procedimientos, campos, acciones y conceptos. ¿En qué puedo ayudarte? También puedes elegir una sugerencia.';

const PANEL_EXIT_FALLBACK_MS = 500;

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

function formatMessageTime() {
  return new Date().toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function Message({message, onSuggestion, onNavigate}) {
  const isAssistant = message.role === 'assistant';
  const timestamp = useMemo(formatMessageTime, []);

  return (
    <div
      className={`ag-assistant-message ag-assistant-message--${message.role}`}>
      {isAssistant && (
        <span className="ag-assistant-message-avatar" aria-hidden="true">
          <LucideIcon name="Bot" size={14} />
        </span>
      )}

      <div className="ag-assistant-message-body">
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
          <div className="ag-assistant-suggestions">
            <span className="ag-assistant-suggestions-title">
              <LucideIcon name="Sparkles" size={13} />
              Sugerencias
            </span>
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
          </div>
        )}

        {!isAssistant && (
          <span className="ag-assistant-message-meta">
            <time>{timestamp}</time>
            <LucideIcon name="CheckCheck" size={13} />
            <span className="ag-assistant-sr-only">
              Mensaje enviado y leído
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

export default function DocsAssistant() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [index, setIndex] = useState(null);
  const [preparing, setPreparing] = useState(false);
  const [thinking, setThinking] = useState(false);
  const pluginData = usePluginData('local-search-index');
  const sections = useMemo(() => pluginData?.sections ?? [], [pluginData]);
  const bubbleRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const messagesRef = useRef(null);
  const previousFocusRef = useRef(null);
  const greetedRef = useRef(false);
  const conversationRef = useRef(createConversationState());
  const replyTimerRef = useRef(null);
  const exitTimerRef = useRef(null);
  const replyPendingRef = useRef(false);
  const nextMessageId = useMemo(getMessageCounter, []);
  const panelMounted = open || closing;

  useEffect(
    () => () => {
      if (replyTimerRef.current) {
        window.clearTimeout(replyTimerRef.current);
      }
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (!open || greetedRef.current) {
      return;
    }

    greetedRef.current = true;
    setMessages([
      {
        id: nextMessageId(),
        role: 'assistant',
        text: INITIAL_GREETING,
        suggestions: DEFAULT_SUGGESTIONS,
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

  const finishClose = useCallback(() => {
    if (exitTimerRef.current) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    setClosing(false);
  }, []);

  const openAssistant = useCallback(() => {
    previousFocusRef.current = document.activeElement;
    if (exitTimerRef.current) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    setClosing(false);
    setOpen(true);
  }, []);

  const closeAssistant = useCallback(() => {
    if (!open && !closing) {
      return;
    }

    setOpen(false);
    setClosing(true);
    setQuery('');
    const focusTarget = previousFocusRef.current ?? bubbleRef.current;
    focusTarget?.focus?.();
  }, [closing, open]);

  useEffect(() => {
    if (!closing) {
      return undefined;
    }

    exitTimerRef.current = window.setTimeout(
      finishClose,
      PANEL_EXIT_FALLBACK_MS,
    );

    return () => {
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
    };
  }, [closing, finishClose]);

  const onPanelAnimationEnd = (event) => {
    if (event.target !== event.currentTarget || !closing) {
      return;
    }
    finishClose();
  };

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
  }, [messages, open, preparing, thinking]);

  const ask = useCallback(
    (question) => {
      const trimmed = question.trim();
      if (!trimmed || replyPendingRef.current) {
        return;
      }

      const analysis = analyzeMessage(trimmed);

      if (!analysis.isSocial && !index) {
        return;
      }

      replyPendingRef.current = true;
      setMessages((current) => [
        ...current,
        {id: nextMessageId(), role: 'user', text: trimmed},
      ]);
      setQuery('');
      setThinking(true);

      // Pequeña pausa para que el indicador de escritura sea perceptible.
      const delay = analysis.isSocial ? 500 : 700;
      replyTimerRef.current = window.setTimeout(() => {
        const state = conversationRef.current;

        const buildSearchAnswer = (searchQuery, lead = '') => {
          const results = searchSections(index, searchQuery, MAX_RESULTS);
          const shown = recordSearch(state, searchQuery, results);

          if (shown.length === 0) {
            return {
              id: nextMessageId(),
              role: 'assistant',
              text: `${lead}No lo encontré en el manual. Prueba con otra palabra o elige una de estas consultas:`,
              tone: 'fallback',
              suggestions: FALLBACK_SUGGESTIONS,
            };
          }

          return {
            id: nextMessageId(),
            role: 'assistant',
            text: `${lead}${
              shown.length === 1
                ? 'Encontré esta sección del manual:'
                : 'Encontré estas secciones del manual:'
            }`,
            query: searchQuery,
            results: shown,
            suggestions:
              results.length > shown.length ? ['Dame más resultados'] : [],
          };
        };

        const buildWindowAnswer = (results, lead = '') => ({
          id: nextMessageId(),
          role: 'assistant',
          text: `${lead}${
            results.length === 1
              ? 'Aquí tienes otra sección del manual:'
              : 'Aquí tienes más secciones del manual:'
          }`,
          query: state.lastQuery,
          results,
          suggestions:
            state.resultCursor < state.lastResults.length
              ? ['Dame más resultados']
              : [],
        });

        const buildNoContextAnswer = () => {
          const reply = buildSocialReply(analysis);
          return {
            id: nextMessageId(),
            role: 'assistant',
            text: reply.text,
            suggestions: reply.suggestions,
          };
        };

        let answer;

        if (analysis.category === 'control') {
          if (analysis.intent === 'more-results') {
            if (!state.lastQuery) {
              answer = buildNoContextAnswer();
            } else {
              const next = consumeResults(state, RESULT_WINDOW);
              answer =
                next.length > 0
                  ? buildWindowAnswer(next)
                  : {
                      id: nextMessageId(),
                      role: 'assistant',
                      text: `No hay más resultados para «${state.lastQuery}». Prueba a reformular la consulta o cambiar alguna palabra.`,
                      tone: 'fallback',
                      suggestions: FALLBACK_SUGGESTIONS,
                    };
            }
          } else if (analysis.intent === 'other-option') {
            if (!state.lastQuery) {
              answer = buildNoContextAnswer();
            } else {
              const next = consumeResults(state, 1);
              answer =
                next.length > 0
                  ? buildWindowAnswer(next)
                  : {
                      id: nextMessageId(),
                      role: 'assistant',
                      text: `No tengo otra opción para «${state.lastQuery}». Prueba a reformular la consulta.`,
                      tone: 'fallback',
                      suggestions: FALLBACK_SUGGESTIONS,
                    };
            }
          } else if (analysis.intent === 'repeat') {
            answer = state.lastReply
              ? {...state.lastReply, id: nextMessageId()}
              : buildNoContextAnswer();
          } else if (analysis.intent === 'reformulate') {
            answer = state.lastQuery
              ? {
                  id: nextMessageId(),
                  role: 'assistant',
                  text: `Entendido. La última búsqueda fue sobre «${state.lastQuery}». ¿Quieres que la reformule o me das otra palabra clave?`,
                  suggestions: ['Dame más resultados'],
                }
              : buildNoContextAnswer();
          } else if (analysis.intent === 'correct') {
            answer = analysis.correction
              ? buildSearchAnswer(analysis.correction)
              : buildNoContextAnswer();
          } else if (analysis.intent === 'previous-topic') {
            const previous = popPreviousTopic(state);
            answer = previous
              ? buildSearchAnswer(previous)
              : buildNoContextAnswer();
          } else {
            answer = buildNoContextAnswer();
          }
        } else if (analysis.isSocial) {
          const lead = getTechnicalLead(analysis);

          if (analysis.intent === 'comprehension' && state.lastQuery) {
            answer = {
              id: nextMessageId(),
              role: 'assistant',
              text: `${lead}Sí, te sigo. Estamos hablando de «${state.lastQuery}». ¿Quieres que busque algo más sobre ese tema o prefieres otra consulta?`,
              suggestions: ['Dame más resultados'],
            };
          } else if (analysis.intent === 'availability' && state.lastQuery) {
            answer = {
              id: nextMessageId(),
              role: 'assistant',
              text: `${lead}Sí, estoy aquí y sigo la conversación sobre «${state.lastQuery}». Dime qué más quieres consultar.`,
              suggestions: ['Dame más resultados'],
            };
          } else {
            const reply = buildSocialReply(analysis);
            answer = {
              id: nextMessageId(),
              role: 'assistant',
              text: reply.text,
              suggestions: reply.suggestions,
            };
          }
        } else {
          answer = buildSearchAnswer(
            analysis.remainder || trimmed,
            getTechnicalLead(analysis),
          );
        }

        rememberReply(state, {
          role: 'assistant',
          text: answer.text,
          suggestions: answer.suggestions ?? [],
          query: answer.query ?? '',
          results: answer.results ?? [],
          tone: answer.tone,
        });

        setMessages((current) => [...current, answer]);
        setThinking(false);
        replyPendingRef.current = false;
        replyTimerRef.current = null;
      }, delay);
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
      {panelMounted && (
        <section
          id="ag-docs-assistant-panel"
          className={`ag-assistant-panel ${
            open
              ? 'ag-assistant-panel--open'
              : 'ag-assistant-panel--closing'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ag-assistant-title"
          aria-hidden={closing ? 'true' : undefined}
          inert={closing ? true : undefined}
          tabIndex={-1}
          ref={panelRef}
          onKeyDown={onPanelKeyDown}
          onAnimationEnd={onPanelAnimationEnd}>
          <header className="ag-assistant-header">
            <div className="ag-assistant-heading">
              <span className="ag-assistant-heading-icon" aria-hidden="true">
                <LucideIcon name="Bot" size={18} />
              </span>
              <div className="ag-assistant-heading-copy">
                <span className="ag-assistant-eyebrow">Asistente del manual</span>
                <h2 id="ag-assistant-title">Conversa y busca en el manual</h2>
              </div>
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
            aria-busy={thinking}
            ref={messagesRef}>
            {messages.map((message) => (
              <Message
                key={message.id}
                message={message}
                onSuggestion={ask}
                onNavigate={closeAssistant}
              />
            ))}
            {thinking && (
              <div
                className="ag-assistant-message ag-assistant-message--typing"
                role="status">
                <span className="ag-assistant-message-avatar" aria-hidden="true">
                  <LucideIcon name="Bot" size={14} />
                </span>
                <span
                  className="ag-assistant-typing-bubble"
                  aria-hidden="true">
                  <span className="ag-assistant-typing-dot" />
                  <span className="ag-assistant-typing-dot" />
                  <span className="ag-assistant-typing-dot" />
                </span>
                <span className="ag-assistant-sr-only">
                  El asistente está escribiendo…
                </span>
              </div>
            )}
            {preparing && (
              <div className="ag-assistant-preparing" role="status">
                Preparando el índice del manual…
              </div>
            )}
          </div>

          <form className="ag-assistant-form" onSubmit={handleSubmit}>
            <div className="ag-assistant-input-wrap">
              <span className="ag-assistant-input-icon" aria-hidden="true">
                <LucideIcon name="Search" size={16} />
              </span>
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
                      ? 'Escribe tu mensaje aquí…'
                      : 'Buscador no disponible'
                }
                aria-label="Escribe tu consulta o saludo para el asistente del manual"
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <button
              type="submit"
              className="ag-assistant-send"
              disabled={!index || !query.trim() || thinking}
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
        <span
          className="ag-assistant-bubble-icon"
          key={open ? 'close' : 'open'}>
          <LucideIcon name={open ? 'X' : 'MessageCircle'} size={22} />
        </span>
        <span
          className="ag-assistant-bubble-label"
          key={open ? 'close-label' : 'open-label'}>
          {open ? 'Cerrar' : 'Asistente'}
        </span>
      </button>
    </div>
  );
}
