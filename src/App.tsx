import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import GPATable from "@/components/GPATable";
import AnalyticsSidebar from "@/components/AnalyticsSidebar";
import { useGPACalculator } from "@/hooks/useGPACalculator";
import { useLocalStorage } from "@/hooks/useLocalStorage";

const THEME_KEY = "smart-gpa-calculator-theme";

/**
 * Component App là thành phần gốc của ứng dụng.
 * Quản lý layout tổng thể, chế độ giao diện (sáng/tối),
 * và điều phối dữ liệu giữa các component con.
 */
export default function App() {
  // Quản lý chế độ giao diện
  const [isDark, setIsDark] = useLocalStorage<boolean>(THEME_KEY, false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  // Lấy logic tính toán GPA từ custom hook
  const {
    subjects,
    result,
    updateSubject,
    addSubject,
    removeSubject,
    resetAll,
  } = useGPACalculator();

  // Áp dụng class 'dark' vào thẻ <html> mỗi khi isDark thay đổi
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  // Khởi tạo theme theo hệ điều hành khi chưa có dữ liệu trong localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === null) {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setIsDark(prefersDark);
    }
  }, [setIsDark]);

  // Chuyển đổi giao diện sáng/tối
  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, [setIsDark]);

  // Hiển thị dialog xác nhận trước khi xóa tất cả
  const handleResetAll = useCallback(() => {
    setShowConfirmDialog(true);
  }, []);

  // Xác nhận xóa tất cả dữ liệu
  const confirmResetAll = useCallback(() => {
    resetAll();
    setShowConfirmDialog(false);
  }, [resetAll]);

  // Đóng dialog xác nhận
  const closeDialog = useCallback(() => {
    setShowConfirmDialog(false);
  }, []);

  // Đóng dialog khi nhấn phím Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeDialog]);

  return (
    <>
      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Cột trái: Bảng nhập liệu môn học (chiếm 2/3 trên desktop) */}
          <div className="flex-1 min-w-0 order-2 lg:order-1">
            <GPATable
              subjects={subjects}
              onUpdate={updateSubject}
              onAdd={addSubject}
              onRemove={removeSubject}
              onResetAll={handleResetAll}
            />
          </div>

          {/* Cột phải: Thẻ kết quả phân tích (chiếm 1/3, sticky trên desktop) */}
          <div className="w-full lg:w-[340px] xl:w-[380px] flex-shrink-0 order-1 lg:order-2">
            <AnalyticsSidebar result={result} />
          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-gray-400 dark:text-gray-600">
          GPA Calculator &middot; Dữ liệu được lưu tự động trên trình duyệt
        </div>
      </footer>

      {/* Dialog xác nhận xóa tất cả */}
      {showConfirmDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={closeDialog}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 max-w-sm w-[90%] mx-4 border border-gray-200 dark:border-gray-800 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-red-600 dark:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Xác nhận xóa
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed">
              Toàn bộ dữ liệu môn học sẽ bị xóa và đưa về trạng thái ban đầu.
              Bạn có chắc chắn muốn tiếp tục?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={closeDialog}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={confirmResetAll}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
              >
                Xóa tất cả
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
