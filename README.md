<div align="center">

# SMART GPA CALCULATOR

**Ứng dụng tính điểm trung bình học kỳ hệ 10 dành cho sinh viên đại học**

[![Build Status](https://img.shields.io/github/actions/workflow/status/username/smart-gpa-calculator/ci.yml?branch=main&style=flat-square&logo=github)](https://github.com/username/smart-gpa-calculator/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/Version-1.0.0-green.svg?style=flat-square)](https://github.com/username/smart-gpa-calculator/releases)
[![Stars](https://img.shields.io/github/stars/username/smart-gpa-calculator?style=flat-square&logo=github)](https://github.com/username/smart-gpa-calculator/stargazers)
[![Forks](https://img.shields.io/github/forks/username/smart-gpa-calculator?style=flat-square&logo=github)](https://github.com/username/smart-gpa-calculator/network/members)

<br />

<p>
  <strong>Tính GPA nhanh chóng &bull; Giao diện hiện đại &bull; Lưu trữ tự động</strong>
</p>

<br />

<!-- Thay thế bằng ảnh chụp giao diện thực tế của bạn -->
<!-- Desktop Screenshot -->
<img src="https://via.placeholder.com/1200x800/1e293b/ffffff?text=Desktop+Screenshot" alt="Desktop Screenshot" width="80%" />

<br /><br />

<!-- Mobile Screenshot -->
<img src="https://via.placeholder.com/400x700/1e293b/ffffff?text=Mobile+Screenshot" alt="Mobile Screenshot" width="30%" />

</div>

---

## Giới thiệu

**Smart GPA Calculator** là ứng dụng web đơn trang (SPA) giúp sinh viên đại học tính toán điểm trung bình học kỳ (GPA) trên thang điểm 10 một cách nhanh chóng và trực quan. Với giao diện hiện đại lấy cảm hứng từ Notion và Shadcn/ui, ứng dụng cung cấp trải nghiệm mượt mà trên cả desktop lẫn mobile.

> Ứng dụng được xây dựng bằng React + TypeScript + Vite + Tailwind CSS, tuân thủ các best practices về kiến trúc phần mềm hiện đại.

---

## Tính năng nổi bật

- **Tính toán tự động (Auto-calculate)** — GPA được cập nhật tức thì ngay khi bạn nhập dữ liệu, không cần bấm nút "Tính"
- **Validation thời gian thực** — Phát hiện và cảnh báo lỗi nhập liệu (điểm âm, tín chỉ không hợp lệ) với viền đỏ và thông báo lỗi ngay bên dưới ô nhập
- **Giao diện Sáng/Tối (Dark Mode)** — Chuyển đổi mượt mà giữa 2 chế độ, tự động nhận diện giao diện hệ điều hành
- **Responsive hoàn hảo** — Bảng nhập liệu trên desktop, chuyển sang thẻ (Card) trên mobile để dễ chạm và nhập liệu
- **Lưu trữ tự động (LocalStorage)** — Dữ liệu được tự động lưu vào trình duyệt, không mất khi F5 hoặc tắt trình duyệt
- **Xếp loại học lực tự động** — Badge hiển thị mức Xuất sắc / Giỏi / Khá / Trung bình / Yếu kèm theo thanh tiến trình trực quan
- **Xác nhận xóa an toàn** — Dialog xác nhận trước khi xóa toàn bộ dữ liệu, tránh thao tác nhầm
- **Hiệu ứng mượt mà** — Animation fade-in/fade-out khi thêm/xóa môn học

---

## Công nghệ sử dụng

| Công nghệ | Phiên bản | Mô tả |
|-----------|-----------|-------|
| [![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)](https://react.dev/) | 18.3.1 | Thư viện xây dựng giao diện người dùng |
| [![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/) | 5.7.2 | Ngôn ngữ lập trình tĩnh type-safe |
| [![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/) | 6.0.5 | Công cụ build nhanh như chớp |
| [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/) | 3.4.17 | Framework CSS utility-first |
| [![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-0.468-F56565?style=flat-square)](https://lucide.dev/) | 0.468.0 | Bộ icon đẹp và nhẹ |

---

## Cài đặt & Sử dụng

### Yêu cầu hệ thống

- **Node.js** >= 18.x
- **pnpm** >= 9.x

### Bắt đầu

```bash
# 1. Clone repository
git clone https://github.com/username/smart-gpa-calculator.git
cd smart-gpa-calculator

# 2. Cài đặt dependencies
pnpm install

# 3. Khởi động development server
pnpm dev
```

Ứng dụng sẽ chạy tại `http://localhost:3000`.

### Các lệnh khác

```bash
# Build production
pnpm build

# Xem trước bản build
pnpm preview

# Kiểm tra TypeScript
pnpm typecheck

# Lint code
pnpm lint
```

---

## Cấu trúc thư mục

```
gpa-calculator/
├── .github/workflows/       # GitHub Actions CI pipeline
├── public/                  # Static assets (favicon, SVG)
├── src/
│   ├── assets/              # Hình ảnh, styles toàn cục
│   ├── components/
│   │   ├── ui/              # UI primitives (Button, Input, Badge, Card, Switch)
│   │   ├── Header.tsx       # Thanh điều hướng & toggle theme
│   │   ├── GPATable.tsx     # Bảng danh sách môn học
│   │   ├── RowItem.tsx      # Hàng nhập liệu môn học (table & card)
│   │   └── AnalyticsSidebar.tsx  # Khối kết quả & biểu đồ tiến trình
│   ├── hooks/
│   │   ├── useLocalStorage.ts    # Hook đồng bộ state với LocalStorage
│   │   └── useGPACalculator.ts   # Hook xử lý logic tính toán GPA
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces & types
│   ├── utils/
│   │   └── helpers.ts       # Helper functions (làm tròn, xếp loại)
│   ├── App.tsx              # Component gốc điều phối layout
│   ├── index.css            # Tailwind directives & global styles
│   └── main.tsx             # Entry point
├── index.html               # HTML template
├── package.json             # Dependencies & scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── README.md                # Tài liệu dự án
```

### Vai trò từng thư mục

| Thư mục | Vai trò |
|---------|---------|
| `src/components/ui/` | Các component UI cơ bản, tái sử dụng, không chứa logic nghiệp vụ |
| `src/components/` | Các component đặc thù cho ứng dụng GPA, mỗi component đảm nhận một vùng giao diện |
| `src/hooks/` | Custom hooks xử lý logic tách biệt khỏi UI, dễ test và tái sử dụng |
| `src/types/` | Định nghĩa TypeScript interfaces đảm bảo type safety toàn bộ ứng dụng |
| `src/utils/` | Các hàm thuần (pure functions) không phụ thuộc React, dễ test đơn vị |

---

## Kiến trúc ứng dụng

```
┌─────────────────────────────────────────────────────────┐
│                      App.tsx                            │
│  ┌───────────────────────────────────────────────────┐  │
│  │  useGPACalculator (Custom Hook)                   │  │
│  │  ├── useLocalStorage (Đồng bộ localStorage)      │  │
│  │  ├── subjects[] (State danh sách môn học)        │  │
│  │  ├── result (Kết quả GPA tính toán)              │  │
│  │  └── CRUD operations (add/update/remove/reset)   │  │
│  └───────────────────────────────────────────────────┘  │
│                          │                               │
│          ┌───────────────┼───────────────┐               │
│          ▼               ▼               ▼               │
│    ┌──────────┐   ┌──────────┐   ┌──────────────┐       │
│    │ Header   │   │ GPATable │   │ Analytics    │       │
│    │          │   │ └RowItem │   │ Sidebar      │       │
│    └──────────┘   └──────────┘   └──────────────┘       │
└─────────────────────────────────────────────────────────┘
```

---

## Đóng góp

Chúng tôi hoan nghénh mọi đóng góp! Hãy làm theo các bước sau:

```bash
# 1. Fork repository
# 2. Tạo feature branch
git checkout -b feature/ten-tinh-nang-moi

# 3. Commit thay đổi
git commit -m "feat: thêm tính năng XYZ"

# 4. Push lên branch
git push origin feature/ten-tinh-nang-moi

# 5. Tạo Pull Request
```

### Quy tắc commit

Sử dụng [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — Tính năng mới
- `fix:` — Sửa lỗi
- `docs:` — Tài liệu
- `style:` — Định dạng code
- `refactor:` — Tái cấu trúc
- `test:` — Viết test
- `chore:` — Cấu hình, CI/CD

---

## Giấy phép

Dự án này được phát hành theo giấy phép [MIT License](LICENSE).

```
MIT License

Copyright (c) 2024 Smart GPA Calculator

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

**Được tạo với ❤️ bởi Smart GPA Calculator Team**

[![GitHub followers](https://img.shields.io/github/followers/username?style=social)](https://github.com/username)

</div>
