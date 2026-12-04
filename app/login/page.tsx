'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, LoaderCircle, LockKeyhole, Mail, Sparkles } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const supabaseReady = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');

    try {
      const supabase = createClient();
      if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin + '/login?confirmed=1' },
        });
        if (authError) throw authError;
        if (data.session) {
          router.replace('/chat');
          router.refresh();
        } else {
          setNotice('Аккаунт создан. Проверь почту и подтверди адрес, затем войди.');
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) throw authError;
        const params = new URLSearchParams(window.location.search);
        const requested = params.get('next');
        const destination = requested && requested.startsWith('/') && !requested.startsWith('//') ? requested : '/chat';
        router.replace(destination);
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось выполнить запрос.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080a12] px-4 py-10 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(111,83,255,.22),transparent_48%)]" />
      <Link href="/" className="absolute left-5 top-5 inline-flex items-center gap-2 text-xs text-slate-400 transition hover:text-white"><ArrowLeft size={16}/> На главную</Link>
      <section className="relative w-full max-w-md rounded-3xl border border-white/[.09] bg-[#101421]/90 p-7 shadow-2xl shadow-black/40 sm:p-9">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-400 to-indigo-700 shadow-glow"><Sparkles size={25}/></div>
          <p className="text-xs font-semibold tracking-[.22em] text-violet-300">UNIVERSE</p>
          <h1 className="mt-3 text-2xl font-semibold">{mode === 'login' ? 'С возвращением' : 'Создать аккаунт'}</h1>
          <p className="mt-2 text-sm text-slate-500">{mode === 'login' ? 'Войди, чтобы продолжить работу.' : 'Создай личное пространство UNIVERSE.'}</p>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-xl border border-white/[.08] bg-black/20 p-1">
          <button type="button" onClick={() => { setMode('login'); setError(''); setNotice(''); }} className={`rounded-lg py-2.5 text-xs transition ${mode === 'login' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>Войти</button>
          <button type="button" onClick={() => { setMode('signup'); setError(''); setNotice(''); }} className={`rounded-lg py-2.5 text-xs transition ${mode === 'signup' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>Регистрация</button>
        </div>

        {!supabaseReady && <p role="status" className="mb-4 rounded-xl border border-amber-300/20 bg-amber-300/[.06] px-3 py-3 text-xs leading-5 text-amber-100">Вход ещё не настроен. Сначала добавьте URL проекта Supabase и publishable key в переменные окружения.</p>}
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="mb-2 block text-xs text-slate-400">Электронная почта</span>
            <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3.5 focus-within:border-violet-300/40"><Mail size={16} className="text-slate-500"/><input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-600"/></span>
          </label>
          <label className="block">
            <span className="mb-2 block text-xs text-slate-400">Пароль</span>
            <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3.5 focus-within:border-violet-300/40"><LockKeyhole size={16} className="text-slate-500"/><input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Минимум 8 символов" className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-600"/></span>
          </label>
          {notice && <p role="status" className="rounded-xl border border-emerald-300/20 bg-emerald-300/[.06] px-3 py-3 text-xs leading-5 text-emerald-200">{notice}</p>}
          {error && <p role="alert" className="rounded-xl border border-rose-300/20 bg-rose-300/[.06] px-3 py-3 text-xs leading-5 text-rose-200">{error}</p>}
          <button type="submit" disabled={busy || !supabaseReady} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 text-sm font-medium transition hover:brightness-110 disabled:opacity-50">{busy && <LoaderCircle size={16} className="animate-spin"/>}{mode === 'login' ? 'Войти в UNIVERSE' : 'Создать аккаунт'}</button>
        </form>
        <p className="mt-6 text-center text-[10px] leading-5 text-slate-600">Используя аккаунт, соблюдай правила сервиса и не делись паролем. Для настройки аккаунта и подтверждения почты при необходимости попроси помощи у родителя или опекуна.</p>
      </section>
    </main>
  );
}
