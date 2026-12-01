import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "indigo" | "amber" | "cobalt";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variantStyles = {
    default: "border-transparent bg-paddy text-white",
    secondary: "border-transparent bg-field text-ink-soft",
    destructive: "border-transparent bg-shapla-wash text-shapla",
    outline: "border-ink/10 bg-white text-ink",
    success: "border-transparent bg-paddy-wash text-paddy-deep",
    indigo: "border-transparent bg-field text-ink",
    amber: "border-transparent bg-[#fbecc4] text-[#8a6410]",
    cobalt: "border-ink/10 bg-white text-ink-soft",
  }[variant];

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[12.5px] font-medium",
        variantStyles,
        className
      )}
      {...props}
    />
  );
}
