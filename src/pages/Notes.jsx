import { useCallback, useEffect, useState } from "react";
import { FileText, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { createNote, deleteNote, getUserNotes, updateNote } from "../lib/notes";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Alert } from "../components/ui/alert";
import NoteDialog from "../components/NoteDialog";

export default function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadNotes = useCallback(async () => {
    setError("");
    try { setNotes(await getUserNotes(user.uid)); }
    catch (err) { setError(err.message || "Could not load notes."); }
    finally { setLoading(false); }
  }, [user.uid]);

  useEffect(() => { loadNotes(); }, [loadNotes]);

  async function handleSave(values) {
    setBusy(true); setError(""); setSuccess("");
    try {
      if (editing) {
        await updateNote(editing.id, values.title, values.content);
        setSuccess("Note updated successfully.");
      } else {
        await createNote(user.uid, values.title, values.content);
        setSuccess("Note created successfully.");
      }
      setDialogOpen(false); setEditing(null);
      await loadNotes();
    } catch (err) { setError(err.message || "Could not save this note."); }
    finally { setBusy(false); }
  }

  async function handleDelete(note) {
    if (!window.confirm(`Delete "${note.title}"? This cannot be undone.`)) return;
    setError(""); setSuccess("");
    try { await deleteNote(note.id); setSuccess("Note deleted."); await loadNotes(); }
    catch (err) { setError(err.message || "Could not delete this note."); }
  }

  function openCreate() { setEditing(null); setDialogOpen(true); }
  function openEdit(note) { setEditing(note); setDialogOpen(true); }

  const filtered = notes.filter((note) =>
    `${note.title} ${note.content}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-medium text-blue-600">YOUR PERSONAL LIBRARY</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">My Notes</h1><p className="mt-2 text-slate-500">Create and manage your study notes.</p></div><Button onClick={openCreate}><Plus size={17} /> Add note</Button></div>
      {error && <Alert variant="error" className="mt-6">{error}</Alert>}{success && <Alert variant="success" className="mt-6">{success}</Alert>}
      <div className="relative mt-7 max-w-md"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search your notes..." className="pl-10" /></div>
      {loading ? <p className="py-16 text-center text-sm text-slate-500">Loading your notes...</p> : filtered.length === 0 ? <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center"><FileText className="mx-auto text-slate-300" size={34} /><h2 className="mt-4 font-semibold text-slate-800">{search ? "No matching notes" : "Your notes will appear here"}</h2><p className="mt-2 text-sm text-slate-500">{search ? "Try another search term." : "Create your first note and keep your ideas organized."}</p>{!search && <Button className="mt-5" onClick={openCreate}><Plus size={16} /> Create your first note</Button>}</div> : <div className="mt-7 grid gap-4 md:grid-cols-2">{filtered.map((note) => <Card key={note.id} className="transition hover:-translate-y-0.5 hover:shadow-md"><CardContent className="p-5"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="mb-3 inline-flex rounded-lg bg-blue-50 p-2 text-blue-600"><FileText size={17} /></div><h2 className="break-words font-semibold text-slate-900">{note.title}</h2></div><div className="flex shrink-0 gap-1"><Button variant="ghost" size="icon" onClick={() => openEdit(note)} aria-label="Edit note"><Pencil size={16} /></Button><Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50 hover:text-red-600" onClick={() => handleDelete(note)} aria-label="Delete note"><Trash2 size={16} /></Button></div></div><p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">{note.content}</p></CardContent></Card>)}</div>}
      <p className="mt-6 text-xs text-slate-400">{notes.length} {notes.length === 1 ? "note" : "notes"} saved in your account</p>
      <NoteDialog open={dialogOpen} onClose={() => { setDialogOpen(false); setEditing(null); }} onSave={handleSave} note={editing} saving={busy} />
    </div>
  );
}
