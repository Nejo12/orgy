import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="text-concrete-300 mb-2 block text-sm font-semibold tracking-wide uppercase">
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(
            "bg-concrete-900 border-concrete-700 text-street-white w-full border-2 px-4 py-3",
            "focus:border-street-red transition-colors duration-200 focus:outline-none",
            "placeholder:text-concrete-500",
            error && "border-red-500 focus:border-red-500",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
