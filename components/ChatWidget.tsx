"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./ui";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content: "Hi, I'm Denti 👋 I help dental practices figure out how to attract more patients. What would you like to grow — implants, Invisalign, new families, or something else?",
};

const QUICK = ["What does it cost?", "How does dental SEO work?", "Do you offer exclusivity?", "Book a free audit"];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [nudge, setNudge] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setNudge(true), 25000);
    const hide = setTimeout(() => setNudge(false), 37000);
    return () => {
      clearTimeout(t);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Don't send the canned greeting to the model.
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply || "Sorry, something went wrong." }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "I'm having trouble connecting. You can always reach us via the free audit form." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && nudge && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-24 right-6 z-50 hidden max-w-[15rem] animate-rise rounded-3xl sm:block rounded-br-md bg-white px-5 py-3.5 text-left text-sm text-ink shadow-soft"
        >
          Want to see how many patients you&apos;re missing? Ask me 👋
        </button>
      )}

      <button
        onClick={() => {
          setOpen((v) => !v);
          setNudge(false);
        }}
        aria-label={open ? "Close chat" : "Open chat with Dentologist assistant"}
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-float transition hover:scale-105"
      >
        <Icon name={open ? "close" : "chat"} className="h-6 w-6" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Dentologist chat assistant"
          className="fixed bottom-24 right-4 z-50 flex h-[min(34rem,calc(100vh-8rem))] w-[calc(100vw-2rem)] max-w-sm animate-rise flex-col overflow-hidden rounded-[28px] border border-ink/[0.06] bg-white shadow-float sm:right-6"
        >
          <div className="relative flex items-center gap-3 overflow-hidden bg-ink px-5 py-4 text-white">
            <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-iris-600/60 blur-3xl" />
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-iris font-semibold text-white">D</span>
            <div className="relative">
              <p className="text-sm font-semibold">Denti · Growth assistant</p>
              <p className="flex items-center gap-1.5 text-xs text-white/60">
                <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" /> Online now
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-mist p-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user" ? "rounded-br-sm bg-ink text-white" : "rounded-bl-sm bg-white text-ink shadow-sm"
                  }`}
                >
                  {m.content}
                </p>
              </div>
            ))}
            {loading && (
              <div className="flex gap-1 px-2" aria-label="Assistant is typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-ink/30" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </div>
            )}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button key={q} onClick={() => send(q)} className="rounded-full border border-ink/15 bg-white px-3 py-1.5 text-xs font-medium hover:border-iris-400">
                    {q}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-ink/10 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about growing your practice…"
              className="input border-0 bg-mist py-3 focus:ring-2"
              aria-label="Message"
              maxLength={1000}
            />
            <button type="submit" disabled={loading || !input.trim()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white disabled:opacity-30" aria-label="Send">
              <Icon name="send" className="h-4 w-4" />
            </button>
          </form>
          <p className="px-4 pb-2 text-center text-[10px] text-ink/40">AI assistant · No medical advice · Don&apos;t share patient health info</p>
        </div>
      )}
    </>
  );
}
