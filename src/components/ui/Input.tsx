import { type InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  align?: "left" | "center" | "right";
}

const alignStyles: Record<string, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/**
 * Component Input tái sử dụng với hỗ trợ validation error và căn chỉnh văn bản.
 * Tự động hiển thị thông báo lỗi bên dưới khi có lỗi validation.
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, align = "left", className = "", ...props }, ref) => {
    const hasError = error !== undefined && error !== "";

    const baseClasses =
      "w-full bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 outline-none rounded-lg px-3 py-2 transition-colors duration-150";

    const borderClasses = hasError
      ? "border border-red-500 dark:border-red-500 focus:border-red-600 dark:focus:border-red-400"
      : "border border-transparent focus:border-blue-400 dark:focus:border-blue-500";

    return (
      <div className="relative">
        <input
          ref={ref}
          className={`${baseClasses} ${borderClasses} ${alignStyles[align]} ${className}`}
          {...props}
        />
        {hasError && (
          <p className="text-[10px] text-red-500 mt-1 text-center animate-fade-in">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
