import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
}

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      glow = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative font-medium rounded-lg transition-all duration-300 overflow-hidden",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          // Size variants
          size === "sm" && "px-4 py-2 text-sm",
          size === "md" && "px-6 py-3 text-base",
          size === "lg" && "px-8 py-4 text-lg",
          // Primary variant - neon gradient
          variant === "primary" && [
            "bg-gradient-to-r from-primary to-accent text-primary-foreground",
            "hover:shadow-[0_0_30px_hsl(180_100%_50%/0.4)]",
            glow && "shadow-[0_0_20px_hsl(180_100%_50%/0.3)]",
          ],
          // Secondary variant - glass
          variant === "secondary" && [
            "glass border-primary/30 text-foreground",
            "hover:border-primary/60 hover:bg-card/60",
          ],
          // Ghost variant
          variant === "ghost" && [
            "bg-transparent text-foreground hover:bg-card/40",
          ],
          className
        )}
        {...props}
      >
        {/* Animated gradient overlay for primary */}
        {variant === "primary" && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
        )}
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);

NeonButton.displayName = "NeonButton";
