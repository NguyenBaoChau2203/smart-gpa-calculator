import { useCallback, useMemo } from "react";
import type { Subject, GPAResult, SubjectErrors } from "@/types";
import {
  createEmptySubject,
  roundToTwoDecimals,
  classifyGPA,
  isValidPositiveInteger,
  isValidScore,
} from "@/utils/helpers";
import { useLocalStorage } from "./useLocalStorage";

const STORAGE_KEY = "smart-gpa-calculator-subjects";
const DEFAULT_SUBJECT_COUNT = 4;

/**
 * Hook chính quản lý toàn bộ logic nghiệp vụ của ứng dụng tính GPA.
 * Bao gồm: danh sách môn học, validation, tính toán, thêm/xóa, lưu trữ.
 */
export function useGPACalculator() {
  // Khởi tạo 4 hàng trống mặc định nếu chưa có dữ liệu trong localStorage
  const [subjects, setSubjects] = useLocalStorage<Subject[]>(
    STORAGE_KEY,
    Array.from({ length: DEFAULT_SUBJECT_COUNT }, createEmptySubject)
  );

  // Validate dữ liệu nhập vào cho một môn học cụ thể
  // allSubjects: toàn bộ danh sách hiện tại, dùng để kiểm tra trùng tên
  const validateSubject = useCallback(
    (subject: Subject, allSubjects: Subject[]): SubjectErrors => {
      const errors: SubjectErrors = {};

      // Validate tên môn: kiểm tra trùng lặp (không phân biệt hoa thường, đã trim)
      const trimmedName = subject.name.trim();
      if (trimmedName !== "") {
        const duplicateCount = allSubjects.filter(
          (s) => s.name.trim().toLowerCase() === trimmedName.toLowerCase()
        ).length;
        if (duplicateCount > 1) {
          errors.name = "Tên môn học bị trùng";
        }
      }

      // Validate tín chỉ: phải là số nguyên dương >= 1
      if (subject.credits !== "" && !isValidPositiveInteger(subject.credits)) {
        errors.credits = "Tín chỉ phải là số nguyên ≥ 1";
      }

      // Validate điểm số: phải nằm trong khoảng 0–10
      if (subject.score !== "" && !isValidScore(subject.score)) {
        errors.score = "Điểm phải từ 0 đến 10";
      }

      return errors;
    },
    []
  );

  // Kiểm tra toàn bộ form có lỗi validation hay không
  const hasValidationErrors = useMemo(() => {
    return subjects.some((subject) => {
      const errors = validateSubject(subject, subjects);
      return (
        errors.name !== undefined ||
        errors.credits !== undefined ||
        errors.score !== undefined
      );
    });
  }, [subjects, validateSubject]);

  // Tính toán kết quả GPA (chạy lại mỗi khi subjects thay đổi)
  const result: GPAResult = useMemo(() => {
    // Nếu có lỗi validation, không trả về kết quả
    if (hasValidationErrors) {
      return {
        gpa: 0,
        totalCredits: 0,
        validCourseCount: 0,
        classification: "none",
      };
    }

    let totalWeightedScore = 0;
    let totalCredits = 0;
    let validCourseCount = 0;

    for (const subject of subjects) {
      const credits = parseFloat(subject.credits);
      const score = parseFloat(subject.score);

      // Chỉ tính những môn nhập đủ cả tín chỉ và điểm, và dữ liệu hợp lệ
      if (
        !isNaN(credits) &&
        !isNaN(score) &&
        credits >= 1 &&
        score >= 0 &&
        score <= 10
      ) {
        totalWeightedScore += score * credits;
        totalCredits += credits;
        validCourseCount++;
      }
    }

    const gpa =
      totalCredits > 0 ? roundToTwoDecimals(totalWeightedScore / totalCredits) : 0;
    const classification = classifyGPA(gpa);

    return { gpa, totalCredits, validCourseCount, classification };
  }, [subjects, hasValidationErrors]);

  // Cập nhật giá trị của một ô nhập liệu cụ thể
  const updateSubject = useCallback(
    (
      id: string,
      field: keyof Pick<Subject, "name" | "credits" | "score">,
      value: string
    ) => {
      setSubjects((prev) =>
        prev.map((subject) => {
          if (subject.id !== id) return subject;

          // Tự động xóa khoảng trắng đầu/cuối khi nhập tên môn
          const processedValue = field === "name" ? value.trimStart() : value;
          const updated = { ...subject, [field]: processedValue };

          // Re-validate toàn bộ danh sách sau mỗi lần thay đổi
          // (cần truyền prev vì danh sách chưa cập nhật ở thời điểm này)
          const nextSubjects = prev.map((s) =>
            s.id === id ? updated : s
          );
          updated.errors = validateSubject(updated, nextSubjects);
          return updated;
        })
      );
    },
    [setSubjects, validateSubject]
  );

  // Thêm một môn học mới vào cuối danh sách
  const addSubject = useCallback(() => {
    setSubjects((prev) => [...prev, createEmptySubject()]);
  }, [setSubjects]);

  // Xóa một môn học theo ID (đảm bảo luôn còn ít nhất 1 hàng)
  const removeSubject = useCallback(
    (id: string) => {
      setSubjects((prev) => {
        const filtered = prev.filter((subject) => subject.id !== id);
        // Nếu xóa hết, giữ lại 1 hàng trống
        return filtered.length === 0 ? [createEmptySubject()] : filtered;
      });
    },
    [setSubjects]
  );

  // Xóa tất cả dữ liệu và đưa về trạng thái mặc định
  const resetAll = useCallback(() => {
    setSubjects(Array.from({ length: DEFAULT_SUBJECT_COUNT }, createEmptySubject));
  }, [setSubjects]);

  return {
    subjects,
    result,
    hasValidationErrors,
    updateSubject,
    addSubject,
    removeSubject,
    resetAll,
  };
}
