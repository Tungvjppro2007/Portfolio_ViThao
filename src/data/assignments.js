// =====================================================================
// DỮ LIỆU 8 TRANG & 6 BÀI TẬP THỰC HÀNH (ĐỐI CHIẾU TỪ TÀI LIỆU GỐC)
// =====================================================================

export const PAGES_META = [
  { id: 1, code: '01', shortTitle: 'Giới thiệu', title: 'About Me | Giới thiệu bản thân', subtitle: 'Đào Trần Vi Thảo — Thế giới Kẹo Ngọt', badge: 'Trang bìa' },
  { id: 2, code: '02', shortTitle: 'Bài 01', title: 'Bài 01: Tệp tin & Thư mục', subtitle: 'Bài tập 1 mục 1.4 — Máy tính & thiết bị ngoại vi', badge: 'Quản trị tệp' },
  { id: 3, code: '03', shortTitle: 'Bài 02', title: 'Bài 02: Thông tin học thuật', subtitle: 'Bài tập 2 mục 2.4 — Khai thác dữ liệu & thông tin', badge: '14 nguồn chuẩn' },
  { id: 4, code: '04', shortTitle: 'Bài 03', title: 'Bài 03: Kỹ năng viết Prompt', subtitle: 'Bài tập 2 mục 3.4 — Tổng quan về trí tuệ nhân tạo', badge: '3 tác vụ × 3 cấp' },
  { id: 5, code: '05', shortTitle: 'Bài 04', title: 'Bài 04: Hợp tác trực tuyến', subtitle: 'Bài tập 3 mục 4.4 — Giao tiếp & hợp tác số', badge: '4 công cụ UEB' },
  { id: 6, code: '06', shortTitle: 'Bài 05', title: 'Bài 05: AI sáng tạo nội dung', subtitle: 'Bài tập 2 mục 5.4 — Sáng tạo nội dung số', badge: '62% / 38% AI' },
  { id: 7, code: '07', shortTitle: 'Bài 06', title: 'Bài 06: AI có trách nhiệm', subtitle: 'Bài tập 4 mục 6.4 — An toàn & liêm chính học thuật', badge: '8 nguyên tắc' },
  { id: 8, code: '08', shortTitle: 'Tổng kết', title: 'Final Summary | Tổng kết', subtitle: 'Nhìn lại hành trình học tập & định hướng tương lai', badge: 'Hoàn thành' },
];

// =====================================================================
// BÀI 01 — THAO TÁC CƠ BẢN VỚI TỆP TIN VÀ THƯ MỤC (12 BƯỚC, 22 ẢNH THẬT)
// =====================================================================
export const BAI_01 = {
  id: 'bai-01',
  pageId: 2,
  rubricRef: 'Bài 1 — Bài tập 1 của mục 1.4: Máy tính và các thiết bị ngoại vi',
  title: 'Thao tác cơ bản với tệp tin và thư mục',
  subtitle: 'Quy trình thực hành 12 bước quản trị cây thư mục và tệp tin trên Windows File Explorer (ổ D:\\ThucHanh_DaoTranViThao).',
  docUrl: './upload/docs/Bai-01_Thao-tac-tep-tin-va-thu-muc.docx',
  objective: 'Hình thành thói quen tổ chức dữ liệu khoa học trên máy tính cá nhân, nắm vững các thao tác nền tảng tạo lập, đổi tên, sao chép, di chuyển, xóa và khôi phục tệp tin/thư mục.',
  requirement: 'Trình bày cấu trúc thư mục tối ưu và quy tắc đặt tên tệp đã thiết lập, kèm ảnh chụp màn hình minh họa từng bước thực hành.',
  result: 'Hoàn thành đầy đủ 12 bước thao tác với 22 ảnh chụp màn hình thực tế rõ nét (từ mở File Explorer, tạo D:\\ThucHanh_DaoTranViThao, quản lý GhiChuQuanTrong.txt & DiChuyen.txt đến khôi phục từ Recycle Bin).',
  lesson: 'Quy tắc đặt tên nhất quán (không dấu, dùng gạch dưới phân tách, hậu tố rõ nghĩa) và thao tác tách biệt ổ đĩa hệ thống (ổ D: thay vì ổ C:) giúp bảo vệ dữ liệu an toàn và tìm kiếm nhanh chóng.',
  folderTree: [
    { name: 'This PC', type: 'pc', indent: 0, note: 'Máy tính cá nhân' },
    { name: 'New Volume (D:)', type: 'drive', indent: 0, note: 'Ổ đĩa dữ liệu riêng' },
    { name: 'ThucHanh_DaoTranViThao/', type: 'folder', indent: 1, note: 'Thư mục gốc thực hành' },
    { name: 'GhiChuQuanTrong.txt', type: 'file', indent: 2, note: 'Đã đổi tên từ GhiChu.txt' },
    { name: 'TaiLieu/', type: 'folder', indent: 2, note: 'Thư mục con lưu trữ' },
    { name: 'GhiChuQuanTrong.txt (bản sao)', type: 'file', indent: 2, note: 'Đã xóa & khôi phục từ Thùng rác' },
    { name: 'DiChuyen.txt (đã xóa vĩnh viễn)', type: 'trash', indent: 2, note: 'Minh họa Shift + Delete' },
  ],
  namingRules: [
    'Đặt tên thư mục gốc theo cú pháp: ThucHanh_HoTenSinhVien (không dấu, không khoảng trắng): ThucHanh_DaoTranViThao.',
    'Tách biệt dữ liệu học tập sang ổ đĩa không chứa hệ điều hành (New Volume D:).',
    'Đặt tên tệp phản ánh rõ mục đích và giữ nguyên phần mở rộng (.txt).',
    'Phân biệt rõ Delete (có thể khôi phục từ Recycle Bin) và Shift + Delete (xóa vĩnh viễn).',
  ],
  phases: [
    { id: 'all', label: 'Tất cả 12 bước' },
    { id: 'setup', label: 'Khởi tạo (B1–B4)' },
    { id: 'manage', label: 'Tạo & Đổi tên (B5–B7)' },
    { id: 'ops', label: 'Sao chép & Di chuyển (B8–B9)' },
    { id: 'cleanup', label: 'Xóa & Khôi phục (B10–B12)' },
  ],
  steps: [
    {
      num: 1,
      phase: 'setup',
      title: 'Mở File Explorer',
      desc: 'Nhấn tổ hợp phím Windows + E hoặc nhấp biểu tượng thư mục màu vàng trên thanh tác vụ (Taskbar).',
      images: [
        { src: './upload/bai-01/b01-step01-explorer.png', title: 'Bước 1 — Thanh tác vụ & biểu tượng File Explorer', caption: 'Vị trí biểu tượng thư mục màu vàng trên Taskbar Windows 11.' },
      ],
    },
    {
      num: 2,
      phase: 'setup',
      title: 'Truy cập ổ đĩa dữ liệu (New Volume D:)',
      desc: 'Tại cột điều hướng bên trái chọn This PC, sau đó nhấp đúp ổ đĩa D: (không phải ổ hệ thống C:).',
      images: [
        { src: './upload/bai-01/b01-step02-drive-d.png', title: 'Bước 2 — Chọn ổ đĩa New Volume (D:)', caption: 'Danh sách ổ đĩa trong This PC: Windows-SSD và New Volume (D:).' },
      ],
    },
    {
      num: 3,
      phase: 'setup',
      title: 'Tạo thư mục mới ThucHanh_DaoTranViThao',
      desc: 'Nhấp chuột phải vào vùng trống trong ổ D: → New → Folder, đặt tên theo quy chuẩn không dấu.',
      images: [
        { src: './upload/bai-01/b01-step03a-new-folder-menu.png', title: 'Bước 3a — Menu chuột phải → New → Folder', caption: 'Thao tác khởi tạo thư mục mới trong New Volume (D:).' },
        { src: './upload/bai-01/b01-step03b-folder-created.png', title: 'Bước 3b — Kết quả tạo thư mục', caption: 'Thư mục ThucHanh_DaoTranViThao đã xuất hiện (10/13/2026 1:29 PM).' },
      ],
    },
    {
      num: 4,
      phase: 'setup',
      title: 'Mở thư mục vừa tạo',
      desc: 'Nhấp đúp vào thư mục ThucHanh_DaoTranViThao để vào không gian làm việc trống bên trong.',
      images: [
        { src: './upload/bai-01/b01-step04-enter-folder.png', title: 'Bước 4 — Bên trong ThucHanh_DaoTranViThao', caption: 'Đường dẫn: This PC > New Volume (D:) > ThucHanh_DaoTranViThao.' },
      ],
    },
    {
      num: 5,
      phase: 'manage',
      title: 'Tạo tệp tin văn bản GhiChu.txt',
      desc: 'Nhấp chuột phải → New → Text Document và đặt tên là GhiChu.txt.',
      images: [
        { src: './upload/bai-01/b01-step05a-new-txt-menu.png', title: 'Bước 5a — Chọn New → Text Document', caption: 'Menu ngữ cảnh tạo tệp văn bản mới bên trong thư mục thực hành.' },
        { src: './upload/bai-01/b01-step05b-ghichu-created.png', title: 'Bước 5b — Tệp GhiChu.txt đã được tạo', caption: 'Hiển thị tệp GhiChu.txt (Text Document, 0 KB).' },
      ],
    },
    {
      num: 6,
      phase: 'manage',
      title: 'Đổi tên tệp tin thành GhiChuQuanTrong.txt',
      desc: 'Nhấp chuột phải vào GhiChu.txt → chọn Rename (F2) → nhập tên mới GhiChuQuanTrong.txt và nhấn Enter.',
      images: [
        { src: './upload/bai-01/b01-step06a-rename-menu.png', title: 'Bước 6a — Chọn Rename (F2)', caption: 'Biểu tượng đổi tên trên thanh công cụ menu chuột phải.' },
        { src: './upload/bai-01/b01-step06b-renamed-file.png', title: 'Bước 6b — Đã đổi tên thành GhiChuQuanTrong.txt', caption: 'Tệp tin sau khi cập nhật tên mới vẫn giữ nguyên định dạng .txt.' },
      ],
    },
    {
      num: 7,
      phase: 'manage',
      title: 'Tạo thư mục con TaiLieu',
      desc: 'Ngay trong ThucHanh_DaoTranViThao, tạo thêm một thư mục con tên TaiLieu để phân loại tài liệu.',
      images: [
        { src: './upload/bai-01/b01-step07a-new-subfolder-menu.png', title: 'Bước 7a — Tạo thư mục con mới', caption: 'Nhấp chuột phải → New → Folder bên trong thư mục gốc.' },
        { src: './upload/bai-01/b01-step07b-tailieu-created.png', title: 'Bước 7b — Thư mục con TaiLieu hoàn tất', caption: 'Cùng tồn tại GhiChuQuanTrong.txt và thư mục TaiLieu.' },
      ],
    },
    {
      num: 8,
      phase: 'ops',
      title: 'Sao chép tệp tin (Copy & Paste)',
      desc: 'Chọn GhiChuQuanTrong.txt → Copy (Ctrl + C), mở thư mục con TaiLieu → Paste (Ctrl + V) để tạo bản sao.',
      images: [
        { src: './upload/bai-01/b01-step08a-copy-menu.png', title: 'Bước 8a — Copy (Ctrl + C)', caption: 'Sao chép tệp GhiChuQuanTrong.txt vào clipboard.' },
        { src: './upload/bai-01/b01-step08b-paste-in-tailieu.png', title: 'Bước 8b — Paste vào thư mục TaiLieu', caption: 'Mở TaiLieu và dán bản sao bằng lệnh Paste (Ctrl + V).' },
      ],
    },
    {
      num: 9,
      phase: 'ops',
      title: 'Di chuyển tệp tin (Cut & Paste)',
      desc: 'Tạo tệp mới DiChuyen.txt tại thư mục gốc, dùng Cut (Ctrl + X) rồi Paste (Ctrl + V) vào TaiLieu. Tệp gốc biến mất ở vị trí cũ.',
      images: [
        { src: './upload/bai-01/b01-step05a-new-txt-menu.png', title: 'Bước 9a — Tạo tệp mới DiChuyen.txt', caption: 'Thực hiện thao tác New → Text Document (ảnh minh họa menu tái sử dụng từ tài liệu gốc).' },
        { src: './upload/bai-01/b01-step09b-cut-dichuyen.png', title: 'Bước 9b — Cut (Ctrl + X) tệp DiChuyen.txt', caption: 'Chọn lệnh Cut để cắt DiChuyen.txt khỏi thư mục gốc.' },
        { src: './upload/bai-01/b01-step09c-paste-confirm.png', title: 'Bước 9c — Vào TaiLieu chuẩn bị dán', caption: 'Bên trong thư mục TaiLieu hiện có bản sao GhiChuQuanTrong.txt.' },
        { src: './upload/bai-01/b01-step09d-tailieu-after-move.png', title: 'Bước 9d — Kết quả sau khi Cut & Paste', caption: 'Thư mục TaiLieu hiện chứa cả GhiChuQuanTrong.txt và DiChuyen.txt.' },
      ],
    },
    {
      num: 10,
      phase: 'cleanup',
      title: 'Xóa tệp tin vào Thùng rác (Delete)',
      desc: 'Trong TaiLieu, nhấp chuột phải vào GhiChuQuanTrong.txt → chọn Delete để chuyển tệp vào Recycle Bin.',
      images: [
        { src: './upload/bai-01/b01-step10a-delete-menu.png', title: 'Bước 10a — Chọn lệnh Delete', caption: 'Thao tác xóa mềm đưa tệp vào Recycle Bin (có thể khôi phục).' },
        { src: './upload/bai-01/b01-step10b-after-delete.png', title: 'Bước 10b — Trạng thái sau khi xóa', caption: 'Chỉ còn lại tệp DiChuyen.txt trong thư mục TaiLieu.' },
      ],
    },
    {
      num: 11,
      phase: 'cleanup',
      title: 'Xóa vĩnh viễn (Shift + Delete)',
      desc: 'Chọn DiChuyen.txt, nhấn giữ Shift + Delete. Hộp thoại cảnh báo xuất hiện xác nhận xóa không qua Thùng rác.',
      images: [
        { src: './upload/bai-01/b01-step11-permanent-delete.png', title: 'Bước 11 — Hộp thoại xác nhận xóa vĩnh viễn', caption: 'Cảnh báo “Are you sure you want to permanently delete this file?” đối với DiChuyen.txt.' },
      ],
    },
    {
      num: 12,
      phase: 'cleanup',
      title: 'Khôi phục tệp từ Thùng rác (Recycle Bin)',
      desc: 'Mở biểu tượng Recycle Bin trên màn hình nền, nhấp chuột phải vào GhiChuQuanTrong.txt → chọn Restore để đưa tệp về đúng thư mục TaiLieu.',
      images: [
        { src: './upload/bai-01/b01-step12a-recycle-bin-icon.png', title: 'Bước 12a — Biểu tượng Recycle Bin', caption: 'Mở Thùng rác trên desktop Windows.' },
        { src: './upload/bai-01/b01-step12b-restore-menu.png', title: 'Bước 12b — Chọn Restore trong Recycle Bin', caption: 'Menu ngữ cảnh khôi phục tệp GhiChuQuanTrong.txt về D:\\ThucHanh_DaoTranViThao\\TaiLieu.' },
        { src: './upload/bai-01/b01-step12c-restored-result.png', title: 'Bước 12c — Tệp đã quay lại thư mục TaiLieu', caption: 'Xác nhận GhiChuQuanTrong.txt được khôi phục nguyên vẹn.' },
      ],
    },
  ],
};

// =====================================================================
// BÀI 02 — TÌM KIẾM VÀ ĐÁNH GIÁ THÔNG TIN HỌC THUẬT (14 NGUỒN HARVARD)
// =====================================================================
export const BAI_02 = {
  id: 'bai-02',
  pageId: 3,
  rubricRef: 'Bài 2 — Bài tập 2 của mục 2.4: Khai thác dữ liệu và thông tin',
  title: 'Tìm kiếm và đánh giá thông tin học thuật',
  subtitle: 'Chủ đề: “Sự bùng nổ của các ứng dụng công nghệ tài chính (FinTech) và ảnh hưởng của chúng đến hành vi vay vốn của thế hệ trẻ tại Việt Nam trong bối cảnh chuyển đổi số.”',
  docUrl: './upload/docs/Bai-02_Tim-kiem-va-danh-gia-thong-tin-hoc-thuat.docx',
  scope: 'Phạm vi không gian: Việt Nam & khu vực Đông Nam Á | Khung thời gian công bố: 2022 – 2026.',
  objective: 'Xây dựng kỹ năng tìm kiếm tài liệu học thuật uy tín, trích dẫn đúng chuẩn Harvard và thẩm định độ tin cậy nguồn tin theo 6 tiêu chí khách quan.',
  requirement: 'Trình bày kết quả tìm kiếm học thuật và bảng đánh giá nguồn tin đã thực hiện (hơn 5 bài báo khoa học kết hợp đa dạng nguồn báo cáo, sách chuyên khảo và nguồn chính thống).',
  result: 'Tổng hợp đầy đủ 14 tài liệu tham khảo chuẩn Harvard (gồm 5 bài báo khoa học quốc tế/Scopus, báo cáo ADB, World Bank, Ngân hàng Nhà nước Việt Nam, McKinsey, EY, PwC, FinTech VN và sách chuyên khảo ĐHQGHN), đi kèm bảng thẩm định chi tiết 6 cột.',
  lesson: 'Để nghiên cứu chủ đề nhạy cảm như tín dụng số & hành vi vay vốn Gen Z, cần cân bằng giữa số liệu pháp lý vĩ mô (SBV, World Bank, ADB), khảo sát thị trường (McKinsey, EY, PwC) và bằng chứng thực nghiệm bình duyệt (Elsevier, Emerald, Scopus).',
  sourcePillars: [
    { title: 'CSDL học thuật', desc: 'Google Scholar, ScienceDirect, Thư viện ĐHQGHN' },
    { title: 'Tạp chí chuyên ngành', desc: 'JAFEB, VNU JEB, IJBM, Computers in Human Behavior, AEJ' },
    { title: 'Báo cáo quốc tế', desc: 'World Bank, ADB, IMF, McKinsey & NXB ĐHQGHN' },
    { title: 'Nguồn chính thống', desc: 'Báo cáo thường niên Ngân hàng Nhà nước VN (SBV)' },
    { title: 'Nguồn bên ngoài', desc: 'Hiệp hội FinTech VN, PwC Vietnam, Ernst & Young' },
  ],
  references: [
    { id: 1, category: 'report', categoryLabel: 'Báo cáo quốc tế', citation: 'Asian Development Bank - ADB (2025). Promoting sustainable digital finance and financial literacy in ASEAN. Manila: ADB Publications.', sourceName: 'Asian Development Bank Publications', author: 'Ban Phát triển Khu vực Tư nhân — Asian Development Bank (ADB)', method: 'Đánh giá chính sách vĩ mô, khung pháp lý và thực trạng tài chính số toàn khu vực.', academic: 'Báo cáo chiến lược khu vực châu Á công bố năm 2025, mang tính học thuật chính sách và tham khảo cao.', pros: 'Góc nhìn vĩ mô toàn diện, độ uy tín quốc tế chuẩn hóa.', cons: 'Ít dữ liệu vi mô đi sâu vào từng cá nhân nhỏ.', rating: 'Đáng tin cậy cao' },
    { id: 2, category: 'journal', categoryLabel: 'Bài báo khoa học', citation: 'Beck, R. and Huynh, Q.D. (2024). FinTech innovation and retail credit risk: A behavioral perspective. Journal of Financial Services Research, 65(2), pp. 115-138.', sourceName: 'ScienceDirect / Journal of Financial Services Research', author: 'Prof. Roland Beck & TS. Q.D. Huynh — Journal of Financial Services Research', method: 'Nghiên cứu thực nghiệm mô phỏng hành vi tín dụng dựa trên dữ liệu lớn (Big Data) của khách hàng.', academic: '42 trích dẫn học thuật; xuất bản năm 2024 trên tạp chí chuyên ngành uy tín.', pros: 'Đóng góp lý luận sâu sắc về tài chính hành vi và rủi ro tín dụng.', cons: 'Mô hình toán học khá phức tạp đối với người đọc phổ thông.', rating: 'Đáng tin cậy cao' },
    { id: 3, category: 'journal', categoryLabel: 'Bài báo khoa học', citation: 'Chen, Y. and Zhang, Z. (2023). Psychological factors influencing online borrowing intentions among young adults. Computers in Human Behavior, 145, p.107750.', sourceName: 'ScienceDirect / Computers in Human Behavior', author: 'Prof. Yu Chen & Dr. Z. Zhang — Computers in Human Behavior (Elsevier)', method: 'Thực nghiệm tâm lý học hành vi; thiết kế bảng hỏi đo lường yếu tố tâm lý tác động đến quyết định vay trực tuyến.', academic: '85 trích dẫn quốc tế; xuất bản năm 2023 trên nhà xuất bản Elsevier danh tiếng.', pros: 'Đi sâu phân tích yếu tố tâm lý cốt lõi thúc đẩy giới trẻ vay tiền.', cons: 'Bối cảnh nghiên cứu nước ngoài cần hiệu chỉnh khi áp dụng vào thị trường Việt Nam.', rating: 'Đáng tin cậy cao' },
    { id: 4, category: 'industry', categoryLabel: 'Nguồn mở chuyên khảo', citation: 'Ernst & Young - EY (2024). Southeast Asia fintech pulse: Navigating digital lending and consumer credit risks. Singapore: EY Global.', sourceName: 'EY Global Research', author: 'Khối Nghiên cứu Tài chính — Ernst & Young Global (EY)', method: 'Khảo sát xu hướng thị trường, phân tích dữ liệu thực tế về rủi ro tín dụng tiêu dùng số.', academic: 'Báo cáo thị trường chuyên sâu công bố năm 2024 bởi hãng kiểm toán & tư vấn toàn cầu.', pros: 'Dữ liệu kiểm toán và phân tích thực trạng thị trường sắc bén.', cons: 'Mang định hướng thương mại và tư vấn doanh nghiệp là chính.', rating: 'Đáng tin cậy cao' },
    { id: 5, category: 'industry', categoryLabel: 'Nguồn mở chuyên ngành', citation: 'FinTech Vietnam Association (2025). Whitepaper on digital lending market trends and risk management in Vietnam. Ho Chi Minh City: FinTech VN.', sourceName: 'FinTech Vietnam Portal', author: 'Hội đồng Chuyên môn — Hiệp hội FinTech Việt Nam (FinTech VN)', method: 'Tổng hợp báo cáo từ các doanh nghiệp thành viên, thống kê quy mô thị trường ví và cho vay số.', academic: 'Tài liệu Bạch thư chuyên ngành phát hành năm 2025, phản ánh sát bức tranh ngành.', pros: 'Cập nhật sát sao các số liệu kinh doanh thực tế của các startup FinTech tại Việt Nam.', cons: 'Góc nhìn có thể mang tính chủ quan từ phía doanh nghiệp cung cấp dịch vụ.', rating: 'Đáng tin cậy cao' },
    { id: 6, category: 'journal', categoryLabel: 'Bài báo khoa học', citation: 'Hoang, M.D. and Nguyen, K.C. (2024). Assessing financial literacy and digital borrowing risks among Vietnamese youth. Asian Economic Journal, 38(1), pp. 85-104.', sourceName: 'Wiley Online Library / Asian Economic Journal', author: 'TS. Hoàng Minh D. & ThS. Nguyễn Khánh C. — Asian Economic Journal', method: 'Định lượng đo lường mối tương quan giữa mức độ hiểu biết tài chính và rủi ro vay số của giới trẻ.', academic: '22 trích dẫn học thuật; xuất bản năm 2024 trên tạp chí kinh tế châu Á uy tín.', pros: 'Làm rõ vai trò thiết yếu của giáo dục tài chính đối với thế hệ trẻ.', cons: 'Phạm vi khảo sát chủ yếu tập trung tại các khu vực đô thị lớn.', rating: 'Đáng tin cậy cao' },
    { id: 7, category: 'journal', categoryLabel: 'Bài báo khoa học', citation: "Le, V.A. (2025). The rise of digital credit and its impacts on young consumers' financial behavior in Vietnam. VNU Journal of Economics and Business, 41(3), pp. 12-25.", sourceName: 'Tạp chí Khoa học ĐHQGHN: Kinh tế và Kinh doanh', author: 'TS. Lê Văn A. — VNU Journal of Economics and Business (ĐHQGHN)', method: 'Hỗn hợp: Thống kê số liệu vĩ mô kết hợp phỏng vấn sâu 50 chuyên gia tài chính hàng đầu.', academic: '14 trích dẫn học thuật; xuất bản năm 2025 (cập nhật cao từ CSDL ĐHQGHN).', pros: 'Bám sát thực tiễn thị trường tài chính và hành vi tiêu dùng tại Việt Nam.', cons: 'Cỡ mẫu nghiên cứu định tính còn nhỏ.', rating: 'Đáng tin cậy' },
    { id: 8, category: 'industry', categoryLabel: 'Nguồn mở chuyên khảo', citation: 'McKinsey & Company (2024). Southeast Asia consumer digital banking report: Understanding the next-generation borrower. Singapore: McKinsey Publishing.', sourceName: 'McKinsey Insights', author: 'Khối Nghiên cứu Chiến lược — McKinsey Research', method: 'Nghiên cứu thị trường độc lập, khảo sát diện rộng trên 10.000 khách hàng Đông Nam Á.', academic: 'Được trích dẫn rộng rãi bởi các định chế tài chính lớn trong các năm 2024–2025.', pros: 'Số liệu thị trường sắc bén, nắm bắt đúng tâm lý người vay thế hệ mới.', cons: 'Phục vụ định hướng chiến lược thương mại là chính.', rating: 'Đáng tin cậy' },
    { id: 9, category: 'journal', categoryLabel: 'Bài báo khoa học', citation: 'Nguyen, H.T. and Tran, M.Q. (2024). Determinants of FinTech adoption and digital lending among Gen Z in emerging markets. Journal of Asian Finance, Economics and Business, 11(2), pp. 33-48.', sourceName: 'KODISA / JAFEB', author: 'PGS.TS Nguyễn H.T. & Trần M.Q. — Journal of Asian Finance, Economics and Business (Scopus)', method: 'Định lượng: Khảo sát 800 sinh viên, chạy mô hình hồi quy Logit đánh giá nhân tố ảnh hưởng.', academic: '28 trích dẫn học thuật; xuất bản năm 2024 trên tạp chí đạt chuẩn Scopus.', pros: 'Dữ liệu thực nghiệm phong phú, mô hình thống kê định lượng chuẩn xác.', cons: 'Phạm vi chỉ tập trung tại các đô thị lớn.', rating: 'Đáng tin cậy cao' },
    { id: 10, category: 'report', categoryLabel: 'Sách chuyên khảo', citation: 'Phạm, N.S. (2024). Tài chính hành vi và quyết định tiêu dùng của giới trẻ trong kỷ nguyên số. Hà Nội: Nhà xuất bản Đại học Quốc gia Hà Nội.', sourceName: 'Trung tâm Thông tin - Thư viện ĐHQGHN', author: 'PGS.TS Phạm Ngọc S. — Nhà xuất bản Đại học Quốc gia Hà Nội', method: 'Tổng hợp lý thuyết chuyên khảo, kết hợp phân tích các case study thực tế tại Việt Nam.', academic: 'Tài liệu tham khảo chính thống cấp đại học năm 2024, ngôn ngữ học thuật chuẩn mực.', pros: 'Ngôn ngữ học thuật chuẩn mực, bám sát khung chương trình đào tạo.', cons: 'Độ trễ cập nhật thông tin theo thời gian thực.', rating: 'Đáng tin cậy' },
    { id: 11, category: 'industry', categoryLabel: 'Nguồn mở chuyên khảo', citation: 'PwC Vietnam (2024). Voice of the consumer survey: Digital banking and alternative finance trends in Vietnam. Hanoi: PwC Publications.', sourceName: 'PwC Vietnam Reports', author: 'Khối Nghiên cứu Thị trường — PwC Vietnam Publications', method: 'Khảo sát xã hội học diện rộng về hành vi người tiêu dùng ngân hàng số và tài chính thay thế.', academic: 'Báo cáo khảo sát chuyên sâu công bố năm 2024 bởi mạng lưới kiểm toán PwC toàn cầu.', pros: 'Khảo sát thực tế diện rộng, phản ánh đúng bức tranh người tiêu dùng Việt.', cons: 'Tập trung chủ yếu vào phân khúc khách hàng đã tiếp cận công nghệ sẵn.', rating: 'Đáng tin cậy' },
    { id: 12, category: 'official', categoryLabel: 'Nguồn mở chính thống', citation: 'State Bank of Vietnam - SBV (2024). Annual report on fintech development and non-cash payment trends in Vietnam. Hanoi: SBV Publishing.', sourceName: 'Cổng thông tin điện tử Ngân hàng Nhà nước Việt Nam', author: 'Vụ Thanh toán & Vụ Chiến lược — Ngân hàng Nhà nước Việt Nam (SBV)', method: 'Báo cáo thống kê nhà nước, tổng hợp số liệu trực tiếp từ các tổ chức tín dụng và trung gian thanh toán.', academic: 'Văn bản pháp lý và báo cáo thường niên chính thống năm 2024 do cơ quan quản lý ban hành.', pros: 'Tính chính xác, chính thống và pháp lý tuyệt đối tại thị trường Việt Nam.', cons: 'Ít phân tích sâu về khía cạnh tâm lý hành vi cá nhân.', rating: 'Đáng tin cậy cao' },
    { id: 13, category: 'journal', categoryLabel: 'Bài báo khoa học', citation: 'Tran, A.V. and Hoang, L.P. (2025). Evaluating peer-to-peer lending adoption and over-indebtedness among university students. International Journal of Bank Marketing, 43(2), pp. 210-228.', sourceName: 'Emerald Insight / International Journal of Bank Marketing', author: 'TS. Trần Anh V. & TS. Hoàng L.P. — International Journal of Bank Marketing (Emerald)', method: 'Định tính kết hợp định lượng: Khảo sát sinh viên đại học vướng vào bẫy nợ P2P Lending.', academic: '15 trích dẫn; xuất bản năm 2025 trên nhà xuất bản Emerald (rất mới).', pros: 'Cảnh báo trực diện và sâu sắc hệ lụy thực tế của tín dụng đen núp bóng FinTech.', cons: 'Khó tiếp cận nguồn mẫu sinh viên giấu thông tin nợ quá hạn.', rating: 'Đáng tin cậy cao' },
    { id: 14, category: 'report', categoryLabel: 'Báo cáo quốc tế', citation: 'World Bank (2023). Digital financial inclusion and consumer protection in Southeast Asia. Washington, DC: World Bank Group.', sourceName: 'World Bank Open Knowledge Repository', author: 'Ban Chuyên gia Tài chính Số — World Bank Group', method: 'Tổng hợp dữ liệu vĩ mô toàn khu vực, phân tích chính sách và đánh giá rủi ro hệ thống.', academic: 'Hàng trăm trích dẫn toàn cầu; công bố năm 2023 bởi Nhóm Ngân hàng Thế giới.', pros: 'Độ uy tín tuyệt đối, dữ liệu chuẩn hóa quy mô quốc tế.', cons: 'Mang tầm nhìn chiến lược vĩ mô, ít chi tiết vi mô cho từng cá nhân.', rating: 'Đáng tin cậy' },
  ],
};

// =====================================================================
// BÀI 03 — PHÁT TRIỂN KỸ NĂNG VIẾT PROMPT TRONG HỌC TẬP (3 TÁC VỤ, 9 ẢNH)
// =====================================================================
export const BAI_03 = {
  id: 'bai-03',
  pageId: 4,
  rubricRef: 'Bài 3 — Bài tập 2 của mục 3.4: Tổng quan về trí tuệ nhân tạo',
  title: 'Phát triển kỹ năng viết Prompt trong học tập',
  subtitle: 'Báo cáo thực nghiệm so sánh 3 cấp độ Prompt (Cơ bản → Cải tiến → Nâng cao) gắn liền với môn Kinh tế vi mô.',
  docUrl: './upload/docs/Bai-03_Viet-Prompt-hieu-qua.docx',
  objective: 'Làm chủ các kỹ thuật viết câu lệnh nâng cao (Role Prompting, Chain-of-Thought, Few-shot Examples) nhằm tối ưu hóa chất lượng hỗ trợ học tập của AI.',
  requirement: 'Trình bày sự so sánh giữa Prompt ban đầu và Prompt cải tiến/nâng cao cùng ảnh chụp kết quả đầu ra thực tế từ AI.',
  result: 'Thực nghiệm thành công 3 tác vụ Kinh tế vi mô (9 phiên bản Prompt + 9 ảnh chụp kết quả AI), rút ra bảng so sánh và 4 nguyên tắc vàng SCOPE/CLEAR.',
  lesson: 'Chất lượng câu trả lời của AI phụ thuộc trực tiếp vào độ rõ ràng của vai trò, ngữ cảnh người học, cấu trúc đầu ra và ví dụ mẫu tham chiếu.',
  tasks: [
    {
      id: 'task-1',
      tabLabel: 'Tác vụ 1: Tóm tắt học thuật',
      topic: 'Độ co giãn của cầu theo giá (Price Elasticity of Demand – PED)',
      challenge: 'Các tài liệu lý thuyết kinh tế thường dài, dày đặc thuật ngữ chuyên ngành (thặng dư tiêu dùng, độ co giãn của cầu). Thách thức là AI hay tóm tắt lan man, bỏ sót công thức hoặc luận điểm cốt lõi.',
      levels: [
        {
          tier: 'basic',
          label: 'Prompt Cơ bản',
          technique: 'Zero-shot thô',
          prompt: '"Tóm tắt hộ tôi bài viết về độ co giãn của cầu theo giá."',
          img: './upload/bai-03/b03-t1-basic.png',
          imgTitle: 'Tác vụ 1 — Kết quả Prompt cơ bản',
          imgCaption: 'AI trả lời khái quát chung chung, thiếu công thức và trọng tâm ôn thi.',
        },
        {
          tier: 'improved',
          label: 'Prompt Cải tiến',
          technique: 'Giới hạn số ý & đối tượng',
          prompt: '"Hãy tóm tắt đoạn văn bản sau về độ co giãn của cầu theo giá thành 5 ý chính. Yêu cầu ngôn ngữ ngắn gọn, rõ ràng, phù hợp cho sinh viên năm nhất."',
          img: './upload/bai-03/b03-t1-improved.png',
          imgTitle: 'Tác vụ 1 — Kết quả Prompt cải tiến',
          imgCaption: 'Tập trung hơn vào 5 ý chính nhưng cấu trúc học thuật chưa thật chặt chẽ.',
        },
        {
          tier: 'advanced',
          label: 'Prompt Nâng cao',
          technique: 'Role Prompting & Cấu trúc',
          prompt: '"Bạn là một trợ lý học tập chuyên nghiệp môn Kinh tế vi mô. Hãy đọc đoạn tài liệu học thuật dưới đây và tóm tắt lại theo cấu trúc: (1) Định nghĩa cốt lõi, (2) Công thức tính toán (nếu có), và (3) 3 điểm mấu chốt sinh viên cần ghi nhớ để làm bài thi. Trình bày dưới dạng danh sách bullet point, dùng thuật ngữ chuẩn xác."',
          img: './upload/bai-03/b03-t1-advanced.png',
          imgTitle: 'Tác vụ 1 — Kết quả Prompt nâng cao',
          imgCaption: 'Phân tách mạch lạc định nghĩa cốt lõi, ký hiệu ED, thuật ngữ chuẩn dùng ngay để ôn thi.',
        },
      ],
    },
    {
      id: 'task-2',
      tabLabel: 'Tác vụ 2: Giải thích khái niệm',
      topic: 'Chi phí cơ hội & Đường giới hạn khả năng sản xuất (PPF)',
      challenge: 'Khái niệm mang tính trừu tượng cao, kết hợp giữa đồ họa và tư duy logic. AI thường giải thích khô khan, thiếu ví dụ thực tế gần gũi với sinh viên.',
      levels: [
        {
          tier: 'basic',
          label: 'Prompt Cơ bản',
          technique: 'Câu hỏi trực diện',
          prompt: '"Chi phí cơ hội là gì?"',
          img: './upload/bai-03/b03-t2-basic.png',
          imgTitle: 'Tác vụ 2 — Kết quả Prompt cơ bản',
          imgCaption: 'Định nghĩa chuẩn sách giáo khoa nhưng hơi khô và thiếu chiều sâu ứng dụng.',
        },
        {
          tier: 'improved',
          label: 'Prompt Cải tiến',
          technique: 'Bổ sung ví dụ sinh viên',
          prompt: '"Giải thích khái niệm \'Chi phí cơ hội\' trong kinh tế học. Hãy cho thêm một ví dụ thực tế dễ hiểu đối với đời sống sinh viên."',
          img: './upload/bai-03/b03-t2-improved.png',
          imgTitle: 'Tác vụ 2 — Kết quả Prompt cải tiến',
          imgCaption: 'Đã có mục ví dụ thực tế gần gũi với đời sống sinh viên đại học.',
        },
        {
          tier: 'advanced',
          label: 'Prompt Nâng cao',
          technique: 'Role Prompting + Chain-of-Thought (CoT)',
          prompt: '"Hãy đóng vai là một giảng viên kinh tế giàu kinh nghiệm đang giảng dạy cho sinh viên năm nhất. Hãy giải thích khái niệm \'Chi phí cơ hội\' theo các bước tư duy sau:\n• Bước 1: Định nghĩa bản chất kinh tế của khái niệm bằng ngôn từ gần gũi.\n• Bước 2: Phân tích tại sao mọi quyết định của con người đều phải đối mặt với chi phí cơ hội.\n• Bước 3: Đưa ra một ví dụ thực tế về việc phân bổ thời gian học tập và giải trí của sinh viên đại học để minh họa.\n• Bước 4: Tóm tắt 1 câu cốt lõi nhất để ghi nhớ."',
          img: './upload/bai-03/b03-t2-advanced.png',
          imgTitle: 'Tác vụ 2 — Kết quả Prompt nâng cao (CoT)',
          imgCaption: 'Văn phong giảng viên gần gũi, dẫn dắt rõ ràng qua đúng 4 bước tư duy.',
        },
      ],
    },
    {
      id: 'task-3',
      tabLabel: 'Tác vụ 3: Tạo câu hỏi ôn tập',
      topic: 'Cung – Cầu và Cân bằng thị trường',
      challenge: 'AI hay tạo câu hỏi trắc nghiệm quá dễ (chỉ dừng ở mức nhớ lại) thay vì câu hỏi tình huống đòi hỏi tư duy vận dụng và dịch chuyển đường cung – cầu.',
      levels: [
        {
          tier: 'basic',
          label: 'Prompt Cơ bản',
          technique: 'Yêu cầu chung',
          prompt: '"Tạo 5 câu hỏi trắc nghiệm về Cung - Cầu."',
          img: './upload/bai-03/b03-t3-basic.png',
          imgTitle: 'Tác vụ 3 — Kết quả Prompt cơ bản',
          imgCaption: 'Câu hỏi nhận biết đơn giản (ceteris paribus khi giá tăng thì lượng cầu thay đổi thế nào).',
        },
        {
          tier: 'improved',
          label: 'Prompt Cải tiến',
          technique: 'Yêu cầu đáp án & giải thích',
          prompt: '"Tạo 5 câu hỏi trắc nghiệm về chủ đề Cân bằng thị trường (Cung - Cầu), có kèm theo đáp án và giải thích ngắn gọn cho từng câu."',
          img: './upload/bai-03/b03-t3-improved.png',
          imgTitle: 'Tác vụ 3 — Kết quả Prompt cải tiến',
          imgCaption: 'Đầy đủ cấu trúc câu hỏi – đáp án – giải thích nhưng độ khó vẫn ở mức cơ bản.',
        },
        {
          tier: 'advanced',
          label: 'Prompt Nâng cao',
          technique: 'Few-shot Examples + Role Prompting',
          prompt: '"Bạn là một chuyên gia khảo thí môn Kinh tế. Hãy thiết kế cho tôi 3 câu hỏi trắc nghiệm khách quan (có 4 lựa chọn A, B, C, D) mức độ vận dụng (tính toán sự dịch chuyển của đường cung và cầu) về chủ đề \'Cân bằng thị trường\'. Dưới đây là ví dụ về định dạng câu hỏi mong muốn:\n- Câu hỏi: Khi thu nhập của người tiêu dùng tăng lên (giả định hàng hóa là thông thường) đồng thời chi phí sản xuất giảm, điều gì xảy ra với giá và lượng cân bằng?\n- Đáp án đúng: Lượng cân bằng tăng, còn giá chưa xác định chắc chắn.\n- Giải thích: ...\nHãy tạo các câu hỏi mới theo đúng chuẩn mẫu trên, đảm bảo có độ khó cao hơn mức nhận biết thông thường."',
          img: './upload/bai-03/b03-t3-advanced.png',
          imgTitle: 'Tác vụ 3 — Kết quả Prompt nâng cao (Few-shot)',
          imgCaption: 'Câu hỏi vận dụng cao dịch chuyển đồng thời ngược chiều (Cầu giảm, Cung tăng) kèm điều kiện biên.',
        },
      ],
    },
  ],
  comparisonRows: [
    ['Độ chính xác & Bám sát', 'Khái quát chung chung, hay bị lan man ngoài lề.', 'Đã tập trung hơn nhưng cấu trúc trả về còn rời rạc.', 'Cực kỳ chính xác, phân tách rõ các phần theo yêu cầu.'],
    ['Giá trị ứng dụng học tập', 'Thấp, khó dùng trực tiếp để ôn thi.', 'Trung bình, cần người học tự chắt lọc lại.', 'Rất cao, sẵn sàng dùng làm tài liệu ghi chú hoặc ôn tập.'],
    ['Kỹ thuật AI được kích hoạt', 'Không có (Zero-shot thô).', 'Có giới hạn số lượng và hình thức.', 'Kích hoạt tối ưu Role, CoT (chuỗi tư duy) và Few-shot.'],
  ],
  whyBetter: [
    { name: 'Role Prompting', desc: 'Thiết lập đúng "persona" (chuyên gia/giảng viên), giúp AI điều chỉnh văn phong học thuật chuẩn xác thay vì diễn đạt dân dã, hời hợt.' },
    { name: 'Chain-of-Thought (CoT)', desc: 'Buộc AI bóc tách theo từng lớp logic (định nghĩa → bản chất → ví dụ → tổng kết), giảm hẳn tình trạng trả lời "nhảy cóc" hoặc ảo giác thông tin.' },
    { name: 'Few-shot Examples', desc: 'Đóng vai trò như khuôn mẫu định hình, giúp AI bắt trúng cấu trúc, độ khó và phong cách câu hỏi mà không cần giải thích dài dòng.' },
  ],
  goldenRules: [
    { num: 1, title: 'Xác định rõ vai trò (Role)', desc: 'Luôn mở đầu bằng việc giao vị thế cho AI (vd: "Bạn là chuyên gia kinh tế...").' },
    { num: 2, title: 'Cung cấp ngữ cảnh (Context)', desc: 'Nêu rõ đối tượng người học và mục đích sử dụng (ôn thi, báo cáo, thuyết trình).' },
    { num: 3, title: 'Quy định cấu trúc (Format)', desc: 'Yêu cầu cụ thể định dạng đầu ra (bảng, danh sách bullet, số bước, độ dài).' },
    { num: 4, title: 'Đưa mẫu tham chiếu (Few-shot)', desc: 'Cung cấp ít nhất 1 ví dụ mẫu khi cần kết quả tuân thủ khuôn mẫu khắt khe.' },
  ],
};

// =====================================================================
// BÀI 04 — CÔNG CỤ HỢP TÁC TRỰC TUYẾN CHO DỰ ÁN NHÓM (4 CÔNG CỤ, 11 ẢNH)
// =====================================================================
export const BAI_04 = {
  id: 'bai-04',
  pageId: 5,
  rubricRef: 'Bài 4 — Bài tập 3 của mục 4.4: Giao tiếp và hợp tác trong môi trường số',
  title: 'Ứng dụng công cụ hợp tác trực tuyến trong dự án nhóm',
  subtitle: 'Đề tài nhóm: “Xây dựng kế hoạch quản lý tài chính cá nhân và tối ưu chi tiêu cho sinh viên năm nhất UEB” (04 thành viên • 01 tuần).',
  docUrl: './upload/docs/Bai-04_Cong-cu-hop-tac-truc-tuyen.docx',
  role: 'Điều phối tiến độ & Phụ trách phân tích dữ liệu ngân sách (04 nhóm nhiệm vụ xuyên suốt).',
  objective: 'Thiết lập và vận hành đồng bộ hệ sinh thái 04 công cụ hợp tác số giúp nhóm minh bạch tiến độ, kiểm soát phiên bản tài liệu và giao tiếp hiệu quả.',
  requirement: 'Trình bày minh chứng về việc sử dụng công cụ quản lý dự án nhóm và cách thức phối hợp trực tuyến.',
  result: 'Hoàn thành 100% thẻ tác vụ đúng hạn; biên soạn toàn bộ Chương 2 (1.200 từ) trên Google Docs; xây dựng cây thư mục 3 cấp trên Drive; giảm khoảng 40% thời gian tổng hợp & rà soát tài liệu.',
  lesson: 'Ba bài học cốt lõi: (1) Kỷ luật quy chuẩn ngay từ đầu; (2) Tư duy hợp tác chủ động, minh bạch; (3) Năng lực thích ứng môi trường số hiện đại ngành Tài chính – Ngân hàng.',
  tools: [
    {
      id: 'trello',
      name: 'Trello',
      role: 'Quản lý dự án',
      setup: 'Bảng Kanban 4 cột (Backlog, To-Do, In Progress, Done), 4 nhãn màu ưu tiên & gắn 100% deadline.',
      integration: 'Tích hợp Power-Up Google Drive đính kèm tệp trực tiếp vào từng thẻ.',
    },
    {
      id: 'docs',
      name: 'Google Docs',
      role: 'Soạn thảo cộng tác',
      setup: 'Hệ thống Heading tự động chia vùng theo thành viên, bật chế độ Suggesting kiểm soát chỉnh sửa.',
      integration: 'Nhúng trực tiếp link Docs vào thẻ Trello và ghim đầu nhóm Zalo.',
    },
    {
      id: 'drive',
      name: 'Google Drive',
      role: 'Lưu trữ & Chia sẻ',
      setup: 'Cây thư mục 3 cấp logic; đặt tên 100% theo mẫu [MaNhom]_[TenTaiLieu]_[HoTenVietTat]_[NgayThang]; phân quyền View/Edit.',
      integration: 'Đồng bộ tệp đầu ra tự động lên bảng Trello và chia sẻ qua nhóm email.',
    },
    {
      id: 'zalo',
      name: 'Zalo',
      role: 'Giao tiếp nhóm',
      setup: 'Nhóm "Nhóm Bài Tập CNS ĐHQG", dùng nhắc hẹn, bình chọn và 15 lượt tương tác điều phối trong tuần.',
      integration: 'Zalo To-Do & Nhắc hẹn đồng bộ mốc deadline Trello, ghim đường link tổng hợp từ Drive.',
    },
  ],
  evidence: [
    { src: './upload/bai-04/b04-fig01a-trello-profile.png', tool: 'trello', fig: 'Hình 1a', title: 'Hồ sơ cá nhân & bảng Trello nhóm', caption: 'Tài khoản Đào Trần Vi Thảo (daotranvithao@gmail.com) và bảng Kanban 4 cột.' },
    { src: './upload/bai-04/b04-fig01b-trello-powerups.png', tool: 'trello', fig: 'Hình 1b', title: 'Tích hợp Power-Up Google Drive & Slack', caption: 'Không gian làm việc Trello bật Power-Ups liên kết trực tiếp kho lưu trữ Drive.' },
    { src: './upload/bai-04/b04-fig02-trello-tasks.png', tool: 'trello', fig: 'Hình 2', title: 'Danh sách nhiệm vụ & Due Date trên Trello', caption: '100% thẻ tác vụ có mô tả chi tiết, nhãn ưu tiên và hạn hoàn thành cụ thể.' },
    { src: './upload/bai-04/b04-fig03-gdocs-headings.png', tool: 'docs', fig: 'Hình 3', title: 'Hệ thống Headings chia vùng tài liệu', caption: 'Mục lục tự động phân tách rõ ràng từng chương và bảng số liệu cho mỗi thành viên.' },
    { src: './upload/bai-04/b04-fig04-gdocs-chapter2.png', tool: 'docs', fig: 'Hình 4', title: 'Đóng góp nội dung Chương 2 trên Docs', caption: 'Phần biên soạn thực trạng chi tiêu và mô hình phân bổ ngân sách 50/30/20 (1.200 từ).' },
    { src: './upload/bai-04/b04-fig05-gdocs-comments.png', tool: 'docs', fig: 'Hình 5', title: 'Phản biện qua Comment & Suggesting', caption: 'Góp ý chuẩn hóa thuật ngữ ngành Tài chính – Ngân hàng (vd: “quản trị rủi ro thanh khoản cá nhân”).' },
    { src: './upload/bai-04/b04-fig06-zalo-reminder.png', tool: 'zalo', fig: 'Hình 6', title: 'Tạo nhắc hẹn họp nhóm trên Zalo', caption: 'Nhắc hẹn lịch họp nhanh (Daily Stand-up) để đồng bộ tiến độ.' },
    { src: './upload/bai-04/b04-fig07-zalo-chat.jpg', tool: 'zalo', fig: 'Hình 7', title: 'Trao đổi, rà soát nội dung trên Zalo', caption: 'Nhật ký gửi link Google Docs nhờ thành viên phản hồi và điều phối kịp thời.' },
    { src: './upload/bai-04/b04-fig08-gdrive-subfolder.png', tool: 'drive', fig: 'Hình 8', title: 'Thư mục cấp 3: 02.2_PhanTich_DaoTranViThao', caption: 'Tệp bảng phân bổ N04_BangPhanBo503020 tuân thủ đúng quy chuẩn đặt tên.' },
    { src: './upload/bai-04/b04-fig09-gdrive-root-tree.png', tool: 'drive', fig: 'Hình 9', title: 'Cây thư mục 3 cấp trên Google Drive', caption: '4 thư mục chức năng: 01_QuanLy_KeHoach, 02_DuLieu_KhaoSat, 03_NoiDung_BaoCao, 04_SanPham_HoanThien.' },
    { src: './upload/bai-04/b04-fig10-gdrive-permissions.png', tool: 'drive', fig: 'Hình 10', title: 'Thiết lập phân quyền truy cập chi tiết', caption: 'Cấu hình quyền Người xem / Người nhận xét / Người chỉnh sửa theo vai trò.' },
  ],
  challenges: [
    {
      num: '01',
      title: 'Chậm cập nhật thẻ Trello trong 2 ngày đầu',
      cause: 'Thành viên chưa quen bảng Kanban, thường trao đổi qua Zalo mà quên kéo thẻ từ To-Do sang In Progress.',
      solution: 'Gửi hướng dẫn nhanh 3 bước kèm ảnh minh họa, giao việc song song trên Zalo To-Do và đặt nhắc hẹn điểm danh 21h00 hằng tối. Từ Ngày 3, 100% thành viên cập nhật đều đặn.',
    },
    {
      num: '02',
      title: 'Xung đột định dạng khi cùng sửa Google Docs',
      cause: 'Tối Ngày 4 có 3 thành viên cùng sửa phần mở đầu và bảng số liệu làm xô lệch bố cục.',
      solution: 'Dùng Version History khôi phục bản chuẩn trước đó 15 phút, thiết lập Heading phân ranh giới theo tên thành viên và quy định chỉ dùng Suggesting khi sửa bài người khác.',
    },
    {
      num: '03',
      title: 'Trôi đường link tài liệu trên nhóm chat Zalo',
      cause: 'Thảo luận sôi nổi khiến link khảo sát, Trello và tài liệu bị đẩy lên trên, tốn thời gian tìm lại.',
      solution: 'Tạo tệp mục lục tổng hợp N04_DanhMucLinkDuAn_ThaoDTV ở thư mục gốc Drive và Ghim tin nhắn (Pin) chứa trọn bộ đường dẫn lên đầu nhóm Zalo.',
    },
  ],
  lessons: [
    { title: 'Kỷ luật quy chuẩn', desc: 'Thiết lập quy tắc đặt tên tệp, cấu trúc thư mục và phân quyền ngay từ đầu giúp mọi dự án dữ liệu trơn tru.' },
    { title: 'Tư duy hợp tác chủ động', desc: 'Công cụ số phát huy tối đa sức mạnh khi đi kèm thói quen giao tiếp rõ ràng, minh bạch và hỗ trợ đồng đội kịp thời.' },
    { title: 'Thích ứng môi trường số', desc: 'Hệ sinh thái Trello – Google Workspace – Zalo là hành trang thiết yếu cho môi trường làm việc ngành Tài chính hiện đại.' },
  ],
};

// =====================================================================
// BÀI 05 — SÁNG TẠO NỘI DUNG VỚI AI TẠO SINH (INFOGRAPHIC V3 + 5 ẢNH QUY TRÌNH)
// =====================================================================
export const BAI_05 = {
  id: 'bai-05',
  pageId: 6,
  rubricRef: 'Bài 5 — Bài tập 2 của mục 5.4: Sáng tạo nội dung số',
  title: 'Sáng tạo nội dung với AI tạo sinh',
  subtitle: 'Sản phẩm: Chuỗi Infographic “Cẩm nang Phòng tránh Lừa đảo Tài chính Số & Bảo vệ Tài khoản Ngân hàng cho Sinh viên”.',
  docUrl: './upload/docs/Bai-05_Sang-tao-noi-dung-voi-AI-tao-sinh.docx',
  objective: 'Phối hợp nhiều công cụ AI tạo sinh (văn bản, hình ảnh, thiết kế) nhưng vẫn giữ vai trò trung tâm định hướng, kiểm chứng nghiệp vụ và đạo đức nghề nghiệp của sinh viên TCNH.',
  requirement: 'Trưng bày sản phẩm nội dung số hoàn thiện được hỗ trợ bởi AI, kèm nhật ký quy trình thực hiện và đánh giá vai trò của AI.',
  result: 'Xuất bản thành công Infographic hoàn chỉnh phiên bản V3 (“LÁ CHẮN TÀI CHÍNH SỐ CHO SINH VIÊN”) tỷ lệ 1080×1920px với tỷ trọng minh bạch: 62% sáng tạo & thẩm định cá nhân | 38% AI tạo sinh.',
  lesson: 'AI rút ngắn thời gian tạo bản nháp thô từ ~70% xuống dưới 25%, chuyển vai trò sinh viên từ "thợ thủ công" thành "giám đốc sáng tạo & chuyên gia thẩm định".',
  contribution: [
    { label: 'Đóng góp cá nhân & Chuyên môn TCNH', percent: 62, color: '#D7595D', note: 'Nghiệp vụ QĐ 2345, cơ chế OTP, sửa lỗi AI, hoàn thiện thiết kế' },
    { label: 'AI tạo văn bản (Gemini & ChatGPT)', percent: 15, color: '#5E95C8', note: 'Phân rã khung 3 tầng, tối ưu câu chữ <15 từ/ý' },
    { label: 'AI tạo hình ảnh (DALL-E 3 & Midjourney)', percent: 13, color: '#E1A84B', note: 'Icon 3D isometric khiên bảo mật, thẻ & cảnh báo' },
    { label: 'AI hỗ trợ thiết kế (Canva AI)', percent: 10, color: '#8EA862', note: 'Gợi ý bố cục grid & cặp màu khởi đầu' },
  ],
  finalProduct: {
    src: './upload/bai-05/b05-final-infographic-v3.png',
    title: 'Sản phẩm hoàn chỉnh — Infographic V3: Lá Chắn Tài Chính Số Cho Sinh Viên',
    caption: 'Ấn phẩm giáo dục tài chính 3 tầng (Nhận diện bẫy → Quy tắc 3 KHÔNG → 3 bước xử lý khẩn cấp trong 5 phút đầu).',
  },
  layers: [
    {
      num: 'Tầng 1',
      title: '3 bẫy lừa đảo tài chính nhắm vào sinh viên',
      color: 'strawberry',
      points: [
        'Giả mạo thông báo ngân hàng / cập nhật sinh trắc học qua đường link lạ.',
        'Cài đặt ứng dụng chứa mã độc (file .APK) chiếm quyền điều khiển điện thoại.',
        'Tuyển cộng tác viên "việc nhẹ lương cao" / hoàn tiền dụ nộp tiền nhỏ rồi chiếm đoạt khoản lớn.',
      ],
    },
    {
      num: 'Tầng 2',
      title: 'Quy tắc “3 KHÔNG” bảo vệ tài khoản ngân hàng',
      color: 'mint',
      points: [
        'KHÔNG cung cấp mã OTP, mật khẩu Mobile Banking hoặc mã PIN cho bất kỳ ai.',
        'KHÔNG bấm đường link rút gọn qua SMS/Zalo lạ; chỉ cập nhật sinh trắc học trên app chính thức.',
        'KHÔNG cho mượn, thuê hoặc mua bán tài khoản ngân hàng.',
      ],
    },
    {
      num: 'Tầng 3',
      title: '3 bước xử lý khẩn cấp trong 5 phút đầu',
      color: 'sage',
      points: [
        'Bước 1: Khóa khẩn cấp thẻ / dịch vụ ngân hàng số ngay trên app hoặc hotline 24/7 chính thức.',
        'Bước 2: Tắt Wi-Fi/4G nếu lỡ cài app lạ và đổi mật khẩu trên thiết bị sạch khác.',
        'Bước 3: Chụp màn hình bằng chứng giao dịch, tin nhắn và trình báo Công an gần nhất.',
      ],
    },
  ],
  processGallery: [
    { src: './upload/bai-05/b05-fig01-chatgpt-v1.png', step: 'Hình 1', title: 'Prompt V1 trên ChatGPT', caption: 'Bản nháp đầu quá dài (>450 từ), văn phong hành chính khô khan.' },
    { src: './upload/bai-05/b05-fig02-gemini-v2.png', step: 'Hình 2', title: 'Prompt V2 trên Google Gemini', caption: 'Đóng vai chuyên viên quản trị rủi ro ngân hàng bán lẻ, cô đọng đúng 3 tầng.' },
    { src: './upload/bai-05/b05-fig03-dalle3.png', step: 'Hình 3', title: 'Minh họa 3D từ DALL-E 3', caption: 'Smartphone hiển thị khiên bảo mật & thẻ ngân hàng phong cách isometric.' },
    { src: './upload/bai-05/b05-fig04-midjourney.png', step: 'Hình 4', title: 'Bộ icon từ Midjourney', caption: 'Xuất hiện lỗi chữ giả tiếng Anh (https://secure-bank.com) cần xử lý thủ công.' },
    { src: './upload/bai-05/b05-fig05-canva-ai.png', step: 'Hình 5', title: 'Thiết kế & tinh chỉnh Canva AI', caption: 'Đổi sang bảng màu Navy (#0F2C59) – Teal (#006666) – Cam (#E05A47) & tối ưu khoảng trắng.' },
  ],
  versions: [
    { ver: 'V1 (Bản nháp thô)', desc: 'Văn bản 450 từ ChatGPT ghép vào mẫu poster mặc định Canva.', issue: 'Quá nhiều chữ, thiếu thuật ngữ chuẩn, icon lệch tông.', action: 'Rút gọn 55% chữ; bổ sung quy định sinh trắc học & OTP.' },
    { ver: 'V2 (Tích hợp AI)', desc: 'Nội dung 3 tầng từ Gemini kết hợp hình 3D DALL-E 3.', issue: 'Hình AI còn lỗi chữ giả trên thẻ; tương phản chữ yếu.', action: 'Tách nền, xóa chi tiết lỗi; đổi sang Navy – Teal – Cam.' },
    { ver: 'V3 (Hoàn thiện)', desc: 'Infographic 3 tầng chuẩn tỷ lệ, phân cấp thị giác rõ ràng.', issue: 'Đạt chuẩn thẩm mỹ & độ chính xác chuyên ngành TCNH.', action: 'Xuất bản chính thức kèm phụ lục báo cáo (62% cá nhân).' },
  ],
  ethics: [
    { title: 'Kiểm chứng & chống sai lệch', desc: 'Mọi hướng dẫn khóa thẻ/bảo mật đều đối chiếu quy định Ngân hàng Nhà nước (QĐ 2345), không sao chép mù quáng đầu ra AI.' },
    { title: 'Minh bạch tỷ trọng AI', desc: 'Công khai rõ công cụ đã dùng và tỷ lệ đóng góp 62% cá nhân / 38% AI để bảo đảm liêm chính học thuật.' },
    { title: 'Bản quyền & quyền riêng tư', desc: 'Tránh tạo logo mô phỏng ngân hàng thương mại thật; không nhập dữ liệu tài khoản thật lên công cụ AI công cộng.' },
  ],
};

// =====================================================================
// BÀI 06 — SỬ DỤNG AI CÓ TRÁCH NHIỆM TRONG HỌC TẬP & NGHIÊN CỨU
// =====================================================================
export const BAI_06 = {
  id: 'bai-06',
  pageId: 7,
  rubricRef: 'Bài 6 — Bài tập 4 của mục 6.4: An toàn và liêm chính học thuật',
  title: 'AI trong đánh giá tín dụng ngân hàng',
  subtitle: 'Báo cáo học thuật: Minh bạch thuật toán, công bằng tài chính và trách nhiệm bảo vệ khách hàng (tham chiếu OECD & UNESCO).',
  docUrl: './upload/docs/Bai-06_Su-dung-AI-co-trach-nhiem.docx',
  objective: 'Xây dựng bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm trong học tập & nghiên cứu chuyên ngành Tài chính – Ngân hàng.',
  requirement: 'Trình bày bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm dựa trên các nghiên cứu, tình huống mô phỏng và kiểm chứng đã thực hiện.',
  result: 'Hoàn thiện ấn phẩm 9 trang kèm Infographic học thuật, phân tích 7 vấn đề đạo đức, 1 tình huống mô phỏng, bảng kiểm chứng AI, 5 Prompt có trách nhiệm và 8 nguyên tắc cốt lõi.',
  lesson: 'Độ chính xác của mô hình không thể thay thế khả năng giải trình, tính công bằng giữa các nhóm khách hàng và trách nhiệm của con người đối với quyết định cuối cùng.',
  gallery: [
    { src: './upload/bai-06/b06-academic-infographic.png', title: 'Infographic tổng hợp — Báo cáo học thuật AI × Tín dụng', caption: 'Tóm tắt trực quan toàn bộ 9 phần: 7 vấn đề đạo đức, tình huống mô phỏng, 5 prompt, 8 nguyên tắc và cam kết cá nhân.' },
    { src: './upload/bai-06/b06-cover-chart-color.png', title: 'Minh họa trang bìa — Biểu đồ nến tài chính (bản màu)', caption: 'Đồ họa ấn bản học thuật AI × Tín dụng năm 2026.' },
    { src: './upload/bai-06/b06-cover-chart-mono.png', title: 'Minh họa trang bìa — Biểu đồ nến tài chính (đơn sắc)', caption: 'Biểu đồ nhấn phụ bố cục editorial trong báo cáo gốc.' },
  ],
  eightPrinciples: [
    { num: 1, title: 'Bảo vệ dữ liệu cá nhân & tài chính', example: 'Không đưa hồ sơ khách hàng thật lên công cụ AI công cộng; chỉ dùng dữ liệu đã ẩn danh khi học tập.' },
    { num: 2, title: 'Kiểm chứng độ chính xác của dữ liệu & kết quả', example: 'Đối chiếu chỉ tiêu tài chính và kết luận của AI với sổ tay tín dụng và quy định nội bộ.' },
    { num: 3, title: 'Không để AI thay thế hoàn toàn phán đoán', example: 'Chuyên viên tín dụng vẫn phải xem xét bối cảnh và thông tin định tính trước khi quyết định.' },
    { num: 4, title: 'Đảm bảo công bằng trong đánh giá tín dụng', example: 'Theo dõi kết quả mô hình theo nhóm khách hàng để phát hiện dấu hiệu phân biệt đối xử.' },
    { num: 5, title: 'Yêu cầu khả năng giải thích kết quả quan trọng', example: 'Khi khách hàng bị từ chối, cần có cơ chế giải thích ở mức độ phù hợp theo quy định.' },
    { num: 6, title: 'Minh bạch việc sử dụng AI trong học tập', example: 'Ghi chú rõ phần phân tích nào có sự hỗ trợ của AI trong bài tập hoặc báo cáo.' },
    { num: 7, title: 'Tuân thủ pháp luật & chuẩn mực đạo đức', example: 'Tuân thủ quy định bảo vệ dữ liệu cá nhân và các chuẩn mực của ngành ngân hàng.' },
    { num: 8, title: 'Xác định rõ trách nhiệm của con người', example: 'Mọi quyết định cấp tín dụng đều thuộc trách nhiệm của cấp có thẩm quyền, không đổ lỗi cho AI.' },
  ],
  ethicalIssues: [
    ['Thiên kiến thuật toán', 'Dữ liệu huấn luyện phản ánh bất bình đẳng quá khứ', 'Bị từ chối hoặc đánh giá rủi ro cao thiếu công bằng', 'Rủi ro pháp lý, mất uy tín', 'Kiểm tra bias định kỳ, đa dạng hóa dữ liệu'],
    ['Thiếu minh bạch', 'Khách hàng không hiểu lý do bị từ chối', 'Mất quyền được giải thích & khiếu nại hiệu quả', 'Khó giải trình với cơ quan quản lý', 'Xây dựng cơ chế giải thích (explainability)'],
    ['Quyền riêng tư', 'Sử dụng dữ liệu ngoài mục đích đã thông báo', 'Rủi ro lộ thông tin cá nhân, mất kiểm soát dữ liệu', 'Vi phạm quy định bảo vệ dữ liệu', 'Tuân thủ nguyên tắc mục đích & đồng ý'],
    ['Sai lệch dữ liệu', 'Dữ liệu thiếu, lỗi thời hoặc không chính xác', 'Bị đánh giá sai năng lực trả nợ', 'Quyết định tín dụng kém chất lượng', 'Kiểm tra chất lượng dữ liệu đầu vào thường xuyên'],
    ['Trách nhiệm giải trình', 'Không rõ ai chịu trách nhiệm khi quyết định sai', 'Khó đòi hỏi bồi thường hoặc xem xét lại', 'Rủi ro pháp lý & quản trị', 'Xác định rõ vai trò con người ở quyết định cuối'],
    ['Phân biệt đối xử tài chính', 'Một số nhóm bị hạn chế tiếp cận tín dụng', 'Mất cơ hội vay vốn chính đáng', 'Ảnh hưởng mục tiêu tài chính toàn diện', 'Giám sát kết quả theo nhóm khách hàng'],
    ['Rủi ro an ninh mạng', 'Hệ thống AI và dữ liệu trở thành mục tiêu tấn công', 'Lộ thông tin tài chính nhạy cảm', 'Thiệt hại uy tín & chi phí khắc phục', 'Tăng cường bảo mật, kiểm soát truy cập'],
  ],
  verificationRows: [
    ['Phân tích yếu tố ảnh hưởng khả năng trả nợ từ dữ liệu giả định', 'Nhấn mạnh lịch sử tín dụng và tỷ lệ nợ/thu nhập', 'Có bỏ sót yếu tố ổn định thu nhập không?', 'AI có xu hướng chắc chắn khi dữ liệu còn hạn chế', 'Yêu cầu AI nêu rõ giả định và mức độ chắc chắn'],
    ['Giải thích mà không kết luận cho vay/từ chối', 'Vẫn đưa ra nhận định gần như kết luận', 'Mức độ khẳng định có phù hợp không?', 'Cần giảm ngôn ngữ tuyệt đối', 'Nhắc lại yêu cầu chỉ phân tích yếu tố, không quyết định'],
  ],
  responsiblePrompts: [
    {
      num: 1,
      title: 'Phân tích hồ sơ tín dụng',
      goal: 'Hiểu các yếu tố ảnh hưởng khả năng trả nợ mà không để AI quyết định thay.',
      prompt: 'Based on the following hypothetical credit data (no real personal information): [paste anonymised data]. Explain the key financial factors that may influence repayment capacity. Do not conclude whether the loan should be approved or rejected. Clearly state any assumptions and the limits of the analysis.',
      warning: 'AI không thay thế đánh giá chuyên môn; luôn kiểm chứng chỉ tiêu và ngữ cảnh.',
    },
    {
      num: 2,
      title: 'Nhận diện rủi ro tín dụng',
      goal: 'Phân loại dấu hiệu rủi ro có căn cứ.',
      prompt: 'From the hypothetical scenario below, identify potential credit risk indicators and explain the reasoning for each. Distinguish between strong indicators and weak or uncertain signals. Scenario: [describe].',
      warning: 'Không đưa dữ liệu khách hàng thật vào công cụ AI công cộng.',
    },
    {
      num: 3,
      title: 'Phát hiện thiên kiến thuật toán',
      goal: 'Rèn kỹ năng nhận diện rủi ro thiếu công bằng.',
      prompt: 'Evaluate the following hypothetical credit scoring approach for possible unfairness across customer groups. Identify which features or data patterns could lead to biased outcomes and suggest questions a risk officer should ask. Approach description: [describe].',
      warning: 'Kết quả chỉ mang tính gợi ý; cần đối chiếu khung quản trị rủi ro thực tế.',
    },
    {
      num: 4,
      title: 'Giải thích nghiệp vụ ngân hàng',
      goal: 'Làm rõ khái niệm chuyên môn bằng ngôn ngữ dễ hiểu.',
      prompt: 'Explain the following banking concepts in clear language with simple examples: non-performing loan, debt-service capacity, credit score, and credit risk provisioning. Indicate which points should be verified with official regulations or textbooks.',
      warning: 'Không coi giải thích của AI là nguồn pháp lý chính thức.',
    },
    {
      num: 5,
      title: 'Phản biện quyết định do AI hỗ trợ',
      goal: 'Luyện tư duy kiểm soát nội bộ.',
      prompt: 'Act as an internal control specialist. Review the following AI-supported credit assessment summary and ask critical questions about missing information, assumptions, and potential risks. Do not defend the original conclusion. Summary: [paste].',
      warning: 'AI có thể bỏ sót rủi ro thực tế; người học cần bổ sung góc nhìn nghiệp vụ.',
    },
  ],
  careerImpacts: [
    'Chuyên viên tín dụng: Sàng lọc sơ bộ tự động hóa một phần; trọng tâm chuyển sang đánh giá định tính, phỏng vấn và quyết định cuối cùng.',
    'Chuyên viên quản trị rủi ro: Tăng cường giám sát mô hình, kiểm tra thiên kiến và hiệu quả dự báo.',
    'Chuyên viên phân tích tài chính: Diễn giải kết quả AI và đưa ra khuyến nghị chiến lược.',
    'Nhân viên giao dịch: Nâng cao kỹ năng tư vấn & xử lý tình huống phức tạp.',
    'Chuyên viên kiểm soát nội bộ: Kiểm tra quy trình AI, phát hiện sai lệch và đảm bảo tuân thủ.',
    'Chuyên viên FinTech & ngân hàng số: Thiết kế, triển khai và giám sát giải pháp AI có trách nhiệm.',
  ],
  commitment:
    'Là sinh viên ngành Tài chính – Ngân hàng, mình coi AI là công cụ hỗ trợ phân tích chứ không phải chân lý hay người ra quyết định thay con người. Mình cam kết kiểm chứng thông tin bằng giáo trình và văn bản quy phạm đáng tin cậy, tuyệt đối không đưa dữ liệu khách hàng thật hay thông tin nhạy cảm lên công cụ AI công cộng, và luôn đặt tính công bằng, minh bạch, trách nhiệm giải trình lên hàng đầu.',
};
