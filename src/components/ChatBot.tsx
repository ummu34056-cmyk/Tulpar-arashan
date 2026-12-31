import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { BotLink, CHAT_UI, getBotReply, Lang } from '../data/chatBot';

interface Message {
  id: number;
  from: 'bot' | 'user';
  /** Саламдашуунун тексти тандалган тилге жараша алынат. */
  text: string | null;
  links?: BotLink[];
}

const LANGS: { id: Lang; label: string }[] = [
  { id: 'ky', label: 'КЫР' },
  { id: 'ru', label: 'РУС' },
];

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('ky');
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'bot', text: null }]);
  const [horseId, setHorseId] = useState<string>();

  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const ui = CHAT_UI[lang];

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, open]);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  const ask = (question: string) => {
    if (!question.trim()) return;
    const reply = getBotReply(question, lang, horseId);
    setMessages((prev) => [
      ...prev,
      { id: prev.length, from: 'user', text: question.trim() },
      { id: prev.length + 1, from: 'bot', text: reply.text, links: reply.links },
    ]);
    setLang(reply.lang);
    if (reply.horseId) setHorseId(reply.horseId);
    setDraft('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={ui.open}
        aria-expanded={open}
        className="fixed bottom-20 right-5 z-40 inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:w-auto sm:px-5 rounded-full bg-[#14120F] text-[#DFC073] shadow-[0_8px_28px_rgba(0,0,0,0.55)] hover:bg-[#1E1B17] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 border border-[#C9A24A]/60"
      >
        <Bot className="w-5 h-5 shrink-0" strokeWidth={1.8} />
        <span className="hidden sm:inline text-[13px] font-semibold tracking-[0.03em] whitespace-nowrap">
          Чат-бот
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={ui.title}
          lang={lang}
          onKeyDown={handleKeyDown}
          className="fixed z-[60] inset-x-3 bottom-3 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[384px] h-[min(580px,calc(100dvh-1.5rem))] flex flex-col bg-[#100F0D] border border-[#C9A24A]/30 shadow-[0_16px_48px_rgba(0,0,0,0.7)] animate-tulpar-fade-in"
        >
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[#C9A24A]/20">
            <div className="min-w-0 flex-1">
              <p className="font-display text-xl font-semibold text-[#F8F5EE] leading-tight">{ui.title}</p>
              <p className="text-xs text-[#B9B1A1]">{ui.subtitle}</p>
            </div>
            <div className="flex border border-[#C9A24A]/30" role="group" aria-label="Тил / Язык">
              {LANGS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLang(id)}
                  aria-pressed={lang === id}
                  className={`px-2.5 h-9 text-xs font-semibold transition-colors ${
                    lang === id ? 'bg-[#C9A24A] text-[#090908]' : 'text-[#B9B1A1] hover:text-[#F8F5EE]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={ui.close}
              className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-[#F8F5EE] hover:text-[#DFC073] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-label={ui.log}
            tabIndex={0}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 space-y-3"
          >
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line break-words [overflow-wrap:anywhere] ${
                    m.from === 'user'
                      ? 'bg-[#C9A24A] text-[#090908]'
                      : 'bg-[#1E1B17] text-[#F8F5EE]'
                  }`}
                >
                  {m.text ?? ui.greeting}
                  {m.links && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {m.links.map((link) => {
                        const external = !link.href.startsWith('#');
                        return (
                          <a
                            key={link.href}
                            href={link.href}
                            {...(external
                              ? { target: '_blank', rel: 'noopener noreferrer' }
                              : { onClick: () => setOpen(false) })}
                            className="px-3 py-2 text-[13px] font-semibold border border-[#C9A24A]/50 text-[#DFC073] hover:bg-[#C9A24A] hover:text-[#090908] transition-colors"
                          >
                            {link.label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 px-4 pb-3">
            {ui.quick.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => ask(question)}
                className="px-3 py-2 text-xs text-[#B9B1A1] border border-[#C9A24A]/25 hover:border-[#C9A24A] hover:text-[#F8F5EE] transition-colors"
              >
                {question}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex border-t border-[#C9A24A]/20">
            {/* 16px: iOS киргизүү учурунда баракты чоңойтпошу үчүн */}
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={500}
              autoComplete="off"
              enterKeyHint="send"
              aria-label={ui.placeholder}
              placeholder={ui.placeholder}
              className="flex-1 min-w-0 px-4 py-3.5 text-base sm:text-sm bg-transparent text-[#F8F5EE] placeholder-[#827B6F] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label={ui.send}
              className="w-12 inline-flex items-center justify-center text-[#C9A24A] hover:text-[#DFC073] disabled:text-[#827B6F] transition-colors"
            >
              <Send className="w-5 h-5" strokeWidth={1.8} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
