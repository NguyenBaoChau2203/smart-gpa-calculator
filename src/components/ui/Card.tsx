interface CardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Component Card bọc nội dung với bo góc, viền và bóng đổ nhẹ.
 * Tự động thích ứng giao diện sáng/tối.
 */
export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Phần tiêu đề của Card, có đường kẻ phân cách bên dưới.
 */
export function CardHeader({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`px-5 py-4 border-b border-gray-100 dark:border-gray-800 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Phần nội dung chính của Card.
 */
export function CardContent({
  children,
  className = "",
}: CardProps) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}
