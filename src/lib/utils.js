import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function isInstitutionalEmail(email = "") {
  const domain = email.trim().toLowerCase().split("@")[1] || "";
  return domain === "ac.bd" || domain.endsWith(".ac.bd");
}
