import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

type ChatMessage = { role: 'user' | 'assistant'; content: string };
type Provider = 'openai' | 'anthropic' | 'gemini';

const PROVIDERS: Record<Provider, { key: string; model: string }> = {
  openai: { key: 'OPENAI_API_KEY', model: process.env.OPENAI_MODEL || 'gpt-6.2-sol' },
  anthropic: { key: 'ANTHROPIC_API_KEY', model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5' },
  gemini: { key: 'GEMINI_API_KEY', model: process.env.GEMINI_MODEL || 'gemini-3.8-flash' },
};

export async function POST(request: Request) {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
      return NextResponse.json({ error: 'Сначала настрой вход в UNIVERSE через Supabase.' }, { status: 503 });
    }
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: 'Войди в UNIVERSE, чтобы пользоваться AI Chat.' }, { status: 401 });
    }

    const body = await request.json();
    const provider = body?.provider as Provider;
    const messages = body?.messages as ChatMessage[];

    if (!Object.hasOwn(PROVIDERS, provider)) {
      return NextResponse.json({ error: 'Выбери поддерживаемую модель.' }, { status: 400 });
    }
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 30) {
      return NextResponse.json({ error: 'Проверь историю сообщений.' }, { status: 400 });
    }
    const cleanMessages = messages.filter((m) =>
      m && (m.role === 'user' || m.role === 'assistant') &&
      typeof m.content === 'string' && m.content.trim().length > 0
    ).map((m) => ({ role: m.role, content: m.content.slice(0, 12000) }));

    if (cleanMessages.length !== messages.length) {
      return NextResponse.json({ error: 'Некорректный формат сообщений.' }, { status: 400 });
    }

    const config = PROVIDERS[provider];
    const apiKey = process.env[config.key];
    if (!apiKey) {
      return NextResponse.json({
        error: `Для ${provider} ещё не добавлен серверный API-ключ. Добавь ${config.key} в переменные окружения хостинга.`,
      }, { status: 503 });
    }

    let response: Response;
    if (provider === 'openai') {
      response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: config.model, messages: cleanMessages, max_completion_tokens: 1200 }),
      });
    } else if (provider === 'anthropic') {
      response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: config.model,
          max_tokens: 1200,
          messages: cleanMessages,
        }),
      });
    } else {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.model)}:generateContent`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify({
            contents: cleanMessages.map((m) => ({
              role: m.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: m.content }],
            })),
            generationConfig: { maxOutputTokens: 1200 },
          }),
        }
      );
    }

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || data?.message || 'Провайдер не смог обработать запрос. Проверь API-ключ и доступ к модели.' },
        { status: response.status === 401 ? 401 : 502 }
      );
    }

    let answer = '';
    if (provider === 'openai') answer = data?.choices?.[0]?.message?.content || '';
    else if (provider === 'anthropic') answer = (data?.content || []).filter((part: { type?: string }) => part.type === 'text').map((part: { text?: string }) => part.text || '').join('\n');
    else answer = (data?.candidates?.[0]?.content?.parts || []).map((part: { text?: string }) => part.text || '').join('\n');

    if (!answer.trim()) {
      return NextResponse.json({ error: 'Модель вернула пустой ответ. Попробуй ещё раз.' }, { status: 502 });
    }
    return NextResponse.json({ answer, model: config.model });
  } catch {
    return NextResponse.json({ error: 'Не удалось обработать запрос. Попробуй ещё раз.' }, { status: 500 });
  }
}
