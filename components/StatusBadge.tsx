import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  label: string;
  variant: "success" | "warning" | "info" | "default";
  className?: string;
}

const variants = {
  success: "bg-green-500/15 text-green-400 border-green-500/25",
  warning: "bg-yellow-500/15 text-yellow-400 border-yellow-500/25",
  info: "bg-blue-500/15 text-blue-400 border-blue-500/25",
  default: "bg-white/[0.05] text-gray-400 border-white/10",
};

export default function StatusBadge({ label, variant, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border",
        variants[variant],
        className
      )}
    >
      <span className={cn(
        "w-1.5 h-1.5 rounded-full",
        variant === "success" && "bg-green-400",
        variant === "warning" && "bg-yellow-400",
        variant === "info" && "bg-blue-400",
        variant === "default" && "bg-gray-500"
      )} />
      {label}
    </span>
  );
}
