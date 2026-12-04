import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { universe: { bg: '#080a12', panel: '#101421', line: '#20283a', muted: '#8b94aa', accent: '#8b7cff' } }, boxShadow: { glow: '0 0 40px rgba(139,124,255,.18)' } } },
  plugins: [],
};
export default config;
