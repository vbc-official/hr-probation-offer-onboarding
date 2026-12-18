# Lập Thư mời nhận việc (Offer Letter) và Hợp đồng thử việc

> **Nhóm chuyên môn:** Nhân sự, Lao động, Lương & BHXH 2026 | **Kho độc lập:** `vbc-official/hr-probation-offer-onboarding` | **Giấy phép:** MIT

Quy trình soạn thảo Thư mời nhận việc (Offer Letter) chặt chẽ tránh rủi ro ràng buộc pháp lý ngoài ý muốn và lập Hợp đồng thử việc đúng giới hạn thời gian, mức lương tối thiểu 85% theo BLLĐ 2019.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập Thư mời nhận việc (Offer Letter) và Hợp đồng thử việc** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi gửi đề nghị tuyển dụng chính thức cho ứng viên đã vượt qua vòng phỏng vấn.
- Khi ký Hợp đồng thử việc riêng hoặc lồng ghép điều khoản thử việc vào HĐLĐ cho nhân sự mới.
- Khi đánh giá kết thúc thử việc để ra thông báo đạt (ký HĐLĐ) hoặc không đạt (chấm dứt thử việc).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `hr-probation-offer-onboarding` để thực hiện: Lập Thư mời nhận việc (Offer Letter) và Hợp đồng thử việc."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập Thư mời nhận việc (Offer Letter) và Hợp đồng thử việc."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập Thư mời nhận việc (Offer Letter) và Hợp đồng thử việc."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Bộ luật Lao động 2019 (Điều 24 đến Điều 27 về thử việc, thời gian thử việc, tiền lương thử việc và kết thúc thời gian thử việc).
- Nghị định 12/2022/NĐ-CP (xử phạt vi phạm hành chính về thử việc quá thời gian, trả lương dưới 85%).
- Án lệ và thực tiễn xét xử tranh chấp lao động về hiệu lực pháp lý của Thư mời nhận việc.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin ứng viên và vị trí** | Họ tên, email, chức danh, phòng ban, người quản lý trực tiếp, ngày dự kiến nhận việc. |
| **Trình độ yêu cầu của công việc** | Cơ sở xác định thời gian thử việc tối đa (180 ngày, 60 ngày, 30 ngày hoặc 6 ngày làm việc). |
| **Gói đãi ngộ đề xuất** | Lương chính thức, lương thử việc (>= 85%), phụ cấp, thưởng (nếu có) và chính sách phúc lợi. |
| **Điều kiện tiền đề (Conditions Precedent)** | Yêu cầu bổ sung hồ sơ nhân thân, giấy khám sức khỏe, xác minh bằng cấp hoặc tham chiếu. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin ứng viên và vị trí": "<Họ tên, email, chức danh, phòng ban, người quản >",
  "Trình độ yêu cầu của công việc": "<Cơ sở xác định thời gian thử việc tối đa (180 ng>",
  "Gói đãi ngộ đề xuất": "<Lương chính thức, lương thử việc (>= 85%), phụ c>",
  "Điều kiện tiền đề (Conditions Precedent)": "<Yêu cầu bổ sung hồ sơ nhân thân, giấy khám sức k>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định thời gian thử việc hợp pháp
  - Đối chiếu chức danh và yêu cầu chuyên môn: tối đa 180 ngày (người quản lý doanh nghiệp theo Luật Doanh nghiệp), 60 ngày (trình độ cao đẳng trở lên), 30 ngày (trung cấp, công nhân kỹ thuật, nhân viên nghiệp vụ), 06 ngày làm việc (công việc khác).
  - Kiểm tra chắc chắn không áp dụng thử việc đối với HĐLĐ có thời hạn dưới 01 tháng và chỉ thử việc 01 lần cho một công việc.

### Bước 2: Soạn thảo Thư mời nhận việc (Offer Letter)
  - Nêu rõ chức danh, ngày nhận việc, mức lương thử việc, mức lương chính thức, địa điểm làm việc và thời hạn phản hồi Offer.
  - Bổ sung điều khoản miễn trừ/điều kiện hiệu lực: Offer chỉ có giá trị khi ứng viên cung cấp đủ hồ sơ hợp lệ, vượt qua kiểm tra sức khỏe/tham chiếu và không có tranh chấp ràng buộc với công ty cũ.

### Bước 3: Lựa chọn hình thức ký kết thử việc
  - Tư vấn dùng Hợp đồng thử việc riêng (không bắt buộc đóng BHXH bắt buộc trong thời gian thử việc theo quy định hiện hành) hoặc điều khoản thử việc trong HĐLĐ (phải đóng BHXH ngay nếu thuộc diện tham gia).
  - Thiết lập mức lương thử việc >= 85% mức lương của công việc đó (không thấp hơn 85% mức lương chính thức đã thỏa thuận).

### Bước 4: Thiết lập tiêu chí và quy trình đánh giá thử việc
  - Đính kèm Bảng mục tiêu thử việc (Probation KPIs) để làm căn cứ khách quan đánh giá đạt hoặc không đạt.
  - Nhắc lịch trưởng bộ phận hoàn tất phiếu đánh giá trước ngày hết hạn thử việc ít nhất 05 ngày làm việc.

### Bước 5: Xử lý kết thúc thời gian thử việc
  - Nếu đạt: ban hành Thông báo đạt thử việc và ký HĐLĐ chính thức trước khi hết hạn thử việc.
  - Nếu không đạt: gửi Thông báo chấm dứt Hợp đồng thử việc bằng văn bản trước ngày kết thúc thử việc và thanh toán đủ lương cho các ngày đã làm việc.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tiền lương thử việc tối thiểu = 85% x Mức lương của công việc đó.
- Thời gian thử việc tối đa: 180 ngày (Quản lý DN); 60 ngày (Cao đẳng trở lên); 30 ngày (Trung cấp/Nghiệp vụ); 06 ngày làm việc (Khác).
- Trong thời gian thử việc, mỗi bên có quyền hủy bỏ hợp đồng thử việc hoặc HĐLĐ đã giao kết mà không cần báo trước và không phải bồi thường.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Để ứng viên làm việc quá ngày hết hạn thử việc mà không ký HĐLĐ và không thông báo chấm dứt, dẫn đến mặc nhiên được coi là đã giao kết HĐLĐ.
- [!] Áp dụng thời gian thử việc 60 ngày cho vị trí không yêu cầu trình độ cao đẳng trở lên (ví dụ nhân viên giao hàng, bảo vệ, tạp vụ).
- [!] Thư mời nhận việc ghi cam kết quá cứng nhắc khiến khi rút Offer do ứng viên không đạt kiểm tra tham chiếu bị kiện đòi bồi thường.

### Checklist đầu ra bắt buộc
- [ ] Thư mời nhận việc (Offer Letter) có điều khoản điều kiện tiền đề rõ ràng.
- [ ] Hợp đồng thử việc chuẩn BLLĐ 2019 kèm Phụ lục mục tiêu đánh giá thử việc.
- [ ] Mẫu Phiếu đánh giá kết quả thử việc và Thông báo kết quả thử việc (Đạt / Không đạt).
- [ ] Checklist hồ sơ nhân sự cần thu nhận ngày đầu tiên (Onboarding Document Checklist).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/hr-probation-offer-onboarding.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\hr-probation-offer-onboarding` (Windows) hoặc `~/.gemini/config/plugins/hr-probation-offer-onboarding` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/hr-probation-offer-onboarding/` vào `.agents/skills/hr-probation-offer-onboarding` hoặc `.claude/skills/hr-probation-offer-onboarding`.

### Cấu trúc tệp trong Repository
```text
hr-probation-offer-onboarding/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/hr-probation-offer-onboarding/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
