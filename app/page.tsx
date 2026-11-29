import Link from "next/link";
import { ArrowRight, BarChart3, BookOpenCheck, CheckCircle2, ChevronRight, Layers, NotebookPen, Sparkles, Flame, Plus } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

const tools = ["Apache Spark", "Python", "SQL", "Databricks", "Kafka", "Airflow"];

const features = [
  { icon: Layers, title: "Roadmaps that make sense", text: "Day-by-day plans split into modules and topics. Always know what is next." },
  { icon: NotebookPen, title: "Notes and sources", text: "Save the link you studied from and your own takeaways, searchable later." },
  { icon: BarChart3, title: "Progress you can see", text: "Mark topics as studying or done and watch your streak and charts grow." },
];

const faqs = [
  ["Is StudyDesk free?", "Yes. Create an account and start tracking your roadmaps at no cost."],
  ["Can I use it on my phone?", "It is built mobile-first, with a bottom navigation bar and cards that fit small screens."],
  ["What roadmaps are included?", "A 15-day Apache Spark plan and an AI Engineer plan are ready when you sign up."],
  ["Is my data private?", "Your progress and notes are tied to your account and only visible to you."],
];

function PhoneMock() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[290px] lg:w-[330px]">
      <div className="rounded-[2.6rem] border-[7px] border-neutral-900 bg-white p-4 shadow-2xl shadow-emerald-900/20 dark:border-neutral-700 dark:bg-[#0e1c18]">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-neutral-900/80 dark:bg-neutral-600" />
        <p className="text-[11px] text-muted">Spark Mastery progress</p>
        <div className="flex items-end justify-between">
          <p className="text-3xl font-semibold tracking-tight">64%</p>
          <span className="mb-1 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">+12% this week</span>
        </div>
        <svg viewBox="0 0 200 70" className="mt-2 h-16 w-full">
          <defs>
            <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#10a37f" stopOpacity="0.35" />
              <stop offset="1" stopColor="#10a37f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 55 C25 50 35 30 60 36 S100 55 125 28 S170 18 200 8 L200 70 L0 70Z" fill="url(#g)" />
          <path d="M0 55 C25 50 35 30 60 36 S100 55 125 28 S170 18 200 8" fill="none" stroke="#10a37f" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <p className="mb-2 mt-3 text-xs font-medium">Today</p>
        {[
          ["Spark architecture", "done"],
          ["RDDs vs DataFrames", "studying"],
          ["Partitioning and shuffles", "todo"],
          ["Joins and broadcast hints", "todo"],
          ["Caching and persistence", "todo"],
        ].map(([t, s]) => (
          <div key={t} className="mb-2 flex items-center gap-2.5 rounded-xl bg-background px-3 py-2.5 text-xs">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full ${s === "done" ? "bg-emerald-500 text-white" : s === "studying" ? "bg-amber-400 text-white" : "bg-card-border text-muted"}`}>
              <CheckCircle2 size={13} />
            </span>
            <span className="flex-1">{t}</span>
            <span className={`text-[10px] ${s === "done" ? "text-done" : s === "studying" ? "text-studying" : "text-muted"}`}>
              {s === "done" ? "Done" : s === "studying" ? "Studying" : "Next"}
            </span>
          </div>
        ))}
      </div>
      <div className="card absolute -left-10 bottom-16 hidden w-44 p-3 text-xs sm:block">
        <div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-500"><Flame size={14} /></span><span className="font-medium">7 day streak</span></div>
        <div className="mt-2 h-1.5 rounded-full bg-accent-soft"><div className="gradient-bar h-full w-3/4 rounded-full" /></div>
      </div>
      <div className="card absolute -right-8 top-24 hidden w-40 p-3 text-xs sm:block">
        <p className="text-muted">Topics done</p>
        <p className="text-xl font-semibold">42 / 66</p>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen">
      <section className="px-3 pt-3 sm:px-5 sm:pt-5">
        <div className="relative mx-auto max-w-7xl">
          <div className="hero-mint absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem]" />
          <header className="relative flex items-center justify-between px-5 py-5 sm:px-10">
            <Logo />
            <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
              <a href="#features" className="hover:text-foreground">Features</a>
              <a href="#progress" className="hover:text-foreground">Progress</a>
              <a href="#faq" className="hover:text-foreground">FAQ</a>
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/login" className="hidden rounded-full border border-card-border bg-card px-5 py-2.5 text-sm font-medium sm:block">Login</Link>
              <Link href="/login" className="btn-dark rounded-full px-5 py-2.5 text-sm font-medium">Get started</Link>
            </div>
          </header>

          <div className="relative grid items-start gap-10 px-5 pb-0 pt-8 sm:px-10 lg:grid-cols-2 lg:pt-14">
            <div className="pb-6 lg:pb-12">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-medium text-emerald-800 backdrop-blur dark:bg-white/10 dark:text-emerald-200">
                <Sparkles size={13} /> Your private learning dashboard
              </span>
              <h1 className="text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
                Reimagine learning,<br />simple roadmaps.
              </h1>
              <p className="mt-5 max-w-md text-base text-muted">
                Track topics, sources and notes across your study plans. Build a streak, see real progress and finish what you start.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/login" className="btn-dark inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium">Create account <ArrowRight size={16} /></Link>
                <Link href="/login" className="inline-flex items-center gap-2 rounded-full border border-card-border bg-card px-6 py-3.5 text-sm font-medium">Sign in</Link>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["from-emerald-400 to-teal-500", "from-sky-400 to-blue-500", "from-amber-400 to-orange-500"].map((g) => (
                    <span key={g} className={`h-9 w-9 rounded-full border-2 border-white bg-gradient-to-br ${g}`} />
                  ))}
                </div>
                <div>
                  <p className="text-2xl font-semibold leading-none">92 topics</p>
                  <p className="text-xs text-muted">across 2 ready-made roadmaps</p>
                </div>
              </div>
            </div>
            <div className="relative -mb-28 lg:-mb-36">
              <PhoneMock />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-44 max-w-5xl px-5 sm:mt-48">
        <p className="mb-6 text-center text-xs uppercase tracking-widest text-muted">Roadmaps for the skills you are building</p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-lg font-semibold text-muted/80">
          {tools.map((t) => <span key={t}>{t}</span>)}
        </div>
      </section>

      <section id="features" className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="mx-auto max-w-xl text-center text-3xl font-medium tracking-tight sm:text-4xl">
          Everything you need to control your studying
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card card-hover p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent"><Icon size={22} /></span>
              <h3 className="mt-16 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="progress" className="mx-auto mt-24 max-w-6xl px-5">
        <div className="card grid items-center gap-8 overflow-hidden p-6 sm:p-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Check your progress, build your streak</h2>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[["66", "Spark topics"], ["26", "AI Engineer topics"], ["15", "day plan"]].map(([n, l]) => (
                <div key={l}>
                  <p className="text-4xl font-medium tracking-tight">{n}</p>
                  <p className="mt-1 text-xs text-muted">{l}</p>
                </div>
              ))}
            </div>
            <Link href="/login" className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent">Start your roadmap <ChevronRight size={16} /></Link>
          </div>
          <div className="rounded-3xl bg-accent-soft p-6">
            <div className="flex items-center gap-6">
              <svg viewBox="0 0 36 36" className="h-28 w-28 -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="4" className="stroke-white/80 dark:stroke-white/10" />
                <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="4" strokeLinecap="round" stroke="#10a37f" strokeDasharray="64 100" />
              </svg>
              <div>
                <p className="text-3xl font-semibold">64%</p>
                <p className="text-sm text-muted">of Spark Mastery complete</p>
              </div>
            </div>
            <div className="mt-6 space-y-2.5">
              {[["Fundamentals", 100], ["Internals", 70], ["Optimization", 35]].map(([l, v]) => (
                <div key={l as string}>
                  <div className="mb-1 flex justify-between text-xs"><span>{l}</span><span className="text-muted">{v}%</span></div>
                  <div className="h-2 rounded-full bg-white/80 dark:bg-white/10"><div className="gradient-bar h-full rounded-full" style={{ width: `${v}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto mt-24 max-w-3xl px-5">
        <h2 className="text-center text-3xl font-medium tracking-tight sm:text-4xl">Questions, answered</h2>
        <div className="mt-10 divide-y divide-card-border border-y border-card-border">
          {faqs.map(([q, a], i) => (
            <div key={q} className="py-5">
              <div className="flex items-center justify-between gap-4">
                <p className="font-medium"><span className="mr-3 text-xs text-muted">0{i + 1}.</span>{q}</p>
                <Plus size={16} className="shrink-0 text-muted" />
              </div>
              <p className="mt-2 pl-8 text-sm text-muted">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-10 mt-24 max-w-6xl px-3 sm:px-5">
        <div className="hero-mint rounded-[2rem] px-6 py-16 text-center">
          <BookOpenCheck className="mx-auto text-accent" size={30} />
          <h2 className="mx-auto mt-4 max-w-lg text-3xl font-medium tracking-tight sm:text-4xl">Ready to finish what you start?</h2>
          <Link href="/login" className="btn-dark mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium">Get started free <ArrowRight size={16} /></Link>
        </div>
        <p className="mt-8 text-center text-xs text-muted">StudyDesk. Learn, track, master.</p>
      </section>
    </div>
  );
}
