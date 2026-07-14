import { ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo-600 text-white hover:bg-indigo-500 disabled:hover:bg-indigo-600 focus-visible:outline-indigo-600",
  secondary:
    "bg-zinc-200 text-zinc-900 hover:bg-zinc-300 disabled:hover:bg-zinc-200 dark:bg-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-600 dark:disabled:hover:bg-zinc-700 focus-visible:outline-zinc-500",
  success:
    "bg-emerald-600 text-white hover:bg-emerald-500 disabled:hover:bg-emerald-600 focus-visible:outline-emerald-600",
  warning:
    "bg-amber-500 text-black hover:bg-amber-400 disabled:hover:bg-amber-500 focus-visible:outline-amber-500",
  danger:
    "bg-red-600 text-white hover:bg-red-500 disabled:hover:bg-red-600 focus-visible:outline-red-600",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export default function Button({
  variant = "primary",
  className = "",
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
