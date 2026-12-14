import { cn } from "../../lib/utils";

export const Input = ({ className, ...props }) => (
  <input
    className={cn(
      "flex h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-50",
      className
    )}
    {...props}
  />
);
