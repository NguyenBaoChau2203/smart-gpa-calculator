import type { GradeClassification, GradeScaleMap } from "@/types";

/**
 * Làm tròn số thập phân đến đúng 2 chữ số.
 * Tránh lỗi floating-point của JavaScript (ví dụ: 9.995 → 10.00 thay vì 9.99).
 */
export function roundToTwoDecimals(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Xác định xếp loại học lực dựa trên GPA hệ 10.
 * - Xuất sắc: >= 9.0
 * - Giỏi:     8.0 – 8.9
 * - Khá:      7.0 – 7.9
 * - Trung bình: 5.0 – 6.9
 * - Yếu/Kém:  < 5.0
 */
export function classifyGPA(gpa: number): GradeClassification {
  if (gpa >= 9.0) return "excellent";
  if (gpa >= 8.0) return "good";
  if (gpa >= 7.0) return "fair";
  if (gpa >= 5.0) return "average";
  if (gpa > 0) return "weak";
  return "none";
}

/**
 * Bảng ánh xạ xếp loại sang thông tin hiển thị (màu sắc, nhãn, v.v.).
 * Sử dụng class Tailwind để đảm bảo tree-shaking hoạt động đúng.
 */
export const GRADE_SCALE: GradeScaleMap = {
  excellent: {
    label: "Xuất sắc",
    range: "≥ 9.0",
    color: "text-emerald-500 dark:text-emerald-400",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    dotColor: "bg-emerald-500",
    barColor: "bg-emerald-500",
  },
  good: {
    label: "Giỏi",
    range: "8.0 – 8.9",
    color: "text-blue-500 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    dotColor: "bg-blue-500",
    barColor: "bg-blue-500",
  },
  fair: {
    label: "Khá",
    range: "7.0 – 7.9",
    color: "text-amber-500 dark:text-amber-400",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
    dotColor: "bg-amber-500",
    barColor: "bg-amber-500",
  },
  average: {
    label: "Trung bình",
    range: "5.0 – 6.9",
    color: "text-orange-500 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
    dotColor: "bg-orange-500",
    barColor: "bg-orange-500",
  },
  weak: {
    label: "Yếu / Kém",
    range: "< 5.0",
    color: "text-red-500 dark:text-red-400",
    bgColor: "bg-red-100 dark:bg-red-900/30",
    dotColor: "bg-red-500",
    barColor: "bg-red-500",
  },
  none: {
    label: "Chưa có dữ liệu",
    range: "",
    color: "text-gray-400 dark:text-gray-500",
    bgColor: "bg-gray-100 dark:bg-gray-800",
    dotColor: "bg-gray-300 dark:bg-gray-700",
    barColor: "bg-gray-300 dark:bg-gray-700",
  },
};

/**
 * Tạo một ID duy nhất cho mỗi môn học mới.
 * Sử dụng crypto.randomUUID nếu có, fallback sang timestamp + random.
 */
export function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Tạo một đối tượng Subject rỗng với giá trị mặc định.
 */
export function createEmptySubject() {
  return {
    id: generateId(),
    name: "",
    credits: "",
    score: "",
    errors: {},
  };
}

/**
 * Kiểm tra xem chuỗi có phải là số nguyên dương hợp lệ hay không.
 */
export function isValidPositiveInteger(value: string): boolean {
  if (value === "") return true;
  const num = Number(value);
  return Number.isInteger(num) && num >= 1;
}

/**
 * Kiểm tra xem chuỗi có phải là điểm số hợp lệ (0–10, chấp nhận thập phân) hay không.
 */
export function isValidScore(value: string): boolean {
  if (value === "") return true;
  const num = Number(value);
  return !isNaN(num) && num >= 0 && num <= 10;
}
