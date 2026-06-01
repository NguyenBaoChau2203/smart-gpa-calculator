import { useState, useEffect, useCallback } from "react";

/**
 * Custom hook đồng bộ trạng thái React với localStorage.
 * Tự động đọc giá trị đã lưu khi mount và ghi lại mỗi khi state thay đổi.
 *
 * @param key - Khóa trong localStorage
 * @param initialValue - Giá trị mặc định nếu chưa có dữ liệu lưu trữ
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Đọc giá trị từ localStorage khi khởi tạo state
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      // Nếu parse lỗi (dữ liệu hỏng), trả về giá trị mặc định
      return initialValue;
    }
  });

  // Mỗi khi storedValue thay đổi, ghi lại vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // localStorage có thể bị đầy hoặc bị chặn trong môi trường private browsing
      console.warn(`Không thể lưu dữ liệu vào localStorage với khóa "${key}".`);
    }
  }, [key, storedValue]);

  // Cho phép cập nhật giá trị từ bên ngoài (ví dụ: khi reset form)
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    setStoredValue((prev) => {
      const nextValue = value instanceof Function ? value(prev) : value;
      return nextValue;
    });
  }, []);

  return [storedValue, setValue] as const;
}
