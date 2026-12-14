import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

export default function NotFound() {
  return <div className="grid min-h-screen place-items-center bg-slate-50 px-5 text-center"><div><p className="text-sm font-bold tracking-widest text-blue-600">404 ERROR</p><h1 className="mt-3 text-5xl font-bold text-slate-900">Page not found</h1><p className="mt-3 text-slate-500">The page you're looking for doesn't exist.</p><Link to="/"><Button className="mt-7">Back to home</Button></Link></div></div>;
}
