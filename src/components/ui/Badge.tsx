interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Component Badge hiển thị nhãn phân loại (Xuất sắc, Giỏi, Khá, v.v.).
 * Nhận className từ bên ngoài để linh hoạt thay đổi màu sắc.
 */
export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 ${className}`}
    >
      {children}
    </span>
  );
}
