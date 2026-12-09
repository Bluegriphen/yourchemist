import { cn } from "@/lib/cn";
import { ReactNode } from "react";

type BadgeVariant = "dark" | "danger" | "soft";

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const styles: Record<BadgeVariant, string> = {
  dark: "bg-secondary text-white",
  danger: "bg-danger text-white",
  soft: "bg-white/20 text-gray-800",
};
const Badge = ({ variant = "dark", children, className }: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-block rounded-[8px] px-[8px] py-[4px] text-[14px]  font-[400] tracking-wide",
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
