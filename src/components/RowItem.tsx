import { memo } from "react";
import { Trash2 } from "lucide-react";
import { Input, Button } from "@/components/ui";
import type { Subject } from "@/types";

interface RowItemProps {
  subject: Subject;
  index: number;
  onUpdate: (
    id: string,
    field: "name" | "credits" | "score",
    value: string
  ) => void;
  onRemove: (id: string) => void;
  variant?: "table" | "card";
}

/**
 * Component RowItem hiển thị một hàng nhập liệu môn học.
 * Hỗ trợ 2 kiểu hiển thị: table (desktop) và card (mobile).
 * Sử dụng memo để tránh re-render không cần thiết khi các hàng khác thay đổi.
 */
const RowItem = memo(function RowItem({
  subject,
  index,
  onUpdate,
  onRemove,
  variant = "table",
}: RowItemProps) {
  // Xử lý thay đổi giá trị ô nhập liệu
  const handleChange =
    (field: "name" | "credits" | "score") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onUpdate(subject.id, field, e.target.value);
    };

  // Kiểm tra ô nhập liệu có lỗi hay không
  const hasNameError =
    subject.errors.name !== undefined && subject.errors.name !== "";
  const hasCreditError =
    subject.errors.credits !== undefined && subject.errors.credits !== "";
  const hasScoreError =
    subject.errors.score !== undefined && subject.errors.score !== "";

  // Kiểm tra hàng này có dữ liệu hợp lệ (đủ cả tín chỉ và điểm) hay không
  const isValid =
    subject.credits !== "" &&
    subject.score !== "" &&
    !hasNameError &&
    !hasCreditError &&
    !hasScoreError;

  // Kiểm tra hàng có trống hoàn toàn hay không
  const isEmpty =
    subject.name === "" && subject.credits === "" && subject.score === "";

  // Kiểm tra hàng đã nhập thiếu dữ liệu (chỉ nhập 1 trong 2 ô bắt buộc)
  const isPartial =
    !isEmpty &&
    ((subject.credits === "" && subject.score !== "") ||
      (subject.credits !== "" && subject.score === ""));

  // Xác định class viền trái để đánh dấu trạng thái hàng
  const getRowBorderClass = () => {
    if (isEmpty) return "border-l-transparent";
    if (hasNameError || hasCreditError || hasScoreError)
      return "border-l-red-500";
    if (isValid) return "border-l-emerald-500";
    if (isPartial) return "border-l-amber-400";
    return "border-l-transparent";
  };

  // Hiển thị dạng Card cho mobile
  if (variant === "card") {
    return (
      <div
        className={`animate-fade-in p-4 border-l-2 ${getRowBorderClass()} transition-colors duration-200`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Môn {index + 1}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemove(subject.id)}
            title="Xóa môn học"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        <Input
          type="text"
          value={subject.name}
          onChange={handleChange("name")}
          placeholder="Tên môn học (không bắt buộc)"
          error={subject.errors.name}
          className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 mb-2"
        />

        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            min={1}
            max={10}
            step={1}
            value={subject.credits}
            onChange={handleChange("credits")}
            placeholder="Tín chỉ"
            align="center"
            error={subject.errors.credits}
            className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
          />
          <Input
            type="number"
            min={0}
            max={10}
            step={0.01}
            value={subject.score}
            onChange={handleChange("score")}
            placeholder="Điểm (0-10)"
            align="center"
            error={subject.errors.score}
            className="bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
          />
        </div>
      </div>
    );
  }

  // Hiển thị dạng Table row cho desktop
  return (
    <tr
      className={`group animate-fade-in hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors border-l-2 ${getRowBorderClass()}`}
    >
      {/* Tên môn học */}
      <td className="px-5 py-3">
        <Input
          type="text"
          value={subject.name}
          onChange={handleChange("name")}
          placeholder="VD: Giải tích I"
          error={subject.errors.name}
        />
      </td>

      {/* Số tín chỉ */}
      <td className="px-4 py-3">
        <Input
          type="number"
          min={1}
          max={10}
          step={1}
          value={subject.credits}
          onChange={handleChange("credits")}
          placeholder="3"
          align="center"
          error={subject.errors.credits}
        />
      </td>

      {/* Điểm hệ 10 */}
      <td className="px-4 py-3">
        <Input
          type="number"
          min={0}
          max={10}
          step={0.01}
          value={subject.score}
          onChange={handleChange("score")}
          placeholder="8.50"
          align="center"
          error={subject.errors.score}
        />
      </td>

      {/* Nút xóa */}
      <td className="px-4 py-3 text-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onRemove(subject.id)}
          title="Xóa môn học"
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </td>
    </tr>
  );
});

export default RowItem;
