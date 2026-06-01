import { Sun, Moon } from "lucide-react";

interface ThemeSwitchProps {
  isDark: boolean;
  onToggle: () => void;
}

/**
 * Component nút chuyển đổi giao diện Sáng/Tối.
 * Hiển thị icon mặt trời khi ở chế độ tối và mặt trăng khi ở chế độ sáng.
 */
export default function ThemeSwitch({ isDark, onToggle }: ThemeSwitchProps) {
  return (
    <button
      onClick={onToggle}
      className="relative w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center justify-center transition-all duration-200 border border-gray-200 dark:border-gray-700"
      aria-label={isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-500" />
      ) : (
        <Moon className="w-5 h-5 text-gray-600" />
      )}
    </button>
  );
}
