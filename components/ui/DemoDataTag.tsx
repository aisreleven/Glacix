import React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface DemoDataTagProps {
  className?: string;
  size?: "xs" | "sm";
  text?: string;
}

export function DemoDataTag({
  className,
  size = "xs",
  text = "DEMO DATA",
}: DemoDataTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-mono uppercase tracking-wider rounded border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 font-semibold select-none",
        size === "xs" ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-0.5",
        className
      )}
      title="This reading or metric is generated from local simulated telemetry"
    >
      <Sparkles className="w-2.5 h-2.5 text-cyan-400" />
      {text}
    </span>
  );
}
