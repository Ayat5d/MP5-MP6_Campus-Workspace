import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { ArrowLeft, BookOpen } from "lucide-react";
import { auth, firebaseReady } from "../lib/firebase";
import { isInstitutionalEmail } from "../lib/utils";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Alert } from "../components/ui/alert";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault(); setError(""); setSuccess("");
    if (!isInstitutionalEmail(email)) return setError("Only institutional emails ending in @ac.bd or a subdomain such as @iiuc.ac.bd are accepted.");
    if (password.length < 6) return setError("Password must contain at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    if (!firebaseReady) return setError("Firebase is not configured yet. Follow the setup guide and add your .env values.");
    setBusy(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await sendEmailVerification(credential.user);
      await signOut(auth);
      setSuccess("Account created! Check your inbox and click the verification link. After verifying, sign in.");
      setTimeout(() => navigate("/login"), 1800);
    } catch (err) {
      const messages = {
        "auth/email-already-in-use": "This email already has an account. Try signing in.",
        "auth/weak-password": "Choose a stronger password with at least 6 characters.",
        "auth/invalid-email": "Please enter a valid email address.",
      };
      setError(messages[err.code] || err.message || "Registration failed.");
    } finally { setBusy(false); }
  }

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-slate-900 p-12 text-white lg:flex"><Link to="/" className="flex items-center gap-2 font-bold"><BookOpen /> Campus Workspace</Link><div><p className="text-sm font-semibold text-blue-300">GET STARTED</p><h1 className="mt-4 max-w-md text-5xl font-bold leading-tight">A personal space for your university journey.</h1><p className="mt-5 max-w-md leading-7 text-slate-300">Create your account and keep your study notes organized in one private workspace.</p></div><p className="text-xs text-slate-400">Institutional email verification required.</p></div>
      <div className="flex items-center justify-center px-5 py-12"><div className="w-full max-w-md"><Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"><ArrowLeft size={16} /> Back to home</Link><div className="mb-8 lg:hidden"><div className="flex items-center gap-2 font-bold text-slate-900"><BookOpen className="text-blue-600" /> Campus Workspace</div></div>
        <h2 className="text-3xl font-bold text-slate-900">Create your account</h2><p className="mt-2 text-sm text-slate-500">Use your university email address to register.</p>
        {error && <Alert variant="error" className="mt-5">{error}</Alert>}{success && <Alert variant="success" className="mt-5">{success}</Alert>}
        <form onSubmit={handleSubmit} className="mt-7 space-y-4"><div><label className="mb-1.5 block text-sm font-medium text-slate-700">Institutional email</label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@iiuc.ac.bd" autoComplete="email" required /></div><div><label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" autoComplete="new-password" required /></div><div><label className="mb-1.5 block text-sm font-medium text-slate-700">Confirm password</label><Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Enter password again" autoComplete="new-password" required /></div><Button className="w-full" type="submit" disabled={busy}>{busy ? "Creating account..." : "Create account"}</Button></form>
        <p className="mt-7 text-center text-sm text-slate-500">Already registered? <Link to="/login" className="font-semibold text-blue-600 hover:underline">Sign in</Link></p>
      </div></div>
    </div>
  );
}
