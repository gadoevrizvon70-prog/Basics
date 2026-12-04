import { ArrowUpRight, AudioLines, Blocks, Bot, Code2, Compass, Film, Image as ImageIcon, Layers3, MessageSquare, Plus, Search, Settings2, Sparkles, WandSparkles } from 'lucide-react';

const toneClasses: Record<string, string> = { violet: 'bg-violet-400/10 text-violet-300', pink: 'bg-pink-400/10 text-pink-300', blue: 'bg-blue-400/10 text-blue-300', green: 'bg-green-400/10 text-green-300', orange: 'bg-orange-400/10 text-orange-300', cyan: 'bg-cyan-400/10 text-cyan-300' };

const tools = [
  { name: 'AI Chat', detail: 'Talk to leading AI models', icon: MessageSquare, tag: 'POPULAR', tone: 'violet', href: '/chat' },
  { name: 'AI Image', detail: 'Create visuals from ideas', icon: ImageIcon, tag: 'CREATE', tone: 'pink' },
  { name: 'AI Video', detail: 'Bring stories to life', icon: Film, tag: 'CREATE', tone: 'blue' },
  { name: 'AI Voice', detail: 'Speech and voice studio', icon: AudioLines, tag: 'AUDIO', tone: 'green' },
  { name: 'AI Code', detail: 'Build and understand code', icon: Code2, tag: 'BUILD', tone: 'orange' },
  { name: 'AI 3D', detail: 'Explore 3D creation', icon: Blocks, tag: 'LAB', tone: 'cyan' },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080a12] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_55%_-15%,rgba(111,83,255,.20),transparent_48%),radial-gradient(ellipse_at_100%_75%,rgba(33,112,190,.09),transparent_35%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-[1440px]">
        <aside className="hidden w-[248px] shrink-0 border-r border-white/[.07] px-5 py-7 lg:flex lg:flex-col">
          <a href="#home" className="flex items-center gap-3 px-2 text-lg font-semibold tracking-[.18em]"><span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-700 shadow-glow"><Sparkles size={19}/></span> UNIVERSE</a>
          <div className="mt-12 space-y-2">
            <p className="px-3 pb-2 text-[10px] font-semibold tracking-[.22em] text-slate-500">WORKSPACE</p>
            <a className="flex items-center gap-3 rounded-xl bg-white/[.08] px-3 py-3 text-sm text-white" href="#home"><Compass size={17}/> Overview</a>
            <a className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 transition hover:bg-white/[.05] hover:text-white" href="#tools"><WandSparkles size={17}/> AI tools</a>
            <a className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 transition hover:bg-white/[.05] hover:text-white" href="#projects"><Layers3 size={17}/> My projects</a>
          </div>
          <div className="mt-10 space-y-2">
            <p className="px-3 pb-2 text-[10px] font-semibold tracking-[.22em] text-slate-500">PERSONAL</p>
            <a className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 hover:bg-white/[.05] hover:text-white" href="#settings"><Settings2 size={17}/> Settings</a>
          </div>
          <div className="mt-auto rounded-2xl border border-white/[.08] bg-white/[.035] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium"><Bot size={17} className="text-violet-300"/> Your AI space</div>
            <p className="text-xs leading-5 text-slate-400">A single place for ideas, creativity and building.</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-1/3 rounded-full bg-gradient-to-r from-violet-400 to-blue-400"/></div>
            <p className="mt-2 text-[10px] text-slate-500">Early access · Foundation</p>
          </div>
        </aside>

        <section id="home" className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-12 lg:py-8">
          <header className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 lg:hidden"><span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-700"><Sparkles size={19}/></span><span className="font-semibold tracking-[.16em]">UNIVERSE</span></div>
            <div className="hidden text-sm text-slate-400 sm:block">Saturday, December 5 <span className="mx-2 text-slate-700">/</span> <span className="text-slate-300">Your creative command center</span></div>
            <div className="ml-auto flex items-center gap-3"><button aria-label="Search" className="grid h-10 w-10 place-items-center rounded-xl border border-white/[.08] bg-white/[.03] text-slate-400 hover:text-white"><Search size={17}/></button><a href="/login" className="rounded-xl border border-violet-300/25 bg-violet-400/10 px-4 py-2.5 text-xs font-medium text-violet-200 transition hover:bg-violet-400/20">Sign in</a></div>
          </header>

          <div className="mx-auto mt-14 max-w-4xl text-center sm:mt-20">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[.07] px-3 py-1.5 text-[11px] tracking-wide text-violet-200"><Sparkles size={13}/> ONE SPACE. ENDLESS POSSIBILITIES.</div>
            <h1 className="text-4xl font-semibold leading-tight tracking-[-.045em] sm:text-6xl">Your ideas deserve<br/><span className="bg-gradient-to-r from-violet-300 via-indigo-300 to-sky-300 bg-clip-text text-transparent">a universe.</span></h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">Create, explore and build with AI — all from one beautifully connected workspace.</p>
            <div className="mx-auto mt-9 flex max-w-xl items-center gap-2 rounded-2xl border border-white/[.12] bg-[#111522]/90 p-2 shadow-2xl shadow-violet-950/20 focus-within:border-violet-300/40">
              <Sparkles className="ml-3 shrink-0 text-violet-300" size={18}/><input aria-label="Describe your idea" placeholder="What would you like to create today?" className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-white outline-none placeholder:text-slate-500"/><button className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-glow transition hover:scale-[1.03]" aria-label="Start creating"><ArrowUpRight size={19}/></button>
            </div>
            <p className="mt-3 text-[10px] text-slate-600">Your workspace is taking shape. AI connections will be added in upcoming steps.</p>
          </div>

          <div id="tools" className="mx-auto mt-20 max-w-5xl">
            <div className="mb-5 flex items-end justify-between"><div><p className="text-[10px] font-semibold tracking-[.22em] text-violet-300">THE TOOLKIT</p><h2 className="mt-2 text-xl font-semibold tracking-tight">Explore AI tools</h2></div><span className="text-xs text-slate-500">01 / 06</span></div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {tools.map(({name,detail,icon:Icon,tag,tone,href}) => <a key={name} href={href || '#coming-soon'} className="group rounded-2xl border border-white/[.08] bg-white/[.025] p-5 transition duration-200 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-white/[.05]"><div className="flex items-start justify-between"><span className={`grid h-11 w-11 place-items-center rounded-xl ${toneClasses[tone]}`}><Icon size={20}/></span><span className="rounded-full border border-white/[.08] px-2 py-1 text-[9px] tracking-[.15em] text-slate-500">{tag}</span></div><h3 className="mt-5 text-sm font-semibold">{name}</h3><p className="mt-1 text-xs text-slate-500">{detail}</p><div className="mt-5 flex items-center justify-between text-xs text-slate-500"><span>Explore tool</span><ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300"/></div></a>)}
            </div>
          </div>

          <div id="projects" className="mx-auto mb-12 mt-14 max-w-5xl rounded-2xl border border-dashed border-white/[.12] bg-white/[.015] p-6 sm:p-8"><div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"><div><div className="flex items-center gap-2 text-sm font-semibold"><Layers3 size={17} className="text-violet-300"/> Your projects</div><p className="mt-2 text-xs text-slate-500">Your creations and workspaces will appear here.</p></div><button className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-4 py-2.5 text-xs font-medium text-slate-300 hover:bg-white/10"><Plus size={15}/> New project</button></div></div>
          <footer className="mx-auto flex max-w-5xl flex-col justify-between gap-2 border-t border-white/[.06] py-6 text-[10px] text-slate-600 sm:flex-row"><span>© 2026 UNIVERSE. Built for what comes next.</span><span>Independent workspace · Integrations coming soon</span></footer>
        </section>
      </div>
    </main>
  );
}
