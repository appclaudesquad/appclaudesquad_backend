import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  glow?: "cyan" | "magenta" | "none";
  hover?: boolean;
}

export const GlassCard = ({
  children,
  className,
  glow = "none",
  hover = false,
  ...props
}: GlassCardProps) => {
  return (
    <div
      {...props}
      className={cn(
        "glass rounded-xl p-6 transition-all duration-300",
        glow === "cyan" && "glow-cyan",
        glow === "magenta" && "glow-magenta",
        hover && "hover:bg-card/50 hover:border-white/20 hover:scale-[1.02]",
        className
      )}
    >
      {children}
    </div>
  );
};
