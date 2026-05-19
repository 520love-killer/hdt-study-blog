import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "primary" | "outline";
}

export default function Tag({ children, className, variant = "default" }: TagProps) {
  const variants = {
    default: "bg-white/10 text-gray-300 border-white/10",
    primary: "bg-primary-500/15 text-primary-300 border-primary-500/25",
    outline: "bg-transparent text-gray-400 border-gray-500/30",
  };

  return (
    <span
      className={cn(
        "inline-block px-3 py-1 text-xs font-medium rounded-full border transition-colors",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
