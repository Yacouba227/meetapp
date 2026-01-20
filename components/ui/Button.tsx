"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { Loader2 } from "lucide-react"; // Optionnel : pour l'état de chargement
import { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  children: ReactNode;
  disabled?: boolean;
  href?: string; // Si présent, on utilise Link
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  href,
  ...props
}: ButtonProps) {
  
  // Base des styles (Focus ring plus doux, transition fluide)
  const baseStyles = "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ring-offset-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

  const variants = {
    primary: "bg-blue-600 text-white shadow-[0_1px_20px_rgba(37,99,235,0.2)] hover:bg-blue-500 hover:shadow-[0_1px_25px_rgba(37,99,235,0.4)]",
    outline: "border border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:text-white hover:bg-zinc-800 hover:border-zinc-700",
    ghost: "text-zinc-400 hover:text-white hover:bg-white/5",
    danger: "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const content = (
    <>
      {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </>
  );

  const combinedClasses = cn(baseStyles, variants[variant], sizes[size], className);

  // Si href est présent, on rend un composant Link de Next.js
  if (href) {
    return (
      <Link href={href} className={combinedClasses} {...(props as any)}>
        {content}
      </Link>
    );
  }

  // Sinon, on rend un bouton classique
  return (
    <button className={combinedClasses} disabled={disabled || isLoading} {...(props as any)}>
      {content}
    </button>
  );
}