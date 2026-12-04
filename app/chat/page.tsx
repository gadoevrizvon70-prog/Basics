'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUp, Bot, Check, ChevronDown, LoaderCircle, MessageSquare, Plus, Sparkles } from 'lucide-react';

type Provider = 'openai' | 'anthropic' | 'gemini';
type Message = { role: 'user' | 'assistant'; content: string };

const providers: { id: Provider; name: string; model: string; color: string }[] = [
  { id: 'openai', name: 'ChatGPT', model: 'GPT-6.2 Astra', color: 'text-emerald-300' },
  { id: 'anthropic', name: 'Claude', model: 'Claude Opus 5.5', color: 'text-orange-300' },
  { id: 'gemini', name: 'Gemini', model: 'Gemini 3.8 Flash', color: 'text-sky-300' },
];

export default function ChatPage() {
  const [provider, setProvider] = useState<Provider>('openai');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function sendMessage(event?: FormEvent) {
    event?.preventDefault();
    const prompt = input.trim();
    if (!prompt || loading) return;
    const nextMessages: Message[] = [...messages, { role: 'user', content: prompt }];
    setMessages(nextMessages);
    setInput('');
    setError('');
    setLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider, messages: nextMessages }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Не удалось получить ответ.');
      setMessages([...nextMessages, { role: 'assistant', content: data.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Что-то пошло не так.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#080a12] text-white">
      <header className="flex h-[72px] items-center justify-between border-b border-white/[.07] px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Back to dashboard" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-400 hover:text-white"><ArrowLeft size={18}/></Link>
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-700"><Sparkles size={18}/></div>
          <div><p className="text-sm font-semibold tracking-[.15em]">UNIVERSE</p><p className="text-[10px] text-slate-500">AI CHAT</p></div>
        </div>
        <button onClick={() => { setMessages([]); setError(''); }} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-slate-300 hover:bg-white/[.05]"><Plus size={15}/> New chat</button>
      </header>

      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4">
        <div className="flex flex-wrap items-center justify-center gap-2 py-5">
          {providers.map((item) => (
            <button key={item.id} onClick={() => { setProvider(item.id); setError(''); }} className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs transition ${provider === item.id ? 'border-violet-300/40 bg-violet-300/10 text-white' : 'border-white/[.08] bg-white/[.025] text-slate-400 hover:text-white'}`}>
              <span className={item.color}><Bot size={15}/></span>{item.name}{provider === item.id && <Check size={13} className="text-violet-300"/>}
            </button>
          ))}
        </div>

        <div className="flex flex-1 flex-col justify-center py-8">
          {messages.length === 0 ? (
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl border border-violet-300/20 bg-violet-300/[.07] shadow-glow"><MessageSquare size={27} className="text-violet-200"/></div>
              <p className="text-[10px] font-semibold tracking-[.24em] text-violet-300">YOUR AI WORKSPACE</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">What’s on your mind?</h1>
              <p className="mt-3 text-sm leading-6 text-slate-400">Выбери модель и начни диалог. История появится здесь.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-2">
                {['Объясни сложную тему простыми словами','Помоги придумать идею проекта','Напиши план изучения программирования'].map((idea) => <button key={idea} onClick={() => setInput(idea)} className="rounded-full border border-white/[.09] bg-white/[.025] px-3 py-2 text-xs text-slate-400 hover:border-violet-300/30 hover:text-white">{idea}</button>)}
              </div>
            </div>
          ) : (
            <div className="space-y-6 py-6">
              {messages.map((message, index) => <div key={index} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {message.role === 'assistant' && <div className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-400/10 text-violet-200"><Bot size={17}/></div>}
                <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 ${message.role === 'user' ? 'bg-violet-500/20 text-violet-50' : 'border border-white/[.07] bg-white/[.035] text-slate-200'}`}>{message.content}</div>
              </div>)}
              {loading && <div className="flex items-center gap-3 text-xs text-slate-400"><LoaderCircle size={16} className="animate-spin text-violet-300"/> {providers.find((p) => p.id === provider)?.name} is thinking…</div>}
            </div>
          )}
          {error && <div role="alert" className="mx-auto mt-4 max-w-xl rounded-xl border border-amber-300/20 bg-amber-300/[.06] px-4 py-3 text-xs leading-5 text-amber-100">{error}</div>}
        </div>

        <form onSubmit={sendMessage} className="sticky bottom-0 mb-5 rounded-2xl border border-white/[.12] bg-[#111522] p-2 shadow-2xl shadow-black/30 focus-within:border-violet-300/40">
          <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }} rows={2} placeholder="Напиши сообщение..." className="max-h-40 min-h-[56px] w-full resize-y bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-500" />
          <div className="flex items-center justify-between px-2 pb-1">
            <span className="text-[10px] text-slate-600">Enter — отправить · Shift + Enter — новая строка</span>
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message" className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"><ArrowUp size={18}/></button>
          </div>
        </form>
        <p className="pb-4 text-center text-[10px] text-slate-600">Ответы генерируются через API выбранного провайдера. Проверяй важную информацию.</p>
      </section>
    </main>
  );
}
