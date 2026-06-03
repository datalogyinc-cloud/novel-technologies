import Link from "next/link";
import { type ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "white";
  className?: string;
};

const variants = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  secondary: "bg-white text-primary border border-primary hover:bg-primary-light",
  outline: "border border-border bg-white text-foreground hover:border-primary hover:text-primary",
  white: "bg-white text-primary hover:bg-white/90",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
