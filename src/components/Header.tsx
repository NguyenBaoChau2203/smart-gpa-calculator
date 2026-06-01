import { BarChart3 } from "lucide-react";
import { ThemeSwitch } from "@/components/ui";

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Component Header hiển thị thanh điều hướng ở đầu trang.
 * Bao gồm logo, tên ứng dụng và nút chuyển đổi giao diện.
 */
export default function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Tên ứng dụng */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 dark:text-gray-100 leading-tight">
                GPA Calculator
              </h1>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                Hệ 10 &middot; Đại học
              </p>
            </div>
          </div>

          {/* Nút chuyển đổi giao diện */}
          <ThemeSwitch isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
