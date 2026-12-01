import * as React from "react";
import { cn } from "./badge";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "link" | "success" | "brand";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variantStyles = {
      default: "bg-paddy text-white hover:bg-paddy-deep",
      brand: "bg-paddy text-white hover:bg-paddy-deep",
      secondary: "bg-field text-ink hover:bg-field-deep",
      outline: "border border-ink/15 bg-white text-ink hover:border-ink/30 hover:bg-field",
      ghost: "text-ink-soft hover:bg-field hover:text-ink",
      link: "text-paddy underline-offset-4 hover:underline",
      success: "bg-paddy text-white hover:bg-paddy-deep",
    }[variant];

    const sizeStyles = {
      default: "h-10 px-4 text-[14px]",
      sm: "h-8 px-3 text-[13px]",
      lg: "h-11 px-5 text-[15px]",
      icon: "h-10 w-10",
    }[size];

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variantStyles,
          sizeStyles,
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
