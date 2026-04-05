function LiraMark() {
  return (
    <div className="lira-mark-wrap" aria-hidden="true">
      <svg className="lira-mark" viewBox="0 0 100 100" role="img">
        <title>Лира</title>

        <circle cx="20" cy="22" r="10" fill="#ef4444" />
        <circle cx="50" cy="20" r="10" fill="#22c55e" />
        <circle cx="80" cy="22" r="10" fill="#3b82f6" />

        <path d="M6 38c0-5 4-9 9-9h10v41c0 6-5 11-11 11H6V38Z" fill="#ef4444" />
        <path d="M23 45c0-8 6-14 14-14h26v50H37c-8 0-14-6-14-14V45Z" fill="#84cc16" />
        <path d="M75 29h10c5 0 9 4 9 9v43h-8c-6 0-11-5-11-11V29Z" fill="#60a5fa" />
      </svg>
      <span className="lira-mark-glow" />
      <span className="lira-mark-ring" />
    </div>
  );
}

export default function App() {
  return (
    <div className="app-bg relative min-h-screen overflow-hidden text-white">
      <div className="bg-grid" />
      <div className="bg-orb bg-orb-left" />
      <div className="bg-orb bg-orb-right" />
      <div className="bg-orb bg-orb-bottom" />
      <div className="bg-orb bg-orb-top" />
      <div className="noise-layer" />

      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col px-4 pb-12 pt-5">
        <header className="glass-top flex items-center justify-between px-3 py-2.5">
          <div className="flex items-center gap-3">
            <LiraMark />
            <div className="leading-tight">
              <p className="text-[1.1rem] font-extrabold tracking-[0.2em] text-white">ЛИРА</p>
              <p className="text-[0.58rem] tracking-[0.25em] text-slate-300/80">УНИВЕРСАЛЬНЫЙ РЫНОК</p>
            </div>
          </div>
          <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-2 py-1 text-[10px] font-medium text-cyan-100">
            Пятигорск
          </span>
        </header>

        <main className="mt-14 flex-1">
          <h1 className="text-balance text-4xl font-black leading-[0.95] tracking-tight">
            Красивый фон и анимированный значок уже на месте
          </h1>
          <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-slate-300">
            Сделал фон живым и глубоким, а значок рядом с ЛИРА плавно двигается и светится. Теперь можно
            накатывать это на твой полный экран с рядами и секциями.
          </p>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-100/80">Что добавлено</p>
            <p className="mt-2 text-sm text-slate-200">1. Многослойный анимированный задний фон</p>
            <p className="mt-1 text-sm text-slate-200">2. Значок Лира рядом с брендом в шапке</p>
            <p className="mt-1 text-sm text-slate-200">3. Плавная анимация парения и мягкого свечения значка</p>
          </div>
        </main>
      </div>
    </div>
  );
}
