import { cn } from "@/lib/utils";
import React from "react";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("w-6 h-6 text-primary", className)}
    >
      <path d="M11 20A7 7 0 0 1 4 13a7 7 0 0 1 7-7h1" />
      <path d="M15 8a4 4 0 1 1-8 0" />
      <path d="M12 21a7 7 0 0 0 7-7" />
      <path d="M12 21a7 7 0 0 1 7-7" />
    </svg>
  );
}
