'use client';

import { useRef, useState } from 'react';
import { RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { site } from '../site';
import Link from 'next/link';
import { answerFor } from '../assistant.mjs';
import { usePathname } from 'next/navigation';

const endpoint = process.env.NEXT_PUBLIC_CHAT_URL;
const topics = ['Experience', 'Projects', 'Skills', 'Education', 'Contact', 'Writing'];
type ProfileProject = Pick<
  (typeof import('../data').projects)[number],
  'slug' | 'name' | 'link' | 'tags' | 'desc' | 'evaluation'
> & { github?: string };
type Message = {
  role: 'user' | 'assistant';
  text: string;
  href?: string;
  label?: string;
  suggestions?: string[];
  slug?: string;
  path?: string;
  download?: boolean;
};
export default function ChatWidget({ projects }: { projects: ProfileProject[] }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const previous = messages.at(-1);
  const current = projects.find((p) => pathname.includes(p.link));
  const context = previous?.path === pathname ? previous.slug : current?.slug;
  const choices = previous?.path === pathname ? previous.suggestions : undefined;
  const defaults = current
    ? ['How does it work?', 'What stack does it use?', 'Try its demo', 'Projects']
    : topics;
  function append(message: Message) {
    setMessages((prev) => [...prev.slice(-19), message]);
    requestAnimationFrame(() => {
      const panel = log.current;
      const answer = panel?.querySelector('[role="log"] > p:last-child');
      if (panel && answer) {
        // Keep the start of a longer answer readable on small screens.
        const top =
          answer.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop;
        panel.scrollTop = Math.min(top - 8, panel.scrollHeight - panel.clientHeight);
      }
    });
  }
  async function ask(question: string) {
    if (!question || loading) return;
    const answer = answerFor(question, projects, context);
    append({ role: 'user', text: question });
    let reply = answer.text;
    if (endpoint && !('download' in answer) && !answer.href.startsWith('https://')) {
      setLoading(true);
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, project: answer.slug }),
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (typeof data.reply === 'string' && data.reply.trim()) reply = data.reply;
      } catch {
        reply = 'AI is unavailable. From the portfolio: ' + answer.text;
      } finally {
        setLoading(false);
      }
    }
    append({ ...answer, role: 'assistant', text: reply, path: pathname });
  }
  return (
    <>
      <button
        className="chat-launch"
        aria-label="Open portfolio assistant"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Sparkles size={21} />
      </button>
      <dialog aria-label="Portfolio assistant" ref={dialog} className="chat">
        <div className="flex items-center gap-2 p-3 border-b border-slate-700 text-sm sm:text-base">
          <Sparkles size={18} color="var(--accent)" /> Portfolio assistant
          <div className="ml-auto flex">
            {messages.length > 0 && (
              <button
                aria-label="Clear conversation"
                title="Clear conversation"
                disabled={loading}
                className="p-2"
                onClick={() => setMessages([])}
              >
                <RotateCcw size={16} />
              </button>
            )}
            <button aria-label="Close chat" className="p-2" onClick={() => dialog.current?.close()}>
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="overflow-y-auto overscroll-contain p-4 flex-1 text-sm" ref={log}>
          <p>
            {endpoint
              ? 'Your question and project topic go to Groq. Leave out private information.'
              : 'Ask about Sameem or choose a topic. Answers come from this portfolio.'}
          </p>
          {current && <p className="text-teal-200 mt-2">Viewing {current.name}</p>}
          <div role="log" aria-live="polite" className="mt-3">
            {messages.map((m, i) => (
              <p
                key={i}
                className={
                  'rounded-xl p-3 mb-2 whitespace-pre-wrap break-words ' +
                  (m.role === 'assistant' ? 'bg-slate-800 mr-4' : 'bg-teal-900 ml-4')
                }
              >
                {m.text}
                {m.download ? (
                  <a
                    className="block text-teal-200 underline mt-2"
                    href={new URL(site).pathname.replace(/\/$/, '') + '/Sameem-Qureshi-Resume.pdf'}
                    download
                  >
                    Download résumé ↓
                  </a>
                ) : (
                  m.href && (
                    <Link
                      className="block text-teal-200 underline mt-2"
                      href={m.href}
                      onClick={() => dialog.current?.close()}
                    >
                      {m.label} ↗
                    </Link>
                  )
                )}
              </p>
            ))}
            {loading && <p>Thinking…</p>}
          </div>
          {!loading && (
            <div className="choices">
              {(choices ?? defaults).map((q) => (
                <button key={q} onClick={() => ask(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>
        <form
          className="flex p-3 gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            ask(String(new FormData(form).get('question')).trim());
            form.reset();
          }}
        >
          <input
            readOnly={loading}
            required
            name="question"
            maxLength={500}
            aria-label="Your question"
            placeholder="Ask a question…"
            className="min-w-0 flex-1 rounded-lg px-3 py-2 bg-black/40"
          />
          <button
            disabled={loading}
            aria-label="Send question"
            className="p-3 rounded-lg bg-teal-300 text-black"
          >
            <Send size={17} />
          </button>
        </form>
      </dialog>
    </>
  );
}
