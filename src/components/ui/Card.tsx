import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outlined";
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    const variants = {
      default: "bg-concrete-900 border border-concrete-800",
      elevated: "bg-concrete-900 shadow-2xl border border-concrete-800",
      outlined: "bg-transparent border-2 border-street-white",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "transition-all duration-300",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;
