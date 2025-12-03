import { ThemeToggle } from '../theme/ThemeToggle'

export function HeroSection() {
  return (
    <header className="flex flex-col gap-2 rounded-3xl border border-slate-200/70 bg-white/95 px-8 py-10 shadow-lg backdrop-blur-sm dark:border-slate-800/60 dark:bg-slate-900/75">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
            分词器(Tokenizer) 试验场
          </h1>
        </div>
      </div>
      <p className="text-lg text-slate-600 dark:text-slate-300">
        体验适用于所有JS环境的最快、最小、最低资源占用的GPT分词器演示。即时分词高亮显示，实时价格估算和具备对话感知的编码功能。
      </p>
    </header>
  )
}
