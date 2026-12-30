# Digital Portfolio — Đào Trần Vi Thảo (Vi Thảo)

Website landing page / presentation tương tác gồm **8 trang nội dung riêng biệt** của sinh viên **Đào Trần Vi Thảo** (MSSV: `26052261`, Lớp: `QH2026 E TCNH2`, Ngành: `Tài chính – Ngân hàng`, **Trường Đại học Kinh tế – ĐHQGHN**).

## 1. Cấu trúc 8 trang nội dung

| Trang | Nội dung | Nguồn minh chứng thật |
|---|---|---|
| **01 / 08** | **About Me \| Giới thiệu bản thân** | Ảnh đại diện thật, thông tin sinh viên, sở thích cá nhân, định hướng nghề nghiệp, mục tiêu Portfolio & lộ trình 6 bài |
| **02 / 08** | **Bài 01:** Thao tác cơ bản với tệp tin và thư mục (*mục 1.4*) | 12 bước thao tác + **22 ảnh** chụp Windows File Explorer + file gốc `.docx` |
| **03 / 08** | **Bài 02:** Tìm kiếm và đánh giá thông tin học thuật (*mục 2.4*) | **14 tài liệu** chuẩn Harvard + bảng đánh giá độ tin cậy 6 cột (tìm kiếm, lọc, đổi chế độ thẻ/bảng) + file gốc `.docx` |
| **04 / 08** | **Bài 03:** Phát triển kỹ năng viết Prompt trong học tập (*mục 3.4*) | 3 tác vụ Kinh tế vi mô × 3 cấp độ Prompt + **9 ảnh** kết quả AI + bảng so sánh + 4 nguyên tắc vàng |
| **05 / 08** | **Bài 04:** Công cụ hợp tác trực tuyến trong dự án nhóm (*mục 4.4*) | Hệ sinh thái Trello – Google Docs – Drive – Zalo + **11 ảnh** (Hình 1–10) + 3 thách thức & bài học |
| **06 / 08** | **Bài 05:** Sáng tạo nội dung với AI tạo sinh (*mục 5.4*) | **Infographic V3 hoàn chỉnh** + biểu đồ tỷ trọng **62% cá nhân / 38% AI** + **5 ảnh** quy trình + lịch sử V1→V3 |
| **07 / 08** | **Bài 06:** Sử dụng AI có trách nhiệm (*mục 6.4*) | **Infographic học thuật** + 8 nguyên tắc + 7 vấn đề đạo đức + kiểm chứng AI + 5 prompt có nút sao chép |
| **08 / 08** | **Final Summary \| Tổng kết** | Cảm nhận cá nhân, 6 kỹ năng số (có nút nhảy về từng trang), điểm tâm đắc, thách thức & CTA điều hướng |

## 2. Cấu trúc thư mục dự án

```text
ViThảo/
├── index.html                  # Tiêu đề "Vi Thảo" & favicon kẹo mút
├── Portfolio_DaoTranViThao_26052261.pdf # Bản PDF 8 trang mới nhất (để nộp bài)
├── README.md                   # Hướng dẫn sử dụng & triển khai
├── upload/                     # Thư mục duy nhất chứa toàn bộ media deploy lên tên miền
│   ├── avatar.jpg              # Ảnh đại diện thật của Đào Trần Vi Thảo
│   ├── favicon-candy.svg       # Favicon icon kẹo mút pastel
│   ├── Portfolio_DaoTranViThao_26052261.pdf # Bản PDF tải trực tiếp trên website
│   ├── docs/                   # 6 tệp báo cáo gốc (.docx) đã đổi tên rõ ràng
│   ├── bai-01/                 # 22 ảnh minh chứng thao tác File Explorer
│   ├── bai-03/                 # 9 ảnh kết quả đầu ra AI (3 tác vụ × 3 cấp)
│   ├── bai-04/                 # 11 ảnh Trello, Google Docs, Google Drive, Zalo
│   ├── bai-05/                 # 5 ảnh quy trình + 1 Infographic V3 hoàn chỉnh
│   └── bai-06/                 # 2 đồ họa bìa + 1 Infographic học thuật tổng hợp
└── src/
    ├── app.js                  # Bộ định tuyến trình chiếu 8 trang & phím mũi tên
    ├── styles/
    │   ├── tokens.css          # Biến màu, typography, spacing
    │   ├── base.css            # Reset, hiệu ứng chuyển trang, prefers-reduced-motion
    │   ├── background.css      # Nền gingham pastel & sticker động
    │   ├── components.css      # Header, dock điều hướng, drawer, card, Lightbox, Doc Reader
    │   └── pages.css           # Bố cục riêng biệt cho từng trang + responsive mobile/tablet
    ├── data/
    │   ├── profile.js          # Thông tin sinh viên, ảnh đại diện & sở thích cá nhân
    │   ├── assignments.js      # Dữ liệu cấu trúc 6 bài tập & 8 trang
    │   ├── summary.js          # Dữ liệu trang Tổng kết
    │   └── fullReports.js      # Toàn văn + bảng biểu trích từ 6 file .docx gốc
    ├── components/
    │   ├── icons.js            # Icon UI & bộ sticker SVG trang trí
    │   ├── clickEffects.js     # Hiệu ứng kẹo rơi khi bấm chuột / chạm màn hình
    │   ├── decorations.js      # Lớp trang trí gingham star, nơ xanh, dâu tây, cherry
    │   ├── navigation.js       # Top header, floating dock (Trước / 01–08 / Tiếp) & mục lục
    │   ├── lightbox.js         # Lightbox phóng to/thu nhỏ/chuyển ảnh & thumbnail strip
    │   └── docViewer.js        # Modal đọc toàn văn báo cáo gốc + nút tải .docx
    ├── pages/
    │   ├── page1About.js       # Trang 1: About Me
    │   ├── page2Bai01.js       # Trang 2: Bài 01
    │   ├── page3Bai02.js       # Trang 3: Bài 02
    │   ├── page4Bai03.js       # Trang 4: Bài 03
    │   ├── page5Bai04.js       # Trang 5: Bài 04
    │   ├── page6Bai05.js       # Trang 6: Bài 05
    │   ├── page7Bai06.js       # Trang 7: Bài 06
    │   └── page8Summary.js     # Trang 8: Tổng kết
    └── utils/
        └── helpers.js          # Escape HTML, sao chép clipboard, toast thông báo
```

## 3. Hướng dẫn chạy cục bộ & triển khai lên tên miền

Dự án được xây dựng theo kiến trúc **zero-build ES Modules** nên không cần cài đặt `node_modules`. Toàn bộ ảnh minh chứng, avatar, favicon và file `.docx` đều nằm gọn trong thư mục `upload/` với đường dẫn tương đối (`./upload/...`), sẵn sàng triển khai trực tiếp lên tên miền riêng, **GitHub Pages**, **Netlify**, hoặc **Vercel**.

- **Chạy cục bộ (Python 3):**
  ```bash
  cd "/home/chi-tung/Documents/Portfolio/ViThảo"
  python3 -m http.server 8080
  ```
  Sau đó mở trình duyệt tại `http://localhost:8080`.

- **Chạy cục bộ (VS Code):** Cài tiện ích **Live Server**, mở thư mục `ViThảo`, nhấp chuột phải vào `index.html` → **Open with Live Server**.
