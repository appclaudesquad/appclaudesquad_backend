import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface NeonInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const NeonInput = forwardRef<HTMLInputElement, NeonInputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="text-sm text-muted-foreground font-medium">
            {label}
          </label>
        )}
        <div className="relative group">
          <input
            ref={ref}
            className={cn(
              "w-full px-4 py-3 bg-input/50 border border-border rounded-lg",
              "text-foreground placeholder:text-muted-foreground/50",
              "focus:outline-none focus:border-primary/50",
              "transition-all duration-300",
              "focus:shadow-[0_0_20px_hsl(180_100%_50%/0.2)]",
              error && "border-destructive",
              className
            )}
            {...props}
          />
          <div
            className={cn(
              "absolute inset-0 rounded-lg opacity-0 pointer-events-none",
              "bg-gradient-to-r from-primary/20 to-accent/20",
              "group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"
            )}
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    );
  }
);

NeonInput.displayName = "NeonInput";
