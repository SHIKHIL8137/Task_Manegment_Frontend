import React from "react";
import type { InputProps } from "../interfaces/data.interfaces";
import { Eye, EyeOff } from "lucide-react";

const Input = React.forwardRef<
  HTMLInputElement,
  InputProps & React.InputHTMLAttributes<HTMLInputElement>
>(({ label, error, success, className = "", type, ...props }, ref) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === "password";

  const togglePassword = () => setShowPassword((prev) => !prev);
  return (
    <div className={`relative ${label === "url" ? "" : "mb-4"}`}>
      {label !== "url" && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label === "url" ? "" : label}
        </label>
      )}

      <div className="relative">
        <input
          ref={ref}
          type={isPassword && showPassword ? "text" : type}
          className={`w-full px-4 py-2 border text-black rounded-lg focus:ring-2 outline-none transition-colors  ${
            error
              ? "border-red-500 focus:ring-red-100 focus:border-red-200"
              : success
              ? "border-green-500 focus:ring-green-100 focus:border-green-200"
              : "border-gray-300 focus:ring-sky-100 focus:border-sky-200"
          } ${isPassword ? "pr-10" : ""} ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={togglePassword}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 focus:outline-none"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      <p
        className={`mt-1 text-sm text-red-600 transition-all duration-300 ease-in-out ${
          error ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
        }`}
      >
        {error || ""}
      </p>

      <p
        className={`mt-1 text-sm text-green-600 transition-all duration-300 ease-in-out ${
          success ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
        }`}
      >
        {success || ""}
      </p>
    </div>
  );
});

export default Input;
