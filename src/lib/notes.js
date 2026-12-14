import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

function notesCollection() {
  if (!db) throw new Error("Firebase is not configured. Complete your .env setup first.");
  return collection(db, "notes");
}

export async function getUserNotes(uid) {
  const notesQuery = query(
    notesCollection(),
    where("userId", "==", uid),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(notesQuery);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function createNote(uid, title, content) {
  return addDoc(notesCollection(), {
    title: title.trim(),
    content: content.trim(),
    userId: uid,
    createdAt: serverTimestamp(),
  });
}

export async function updateNote(noteId, title, content) {
  return updateDoc(doc(db, "notes", noteId), {
    title: title.trim(),
    content: content.trim(),
  });
}

export async function deleteNote(noteId) {
  return deleteDoc(doc(db, "notes", noteId));
}
