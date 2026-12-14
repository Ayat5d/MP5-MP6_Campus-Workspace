import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Plus, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getUserNotes } from "../lib/notes";
import { firebaseReady } from "../lib/firebase";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Alert } from "../components/ui/alert";

export default function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getUserNotes(user.uid).then((items) => { if (active) setNotes(items); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user.uid]);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-medium text-blue-600">YOUR WORKSPACE</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Welcome back!</h1><p className="mt-2 text-slate-500">Here's a quick overview of your personal study space.</p></div><Link to="/notes"><Button><Plus size={17} /> New note</Button></Link></div>
      {error && <Alert variant="error" className="mt-6">{error}</Alert>}
      {!firebaseReady && <Alert variant="info" className="mt-6">Connect Firebase to load your notes. Follow the README setup guide.</Alert>}
      <div className="mt-8 grid gap-4 sm:grid-cols-2"><Card><CardContent className="flex items-center gap-4 pt-5"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600"><FileText /></div><div><p className="text-sm text-slate-500">Your notes</p><p className="text-2xl font-bold text-slate-900">{loading ? "…" : notes.length}</p></div></CardContent></Card><Card><CardContent className="flex items-center gap-4 pt-5"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><ShieldCheck /></div><div><p className="text-sm text-slate-500">Account status</p><p className="text-base font-bold text-slate-900">Verified</p></div></CardContent></Card></div>
      <Card className="mt-8"><CardHeader className="flex flex-row items-center justify-between"><CardTitle>Recent notes</CardTitle><Link to="/notes" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline">View all <ArrowRight size={15} /></Link></CardHeader><CardContent>{loading ? <p className="py-6 text-sm text-slate-500">Loading notes...</p> : notes.length === 0 ? <div className="rounded-xl bg-slate-50 px-5 py-10 text-center"><FileText className="mx-auto text-slate-300" size={30} /><p className="mt-3 font-semibold text-slate-800">No notes yet</p><p className="mt-1 text-sm text-slate-500">Create your first note to get started.</p><Link to="/notes"><Button className="mt-4" size="sm">Create a note</Button></Link></div> : <div className="divide-y divide-slate-100">{notes.slice(0, 4).map((note) => <div key={note.id} className="py-4 first:pt-1 last:pb-0"><h3 className="font-semibold text-slate-800">{note.title}</h3><p className="mt-1 line-clamp-2 whitespace-pre-wrap text-sm text-slate-500">{note.content}</p></div>)}</div>}</CardContent></Card>
      <p className="mt-6 text-xs text-slate-400">Signed in as {user.email}</p>
    </div>
  );
}
