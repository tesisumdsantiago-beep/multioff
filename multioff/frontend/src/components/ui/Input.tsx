// frontend/src/components/ui/Input.tsx

import { forwardRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { FieldError } from "react-hook-form";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: FieldError;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", type = "text", ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";

    return (
      <div className="mb-4">
        {label && (
          <label
            className="block text-gray-300 mb-2 text-sm"
            htmlFor={props.id}
          >
            {label}
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            type={isPassword && showPassword ? "text" : type}
            className={`
              w-full p-3 rounded-lg
              bg-[#1A2033]
              border border-white/10
              text-white
              placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-[#5B6CFF]/60
              transition
              ${error ? "border-red-500/40" : ""}
              ${isPassword ? "pr-11" : ""}
              ${className}
            `}
            {...props}
          />

          {/* 👁️ Mostrar / ocultar contraseña */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-white"
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          )}
        </div>

        {error && (
          <p className="mt-1 text-sm text-red-400">
            {error.message}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
