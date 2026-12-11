import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "secondary";
type Size = "md" | "lg";

const BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-blue-500 to-blue-600 text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.55)] hover:-translate-y-px hover:from-blue-600 hover:to-blue-700 hover:shadow-[0_10px_22px_-8px_rgba(37,99,235,0.6)]",
  outline: "border border-blue-600/80 bg-white text-blue-700 hover:border-blue-600 hover:bg-blue-50",
  secondary: "border border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50",
};

const SIZES: Record<Size, string> = {
  md: "h-10 px-5 text-[15px]",
  lg: "h-12 px-7 text-[15px]",
};

/** Class names for every link styled as a button, so all calls to action look alike. */
export function buttonClass(variant: Variant = "primary", size: Size = "lg", className?: string) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
