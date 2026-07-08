"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { matchKnowledgeBase } from "@/lib/assistant/match";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Bot, Send, X } from "lucide-react";

interface ChatMessage {
  role: "bot" | "user";
  text: string;
  linkHref?: string;
  linkLabel?: string;
  originalQuestion?: string;
  suggestions?: string[];
}

const MENU_TRIGGERS = ["assistant", "msaidizi", "help", "msaada", "menu", "menyu"];

export function AssistantWidget() {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "bot", text: t.assistant.greeting }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  function localAnswer(trimmed: string): ChatMessage {
    const match = matchKnowledgeBase(trimmed, t.assistant.kb);
    return match
      ? { role: "bot", text: match.answer, linkHref: match.linkHref, linkLabel: match.linkLabel }
      : { role: "bot", text: t.assistant.fallbackText, originalQuestion: trimmed };
  }

  async function respondTo(text: string) {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const userMessage: ChatMessage = { role: "user", text: trimmed };
    setInput("");

    if (MENU_TRIGGERS.includes(trimmed.toLowerCase())) {
      setMessages((prev) => [
        ...prev,
        userMessage,
        { role: "bot", text: t.assistant.menuIntro, suggestions: t.assistant.kb.map((e) => e.question) },
      ]);
      return;
    }

    setMessages((prev) => [...prev, userMessage]);
    setThinking(true);

    try {
      const history = messages
        .filter((m) => !m.suggestions)
        .slice(-8)
        .map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.text }));

      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history, lang }),
      });

      if (!res.ok) throw new Error("assistant api unavailable");
      const data = await res.json();
      if (!data.reply) throw new Error("empty reply");

      const linkMatch = matchKnowledgeBase(trimmed, t.assistant.kb);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: data.reply, linkHref: linkMatch?.linkHref, linkLabel: linkMatch?.linkLabel },
      ]);
    } catch {
      setMessages((prev) => [...prev, localAnswer(trimmed)]);
    } finally {
      setThinking(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    respondTo(input);
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label={t.assistant.launcherLabel}
          className="fixed bottom-5 left-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-900 text-gold-400 shadow-[0_8px_24px_rgba(12,42,23,0.4)] transition hover:scale-105 hover:bg-green-800"
        >
          <Bot size={26} />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed inset-0 z-[60] flex flex-col bg-white"
          >
            <div className="flex items-center gap-3 bg-green-900 px-5 py-4 sm:px-8">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-gold-400">
                <Bot size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-base font-bold !text-white sm:text-lg">{t.assistant.title}</p>
                <p className="truncate text-xs text-white/70">{t.assistant.subtitle}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label={t.assistant.close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto bg-cream-2/40 px-4 py-6 sm:px-8">
              <div className="mx-auto flex max-w-2xl flex-col gap-3">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-[75%] sm:text-base",
                        msg.role === "user"
                          ? "rounded-br-sm bg-green-800 text-white"
                          : "rounded-bl-sm border border-green-900/10 bg-white text-ink/85"
                      )}
                    >
                      {msg.text}
                      {msg.linkHref && msg.linkLabel && (
                        <Link
                          href={msg.linkHref}
                          onClick={() => setOpen(false)}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-gold-700 underline underline-offset-2"
                        >
                          {msg.linkLabel} · {t.assistant.goToPage}
                        </Link>
                      )}
                      {msg.originalQuestion && (
                        <a
                          href={buildWhatsAppLink(DEFAULT_WHATSAPP_NUMBER, fallbackWhatsAppMessage(msg.originalQuestion))}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-green-700 underline underline-offset-2"
                        >
                          {t.assistant.fallbackWhatsapp}
                        </a>
                      )}
                      {msg.suggestions && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {msg.suggestions.map((q) => (
                            <button
                              key={q}
                              onClick={() => respondTo(q)}
                              className="rounded-full border border-green-900/15 bg-cream-2/40 px-2.5 py-1 text-[11px] font-semibold text-green-800 transition hover:border-green-800 hover:bg-green-50"
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {thinking && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-green-900/10 bg-white px-4 py-3">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-800 [animation-delay:-0.2s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-800 [animation-delay:-0.1s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-green-800" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-green-900/10 bg-white px-4 py-2.5 sm:px-8">
              <div className="mx-auto flex max-w-2xl flex-wrap gap-1.5">
                {t.assistant.quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => respondTo(q)}
                    className="rounded-full border border-green-900/15 px-2.5 py-1 text-[11px] font-semibold text-green-800 transition hover:border-green-800 hover:bg-green-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="border-t border-green-900/10 bg-white p-3 sm:px-8 sm:py-4">
              <div className="mx-auto flex max-w-2xl items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.assistant.inputPlaceholder}
                  autoFocus
                  className="flex-1 rounded-full border border-green-900/15 bg-cream-2/40 px-4 py-2.5 text-sm outline-none focus:border-green-800"
                />
                <button
                  type="submit"
                  aria-label={t.assistant.send}
                  disabled={thinking}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-900 text-gold-400 transition hover:bg-green-800 disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function fallbackWhatsAppMessage(originalQuestion: string) {
  return `Hello Singida Fresh, I have a question the website assistant couldn't answer: ${originalQuestion}`;
}
