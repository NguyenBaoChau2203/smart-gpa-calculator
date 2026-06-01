import { Plus, Trash2 } from "lucide-react";
import { Button, Card, CardHeader } from "@/components/ui";
import RowItem from "./RowItem";
import type { Subject } from "@/types";

interface GPATableProps {
  subjects: Subject[];
  onUpdate: (
    id: string,
    field: "name" | "credits" | "score",
    value: string
  ) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onResetAll: () => void;
}

/**
 * Component GPATable hiển thị danh sách môn học dưới dạng bảng (desktop)
 * hoặc danh sách thẻ (mobile). Bao gồm các nút thêm/xóa môn học.
 */
export default function GPATable({
  subjects,
  onUpdate,
  onAdd,
  onRemove,
  onResetAll,
}: GPATableProps) {
  return (
    <Card>
      {/* Header với tiêu đề và các nút chức năng */}
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Danh sách môn học
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {subjects.length} môn học
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="primary" size="md" onClick={onAdd}>
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Thêm môn</span>
            </Button>
            <Button variant="danger" size="md" onClick={onResetAll}>
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Xóa tất cả</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      {/* Bảng nhập liệu cho Desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50">
              <th className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-5 py-3 text-left w-[45%]">
                Tên môn học
              </th>
              <th className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 py-3 text-center w-[20%]">
                Tín chỉ
              </th>
              <th className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 py-3 text-center w-[25%]">
                Điểm (0-10)
              </th>
              <th className="w-[10%] px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {subjects.map((subject, index) => (
              <RowItem
                key={subject.id}
                subject={subject}
                index={index}
                onUpdate={onUpdate}
                onRemove={onRemove}
                variant="table"
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Danh sách thẻ cho Mobile */}
      <div className="md:hidden divide-y divide-gray-100 dark:divide-gray-800">
        {subjects.map((subject, index) => (
          <RowItem
            key={subject.id}
            subject={subject}
            index={index}
            onUpdate={onUpdate}
            onRemove={onRemove}
            variant="card"
          />
        ))}
      </div>

      {/* Footer với nút thêm môn học */}
      <div className="px-5 py-3 bg-gray-50 dark:bg-gray-800/30 border-t border-gray-100 dark:border-gray-800">
        <button
          onClick={onAdd}
          className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Thêm môn học mới
        </button>
      </div>
    </Card>
  );
}
