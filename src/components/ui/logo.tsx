import React from "react";
import { Space_Grotesk } from "next/font/google";
import { cn } from "@/lib/utils";

const wordmarkFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

export interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kích thước của Logo (sm = sidebar/header, md = default, lg = auth pages, xl = banner) */
  size?: "sm" | "md" | "lg" | "xl";
  /** Chỉ hiển thị biểu tượng SVG không kèm chữ */
  iconOnly?: boolean;
  /** Tùy chỉnh class cho icon SVG */
  iconClassName?: string;
  /** Tùy chỉnh class cho chữ 'fintra' */
  textClassName?: string;
  /** Biến thể hiển thị trên nền tối hoặc nền sáng */
  theme?: "default" | "dark";
}

const sizeMap = {
  sm: {
    icon: "h-7 w-7",
    text: "text-[22px]",
    gap: "gap-2",
  },
  md: {
    icon: "h-8 w-8",
    text: "text-2xl",
    gap: "gap-2",
  },
  lg: {
    icon: "h-10 w-10",
    text: "text-3xl",
    gap: "gap-2.5",
  },
  xl: {
    icon: "h-14 w-14",
    text: "text-5xl",
    gap: "gap-3",
  },
};

/**
 * Biểu tượng Fintra, phương án "Sổ cái": chữ F ghép từ các thanh như dòng sổ cái.
 * Thanh xanh mint là giao dịch vừa được ghi nhận.
 */
export function LogoIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      className={cn("shrink-0 select-none", className)}
      aria-hidden="true"
      {...props}
    >
      <rect width="120" height="120" rx="28" fill="#5B3DF5" />
      <rect x="34" y="28" width="16" height="64" rx="4" fill="#FFFFFF" />
      <rect x="34" y="28" width="54" height="16" rx="4" fill="#FFFFFF" />
      <rect x="34" y="54" width="38" height="16" rx="4" fill="#12B886" />
    </svg>
  );
}

export function Logo({
  size = "md",
  iconOnly = false,
  className,
  iconClassName,
  textClassName,
  theme = "default",
  ...props
}: LogoProps) {
  const currentSize = sizeMap[size];

  return (
    <div
      className={cn("inline-flex items-center select-none", currentSize.gap, className)}
      {...props}
    >
      <LogoIcon className={cn(currentSize.icon, iconClassName)} />
      {!iconOnly && (
        <span
          className={cn(
            wordmarkFont.className,
            "font-bold leading-none tracking-[-0.04em] whitespace-nowrap",
            theme === "dark" ? "text-white" : "text-[#12123A]",
            currentSize.text,
            textClassName,
          )}
        >
          fintra
        </span>
      )}
    </div>
  );
}
