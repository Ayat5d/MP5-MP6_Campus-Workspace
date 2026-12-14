import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { sendEmailVerification, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { ArrowLeft, BookOpen } from "lucide-react";
import { auth, firebaseReady } from "../lib/firebase";
import { isInstitutionalEmail } from "../lib/utils";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Alert } from "../components/ui/alert";

function friendlyError(error) {
  const messages = {
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/user-not-found": "No account was found for this email.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/invalid-email": "Please enter a valid email address.",
  };
  return messages[error.code] || error.message || "Something went wrong.";
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const [params] = useSearchParams();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError(""); setSuccess("");
    if (!isInstitutionalEmail(email)) return setError("Use your institutional email address ending in @ac.bd or a subdomain such as @iiuc.ac.bd.");
    if (!firebaseReady) return setError("Firebase is not configured yet. Follow the setup guide and add your .env values.");
    setBusy(true);
    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      await credential.user.reload();
      if (!credential.user.emailVerified) {
        await sendEmailVerification(credential.user);
        await signOut(auth);
        setSuccess("Your email is not verified yet. We sent a new verification email. Open it, verify your account, then sign in again.");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-blue-700 p-12 text-white lg:flex"><Link to="/" className="flex items-center gap-2 font-bold"><BookOpen /> Campus Workspace</Link><div><p className="text-sm font-semibold text-blue-200">WELCOME BACK</p><h1 className="mt-4 max-w-md text-5xl font-bold leading-tight">Make space for what you're learning.</h1><p className="mt-5 max-w-md leading-7 text-blue-100">Sign in to continue organizing your personal university notes.</p></div><p className="text-xs text-blue-200">Campus Workspace · Student Notes Management</p></div>
      <div className="flex items-center justify-center px-5 py-12"><div className="w-full max-w-md"><Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"><ArrowLeft size={16} /> Back to home</Link><div className="mb-8 lg:hidden"><div className="flex items-center gap-2 font-bold text-slate-900"><BookOpen className="text-blue-600" /> Campus Workspace</div></div>
        <h2 className="text-3xl font-bold text-slate-900">Welcome back</h2><p className="mt-2 text-sm text-slate-500">Sign in with your verified institutional email.</p>
        {params.get("verify") === "required" && <Alert variant="info" className="mt-5">Please sign in with a verified institutional email to access your workspace.</Alert>}
        {error && <Alert variant="error" className="mt-5">{error}</Alert>}{success && <Alert variant="success" className="mt-5">{success}</Alert>}
        <form onSubmit={handleSubmit} className="mt-7 space-y-5"><div><label className="mb-1.5 block text-sm font-medium text-slate-700">Institutional email</label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@iiuc.ac.bd" autoComplete="email" required /></div><div><label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required /></div><Button className="w-full" type="submit" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</Button></form>
        <p className="mt-7 text-center text-sm text-slate-500">Don't have an account? <Link to="/register" className="font-semibold text-blue-600 hover:underline">Create account</Link></p>
      </div></div>
    </div>
  );
}
