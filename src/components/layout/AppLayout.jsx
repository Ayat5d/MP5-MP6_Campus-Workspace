import { NavLink, useNavigate } from "react-router-dom";
import { BookOpen, LayoutDashboard, LogOut, Menu, NotebookPen, X } from "lucide-react";
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../ui/button";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/notes", label: "My Notes", icon: NotebookPen },
];

export default function AppLayout({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleSignOut() {
    await signOut(auth);
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <NavLink to="/dashboard" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white"><BookOpen size={19} /></span>
            <span>Campus <span className="text-blue-600">Workspace</span></span>
          </NavLink>
          <div className="hidden items-center gap-4 md:flex">
            <span className="max-w-64 truncate text-sm text-slate-500">{user?.email}</span>
            <Button variant="outline" size="sm" onClick={handleSignOut}><LogOut size={15} /> Sign out</Button>
          </div>
          <button className="rounded-lg p-2 text-slate-600 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl md:grid-cols-[230px_1fr]">
        <aside className={`${menuOpen ? "block" : "hidden"} border-b border-slate-200 bg-white p-4 md:block md:min-h-[calc(100vh-4rem)] md:border-b-0 md:border-r`}>
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace</p>
          <nav className="space-y-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100"}`}>
                <Icon size={18} /> {label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl bg-blue-50 p-4">
            <p className="text-sm font-semibold text-blue-900">Your private space</p>
            <p className="mt-1 text-xs leading-5 text-blue-700">Your notes are stored securely and linked to your account.</p>
          </div>
          <div className="mt-5 border-t border-slate-100 pt-4 md:hidden">
            <p className="mb-3 break-all text-xs text-slate-500">{user?.email}</p>
            <Button variant="outline" size="sm" className="w-full" onClick={handleSignOut}><LogOut size={15} /> Sign out</Button>
          </div>
        </aside>
        <main className="min-w-0 p-4 sm:p-7 lg:p-9">{children}</main>
      </div>
    </div>
  );
}
