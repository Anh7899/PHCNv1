PHCN HÔ HẤP — HƯỚNG DẪN SỬ DỤNG v4.2
PHIÊN BẢN HTML TĨNH · CSS · JAVASCRIPT · CLOUDFLARE PAGES · GIAO DIỆN XANH NƯỚC BIỂN NHẠT

TÍNH NĂNG
- Không dùng framework, thư viện CDN hoặc build tool; HTML/CSS/JavaScript thuần, có thể chạy offline sau khi giải nén và triển khai trực tiếp lên Cloudflare Pages.
- Danh mục 18 phiếu lượng giá, chia theo nhóm; trạng thái riêng cho từng phiếu:
  Chưa đánh giá / Đang nhập / Đã đánh giá / Trì hoãn / Không áp dụng.
- CAT: phiếu 8 câu dạng bảng; chọn điểm 0–5; cập nhật điểm từng câu, tổng điểm và số câu đã hoàn thành tức thì, không làm mất focus.
- mMRC: 5 mức mô tả; cập nhật lựa chọn tại chỗ, không tải lại phiếu.
- VAS: đường đo liên tục 100 mm không có vạch chia trung gian; mặc định không hiển thị vị trí thumb để tránh neo thị giác. Dải 0–10/khuôn mặt được đặt trong mục đóng/mở tùy chọn. Khi chạm/kéo, hiển thị đồng thời mm và cm; xuất Word ghi đủ dạng mm / 100 mm (cm).
- NEWS2: tính 7 thông số; Scale 2 phân biệt khí phòng và đang thở oxy, cộng điểm oxy bổ sung; giữ xác nhận chỉ định bác sĩ.
- GCS: E/V/M riêng; có NT, không cộng tổng khi có NT; có trường ghi lý do NT và cảnh báo nếu có thành phần được đánh giá thấp hơn tối đa.
- Borg CR10: 12 mức, dùng một nguồn dữ liệu mô tả chung cho giao diện và Word theo nội dung Phụ lục 8 QĐ 2131/QĐ-BYT 2026; chọn riêng khó thở và mỏi chân. Borg RPE 6–20: chỉ có neo chữ tại 6, 7, 9, 11, 13, 15, 17, 19, 20; các số còn lại là mức trung gian.
- 6MWT: ghi trước – trong – sau; chỉ có phút 1–6; kiểm tra tính nhất quán SpO₂ thấp nhất, số vòng/quãng đường vòng cuối; hỗ trợ hành lang 10–200 m và cảnh báo dưới 30 m. Cảnh báo mạch trước >120 lần/phút và HA trước >180/100 mmHg. Có khu vực riêng để chọn phương pháp tính 6MWD: QĐ 2131/QĐ-BYT 2026, Enright & Sherrill 1998 (người khỏe mạnh 40–80 tuổi), hoặc nhập thủ công kết quả dự đoán kèm nguồn phương trình.
- FIM: 18 mục, tổng /126; vận động /91; nhận thức 5 mục /35.
- Barthel Index: 10 hoạt động sinh hoạt hằng ngày; chọn điểm theo từng hoạt động, tổng /100; phân mức tự chăm sóc theo WS/T 431—2023 (≤40, 41–60, 61–99, 100). Đây là tiêu chuẩn tham khảo của Trung Quốc, cần đối chiếu quy trình của cơ sở tại Việt Nam.
- MRC Sum Score: 6 nhóm cơ hai bên /60; cảnh báo tổng <48/60 trong bối cảnh phù hợp và chênh lệch hai bên ≥3.
- BMI: phân loại WHO chung và Châu Á–Thái Bình Dương; cảnh báo COPD khi BMI <21 kg/m² và sụt cân ≥5% / ≥10% trong 6 tháng. Có nút lấy chiều cao/cân nặng từ hồ sơ.
- GOLD ABE 2026: tự lấy CAT/mMRC từ phiếu đã nhập; ≥1 đợt cấp trung bình/nặng trong 12 tháng xếp nhóm E; nhóm A tạm tính nếu chỉ có một thang triệu chứng thấp.
- ACT: chỉ hiển thị 5 câu khi có chẩn đoán hen; không có/chưa xác định hen thì hướng dẫn chọn Không áp dụng. Phân tầng 25, 20–24, 16–19 và ≤15 điểm.
- Giãn nở lồng ngực: đo 1 mốc tùy chọn hoặc 3 mốc nách / ngang núm vú / mũi ức; cảnh báo biên độ <2,5 cm.
- MIP/MEP/PCF: ghi số đo; lưu ý PCF <270 L/phút giảm hiệu quả ho, <160 L/phút ho không hiệu quả.
- Kỹ thuật dụng cụ hít: cảnh báo khi có bước sai; hướng dẫn hít động theo pMDI, DPI, SMI.
- Lưu dữ liệu tự động trong localStorage. Xuất Word .docx trực tiếp bằng JavaScript; tên tệp gồm mã hồ sơ và ngày đánh giá.
- Xuất sao lưu JSON / nhập hồ sơ JSON có kiểm tra định dạng để chuyển thiết bị hoặc lưu dài hạn.
- Hỗ trợ in trực tiếp bằng trình duyệt; bố cục responsive và cỡ chữ tối thiểu 12 px cho nhãn/chú thích.

CÀI ĐẶT / TRIỂN KHAI HTML
1. Giải nén ZIP. Thư mục web có index.html ở ngay thư mục gốc, kèm app.js và style.css.
2. Chạy thử: nhấp đúp index.html để mở bằng Chrome/Edge. Nếu trình duyệt giới hạn lưu trữ với file://, hãy dùng Cloudflare Pages để chạy ổn định.
3. Đưa lên Cloudflare Pages:
   - Mở Cloudflare Dashboard → Workers & Pages → Create application → Pages.
   - Chọn Direct Upload.
   - Kéo thả thư mục đã giải nén hoặc ZIP này.
   - Deploy. Không cần PHP, MySQL, Composer, Node.js hay build command.
4. Có thể dùng Git integration nếu muốn quản lý phiên bản và cập nhật bằng GitHub.
5. Cloudflare Pages tự cấp tên miền HTTPS.

KIẾN TRÚC / LƯU DỮ LIỆU
- Giao diện: HTML5 + CSS3 + JavaScript thuần; chạy trên Cloudflare Pages.
- Tự lưu: localStorage của trình duyệt, tự ghi sau thao tác nhập. Khi quay lại cùng trình duyệt / cùng thiết bị / cùng tên miền, dữ liệu được nạp lại.
- Xuất Word: JavaScript tạo tệp .docx ngay trên trình duyệt; không gửi dữ liệu bệnh nhân lên máy chủ để xuất.
- Lưu cục bộ không đồng bộ giữa nhiều máy hoặc nhiều tài khoản. Nếu cần nhiều nhân viên dùng chung hồ sơ, cần nâng cấp Cloudflare Pages Functions/Workers + D1 và đăng nhập/phân quyền.
- Không nhập thông tin định danh thật nếu chưa có xác thực, phân quyền, sao lưu và phê duyệt bảo mật của cơ sở.
CÁCH DÙNG
1. Nhập mã hồ sơ không định danh. Có thể thêm tuổi, giới tính, chiều cao và cân nặng.
2. Nếu người bệnh đang sốt, đợt cấp chưa ổn định hoặc nghi nhiễm trùng cấp,
   đánh dấu cảnh báo an toàn.
3. Chọn phiếu trong danh mục, đọc hướng dẫn, hoàn thành các trường bắt buộc (*),
   sau đó nhấn “Lưu phiếu đánh giá”.
4. Nếu chưa đủ điều kiện hoặc không áp dụng, nhập lý do rồi chọn trạng thái tương ứng.
5. “Xuất Word phiếu này” để tải riêng; “Xuất Word tất cả” để gộp các phiếu thành .docx.
6. “Xuất sao lưu JSON” để lưu toàn bộ hồ sơ; “Nhập hồ sơ JSON” để khôi phục/chuyển hồ sơ.
7. Dùng Ctrl+P hoặc lệnh In của trình duyệt để in phiếu. Trước khi tạo hồ sơ mới,
   hãy xuất Word hoặc sao lưu JSON nếu cần giữ lại.

LƯU Ý LÂM SÀNG / GIỚI HẠN
- Đây là công cụ hỗ trợ học tập và ghi nhận; không thay thế phiếu gốc, quy trình cơ sở,
  chỉ định bác sĩ hoặc đánh giá trực tiếp của nhân viên y tế.
- CAT: bản số hóa giúp nhập từng câu theo phiếu CAT tiếng Việt chính thức. CAT là công cụ
  có bản quyền/thương hiệu; khi sử dụng chính thức cần đối chiếu điều kiện sử dụng của chủ sở hữu.
  Điểm mô tả theo dải trong Phụ lục 2 và ngưỡng phân nhóm GOLD ABE trong phần 1.4.2 của
  hướng dẫn 2026 không hoàn toàn trùng nhau; ứng dụng hiển thị riêng hai cách diễn giải.
- mMRC: chọn mô tả phù hợp nhất với khó thở thường ngày; không yêu cầu người bệnh đi thử.
- VAS: thanh trượt điện tử mô phỏng đường 10 cm. VAS giấy chuẩn là đường ngang 100 mm
  với hai mốc đầu; nếu hỏi bệnh nhân chọn số 0–10 bằng lời thì đó là NRS, không phải VAS.
- NEWS2: chỉ chọn SpO2 Scale 2 khi bác sĩ xác định và chỉ định cho suy hô hấp tăng CO2;
  NEWS2 không thay thế đánh giá cấp cứu.
- 6MWT là nghiệm pháp gắng sức. Phải sàng lọc chống chỉ định, có giám sát và phương tiện xử trí.
  Nếu người bệnh không ổn định, không thực hiện chỉ để lấy điểm.
- MRC Sum Score: 6 nhóm cơ hai bên, tổng 0–60; diễn giải theo quần thể và bối cảnh.
- FIM là công cụ có điều kiện cấp phép; chỉ nhập điểm từ phiếu hợp lệ do cơ sở cho phép sử dụng.
- ACT chỉ áp dụng cho người bệnh có hen phế quản; COPD đơn thuần chọn Không áp dụng.
- Dữ liệu lưu trong localStorage của trình duyệt; không nhập thông tin định danh thật trên máy dùng chung.
  Không triển khai công khai nếu chưa bổ sung HTTPS, xác thực, phân quyền, sao lưu và kiểm định lâm sàng.

CẬP NHẬT v4.2
- Bổ sung phiếu Barthel Index 10 mục /100 điểm, chọn điểm theo từng hoạt động, tự cộng điểm và phân mức tự chăm sóc theo WS/T 431—2023.
- 6MWT có phần riêng chọn phương pháp dự đoán 6MWD: Bộ Y tế QĐ 2131/2026; Enright & Sherrill 1998; hoặc nhập kết quả dự đoán từ phương trình khác kèm nguồn.
- Phần nhập thủ công chỉ yêu cầu quãng đường dự đoán và nguồn khi chọn phương pháp thủ công; không áp dụng cho hai phương pháp tự tính.
- Word xuất riêng / tổng hợp đã bỏ dòng “Tham khảo:” cuối mỗi phiếu theo yêu cầu; nguồn vẫn có thể mở trong giao diện web.
- Giữ tương thích hồ sơ cũ: bản ghi 6MWT chưa có lựa chọn phương pháp sẽ mặc định QĐ 2131/2026.

NGUỒN THAM KHẢO CHÍNH
1. Bộ Y tế, Quyết định 2131/QĐ-BYT ngày 14/07/2026 – Hướng dẫn chẩn đoán và điều trị COPD:
   https://qlcl.net/van-ban/2131qd-byt
   (Bản lưu trực tuyến của văn bản; đối chiếu bản ban hành tại cơ sở / nguồn Bộ Y tế khi áp dụng.)
2. CAT official Vietnamese questionnaire:
   https://www.catestonline.org/content/dam/global/catestonline/questionnaires/Vietnamese_CAT_combined.pdf
3. Royal College of Physicians – NEWS2:
   https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/
4. Glasgow Coma Scale – official structured assessment:
   https://www.glasgowcomascale.org/
5. ERS/ATS Technical Standard – Field walking tests in chronic respiratory disease:
   https://publications.ersnet.org/content/erj/44/6/1428
6. Enright & Sherrill (1998) – Reference equations for the six-minute walk in healthy adults:
   https://pubmed.ncbi.nlm.nih.gov/9817683/
7. British Heart Foundation – Borg RPE Scale:
   https://www.bhf.org.uk/-/media/files/information-and-support/cardiac-rehab/rpescale.pdf
8. UK Research and Innovation – MRC Muscle Scale:
   https://www.ukri.org/councils/mrc/facilities-and-resources/find-an-mrc-facility-or-resource/mrc-muscle-scale/
9. Australian Blood Authority – MRC Sum Score:
   https://criteria.blood.gov.au/NeurologicalScales
10. EUSEM – Guidelines for management of acute pain, VAS 100 mm:
    https://eusem.org/images/EUSEM_EPI_GUIDELINES_MARCH_2020.pdf
11. American Thoracic Society – Asthma Control Test:
    https://www.thoracic.org/members/assemblies/assemblies/srn/questionaires/act.php
12. China National Health Commission – WS/T 431—2023, Appendix A: Barthel Index:
    https://www.nhc.gov.cn/wjw/pjl/202309/7e933e1560ef4b5c970db5facb74db63/files/1739783480846_74444.pdf
13. WHO – BMI:
    https://apps.who.int/nutrition/landscape/help.aspx?helpid=420

LƯU Ý XUẤT WORD v4.2.1
Khi xuất Word, chỉ ẩn 3 nguồn: Bệnh án giao ban trang 20–24; Bệnh án giao ban trang 33, 70; bài giảng slide 17; Bài giảng cô Trang slide 24–27. Các nguồn khác vẫn được xuất; danh sách nguồn trên giao diện web giữ nguyên.


CẬP NHẬT v4.2.2
- Các nguồn tham khảo khác vẫn được giữ nguyên trên giao diện. Ba nguồn này cũng tiếp tục không xuất hiện trong Word.
