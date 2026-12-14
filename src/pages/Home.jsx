import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Cloud, LockKeyhole, NotebookPen } from "lucide-react";
import { Button } from "../components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <header className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold text-slate-900"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white"><BookOpen /></span>Campus <span className="-ml-2 text-blue-600">Workspace</span></Link>
        <nav className="flex items-center gap-2"><Link to="/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">Sign in</Link><Link to="/register"><Button size="sm">Get started</Button></Link></nav>
      </header>
      <main>
        <section className="bg-gradient-to-br from-blue-50 via-white to-sky-50">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
            <div><span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Your personal student workspace</span>
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">Your learning, <span className="text-blue-600">all in one place.</span></h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">A simple, private space for university students to organize class notes, keep ideas and stay focused on learning.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Link to="/register"><Button>Start your workspace <ArrowRight size={17} /></Button></Link><Link to="/login"><Button variant="outline">I already have an account</Button></Link></div>
              <p className="mt-5 text-xs text-slate-400">For verified institutional email accounts ending in ac.bd.</p>
            </div>
            <div className="relative"><div className="absolute -inset-5 rounded-[2rem] bg-blue-100/60 blur-2xl" /><div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-blue-900/10 sm:p-7">
              <div className="flex items-center justify-between"><div><p className="text-xs font-medium text-slate-400">STUDENT WORKSPACE</p><h2 className="mt-1 text-xl font-bold text-slate-900">Good afternoon!</h2></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-blue-600"><NotebookPen /></div></div>
              <div className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-blue-50 p-4"><p className="text-xs text-blue-700">My notes</p><p className="mt-2 text-3xl font-bold text-blue-900">Organized</p></div><div className="rounded-2xl bg-emerald-50 p-4"><p className="text-xs text-emerald-700">Your space</p><p className="mt-2 text-3xl font-bold text-emerald-900">Private</p></div></div>
              <div className="mt-5 space-y-3"><div className="rounded-xl border border-slate-100 p-4"><p className="text-sm font-semibold text-slate-800">Data Structures</p><p className="mt-1 text-xs text-slate-400">Revision notes and key concepts</p></div><div className="rounded-xl border border-slate-100 p-4"><p className="text-sm font-semibold text-slate-800">Programming Practice</p><p className="mt-1 text-xs text-slate-400">Ideas, examples and reminders</p></div></div>
            </div></div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8"><div className="mx-auto max-w-2xl text-center"><p className="text-sm font-semibold text-blue-600">MADE FOR STUDENTS</p><h2 className="mt-3 text-3xl font-bold text-slate-900">A calmer way to manage your notes</h2><p className="mt-3 text-slate-500">Everything you need for a simple personal study workspace.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">{[{icon:NotebookPen,title:"Simple notes",desc:"Create, update and remove your personal study notes."},{icon:LockKeyhole,title:"Private by design",desc:"Your account and notes are protected by authentication and ownership rules."},{icon:Cloud,title:"Available online",desc:"Your notes are saved in the cloud and available when you sign in."}].map((item) => <div key={item.title} className="rounded-2xl border border-slate-200 p-6"><div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600"><item.icon /></div><h3 className="mt-5 font-bold text-slate-900">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{item.desc}</p></div>)}</div>
        </section>
      </main>
      <footer className="border-t border-slate-100 py-7 text-center text-xs text-slate-400">© {new Date().getFullYear()} Campus Workspace · Built for student learning</footer>
    </div>
  );
}
