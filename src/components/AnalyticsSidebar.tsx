import { useMemo } from "react";
import { Card, CardHeader, CardContent, Badge } from "@/components/ui";
import type { GPAResult } from "@/types";
import { GRADE_SCALE } from "@/utils/helpers";

interface AnalyticsSidebarProps {
  result: GPAResult;
}

/**
 * Component AnalyticsSidebar hiển thị kết quả phân tích GPA.
 * Bao gồm: GPA lớn, badge xếp loại, progress bar, tổng tín chỉ, số môn hợp lệ.
 * Sử dụng useMemo để tối ưu hiệu năng tính toán style.
 */
export default function AnalyticsSidebar({ result }: AnalyticsSidebarProps) {
  const { gpa, totalCredits, validCourseCount, classification } = result;

  // Tính toán phần trăm tiến trình (GPA trên thang 10)
  const progressPercent = useMemo(() => Math.round((gpa / 10) * 100), [gpa]);

  // Lấy thông tin hiển thị cho mức xếp loại hiện tại
  const gradeInfo = GRADE_SCALE[classification];

  // Xác định class cho giá trị GPA dựa trên xếp loại
  const gpaColorClass = useMemo(() => {
    if (totalCredits === 0) return "text-gray-300 dark:text-gray-700";
    return gradeInfo.color;
  }, [totalCredits, gradeInfo.color]);

  // Xác định class cho badge xếp loại
  const badgeClass = useMemo(() => {
    if (totalCredits === 0) return gradeInfo.bgColor + " " + gradeInfo.color;
    return gradeInfo.bgColor + " " + gradeInfo.color.replace("text-", "text-").split(" ")[0];
  }, [totalCredits, gradeInfo]);

  return (
    <div className="lg:sticky lg:top-24 space-y-4">
      {/* Thẻ kết quả GPA */}
      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Kết quả học tập
          </h2>
        </CardHeader>
        <CardContent>
          {/* Hiển thị GPA */}
          <div className="text-center mb-5">
            <p className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">
              Điểm trung bình
            </p>
            <p
              className={`text-6xl font-extrabold gpa-glow leading-none transition-colors duration-300 ${gpaColorClass}`}
            >
              {gpa.toFixed(2)}
            </p>
            <div className="mt-3">
              <Badge className={`${badgeClass} ${totalCredits === 0 ? "text-gray-400 dark:text-gray-500" : ""}`}>
                {totalCredits === 0 ? "Chưa có dữ liệu" : gradeInfo.label}
              </Badge>
            </div>
          </div>

          {/* Thanh tiến trình */}
          <div className="mb-5">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
              <span>Tiến trình</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full progress-animate transition-colors duration-300 ${gradeInfo.barColor}`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-gray-400 dark:text-gray-600">
                0
              </span>
              <span className="text-[10px] text-gray-400 dark:text-gray-600">
                10
              </span>
            </div>
          </div>

          {/* Thống kê nhanh */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3 text-center border border-gray-100 dark:border-gray-800">
              <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                Tổng tín chỉ
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {totalCredits}
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3 text-center border border-gray-100 dark:border-gray-800">
              <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                Môn hợp lệ
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {validCourseCount}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bảng xếp loại tham chiếu */}
      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Bảng xếp loại
          </h2>
        </CardHeader>
        <CardContent className="p-4 space-y-1.5">
          {(Object.entries(GRADE_SCALE) as [string, typeof GRADE_SCALE.excellent][])
            .filter(([key]) => key !== "none")
            .map(([key, info]) => {
              const isActive = classification === key;
              return (
                <div
                  key={key}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-gray-100 dark:bg-gray-800"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${info.dotColor}`}
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      {info.label}
                    </span>
                  </div>
                  <span className="text-gray-500 dark:text-gray-400">
                    {info.range}
                  </span>
                </div>
              );
            })}
        </CardContent>
      </Card>
    </div>
  );
}
