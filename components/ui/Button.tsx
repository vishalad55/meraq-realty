"use client";

import { cn } from "@/lib/utils";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center tracking-[0.15em] uppercase font-medium transition-all duration-300";

  const variants = {
    primary: "bg-gold text-charcoal hover:bg-gold-light",
    outline: "border border-gold text-gold hover:bg-gold hover:text-charcoal",
    ghost: "text-off-white/60 hover:text-gold",
  };

  const sizes = {
    sm: "px-4 py-2 text-[10px]",
    md: "px-6 py-3 text-xs",
    lg: "px-8 py-4 text-xs",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      data-hover
      {...props}
    >
      {children}
    </button>
  );
}
