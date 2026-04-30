import { cn } from "@/lib/utils";

interface Props {
  variant?: "gold" | "red" | "default";
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ variant = "default", children, className }: Props) {
  const variants = {
    gold: "bg-gold text-charcoal",
    red: "bg-red-600 text-white",
    default: "border border-white/20 text-off-white/70",
  };

  return (
    <span
      className={cn(
        "inline-block px-3 py-1 text-[10px] tracking-[0.15em] uppercase font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
