/** Đại diện cho một môn học trong danh sách */
export interface Subject {
  id: string;
  name: string;
  credits: string;
  score: string;
  errors: SubjectErrors;
}

/** Lưu trữ trạng thái lỗi validation của từng ô nhập liệu */
export interface SubjectErrors {
  name?: string;
  credits?: string;
  score?: string;
}

/** Kết quả phân tích GPA sau khi tính toán */
export interface GPAResult {
  gpa: number;
  totalCredits: number;
  validCourseCount: number;
  classification: GradeClassification;
}

/** Các mức xếp loại học lực */
export type GradeClassification =
  | "excellent"
  | "good"
  | "fair"
  | "average"
  | "weak"
  | "none";

/** Thông tin hiển thị cho từng mức xếp loại */
export interface GradeInfo {
  label: string;
  range: string;
  color: string;
  bgColor: string;
  dotColor: string;
  barColor: string;
}

/** Bảng ánh xạ xếp loại sang thông tin hiển thị */
export type GradeScaleMap = Record<GradeClassification, GradeInfo>;
