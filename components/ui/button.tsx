import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "neon" | "outline" | "ghost";
  size?: "default" | "sm";
  iconLeft?: React.ReactNode;
  children: React.ReactNode;
}

export function Button({
  className,
  variant = "default",
  size = "default",
  iconLeft,
  children,
  ...props
}: ButtonProps) {
  const base =
    "rounded-xl font-bold transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center gap-2 justify-center";
  const variants: Record<string, string> = {
    default:
      "bg-neonRed text-white shadow-[0_0_15px_rgba(255,0,85,0.5)] hover:bg-neonRed/90 hover:shadow-[0_0_25px_rgba(255,0,85,0.8)]",
    neon:
      "bg-transparent text-neonRed border border-neonRed hover:bg-neonRed hover:text-white shadow-[0_0_15px_rgba(255,0,85,0.3)]",
    outline:
      "border border-slate-700 bg-slate-900/50 text-slate-300 hover:border-neonPurple hover:text-neonPurple hover:bg-neonPurple/10",
    ghost: "text-slate-400 hover:text-white hover:bg-slate-800",
  };
  const sizes: Record<string, string> = {
    default: "px-6 py-3 text-base",
    sm: "px-3.5 py-2 text-sm",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      {children}
    </button>
  );
}
