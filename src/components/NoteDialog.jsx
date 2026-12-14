import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function NoteDialog({ open, onClose, onSave, note, saving }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
  }, [note, open]);

  if (!open) return null;

  async function submit(event) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;
    await onSave({ title, content });
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <div><h2 className="text-lg font-bold text-slate-900">{note ? "Edit note" : "Create a note"}</h2><p className="mt-1 text-sm text-slate-500">Keep your study ideas in one place.</p></div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="Close"><X size={19} /></button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Title</label><Input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder="e.g. Data Structures revision" required /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Content</label><textarea value={content} onChange={(e) => setContent(e.target.value)} maxLength={10000} rows={6} placeholder="Write your note..." required className="w-full resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></div>
          <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" disabled={saving}>{saving ? "Saving..." : note ? "Save changes" : "Add note"}</Button></div>
        </form>
      </div>
    </div>
  );
}
