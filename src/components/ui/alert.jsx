import { cn } from "../../lib/utils";

export function Alert({ variant = "info", className, ...props }) {
  const styles = {
    info: "border-blue-200 bg-blue-50 text-blue-800",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-red-200 bg-red-50 text-red-800",
  };
  return <div role="status" className={cn("rounded-xl border px-4 py-3 text-sm", styles[variant], className)} {...props} />;
}
