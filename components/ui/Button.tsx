import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
      md: "h-9 px-4 text-xs font-medium rounded-lg gap-2",
      lg: "h-11 px-5 text-sm font-medium rounded-xl gap-2",
      icon: "h-9 w-9 rounded-lg flex items-center justify-center p-0",
    };

    const variantClasses = {
      primary:
        "bg-sky-500 hover:bg-sky-400 text-white shadow-sm hover:shadow-[0_0_15px_rgba(56,189,248,0.25)] transition-all font-medium border border-sky-400/30",
      secondary:
        "bg-slate-800 hover:bg-slate-700/80 text-slate-200 border border-slate-700",
      outline:
        "border border-slate-700 hover:border-slate-600 bg-transparent text-slate-300 hover:bg-slate-800/60",
      ghost:
        "bg-transparent text-slate-300 hover:bg-slate-800/80 hover:text-white",
      danger:
        "bg-rose-600 hover:bg-rose-500 text-white border border-rose-500/30",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors select-none focus:outline-none focus:ring-2 focus:ring-sky-500/40 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
