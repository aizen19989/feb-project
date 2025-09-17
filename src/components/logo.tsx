import { cn } from "@/lib/utils";
import { Leaf } from "lucide-react";
import React from "react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("bg-primary rounded-lg p-1.5", className)}>
      <Leaf className="w-full h-full text-primary-foreground" />
    </div>
  );
}
