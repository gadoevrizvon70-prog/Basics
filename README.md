# UNIVERSE

UNIVERSE is a dark, modular AI workspace for chat, image, video, voice, code, 3D, and connected tools.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## AI chat API keys

The chat route reads provider keys on the server only:

- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `GEMINI_API_KEY`

For local development, add keys to `.env.local` on your own computer. Do not paste keys into chat, source files, screenshots, or GitHub commits. Do not prefix secret variables with `NEXT_PUBLIC_`.

Optional model settings are listed in `.env.example`. Model availability depends on the provider account.

## Before public deployment

The chat API is not yet protected by user sign-in, quotas, or durable rate limiting. **Do not add paid API keys to a public deployment until those protections are implemented.** Otherwise, someone could send requests through the endpoint and consume the account's API allowance.

API usage can cost money and is separate from ChatGPT, Claude, or Gemini subscriptions. Ask a parent or guardian to help with provider accounts, billing, and any paid usage.

## Project status

The dashboard and AI chat interface are in place. Provider API routes are prepared, but real replies require valid server-side keys and the selected model to be enabled for that provider account.
