#!/usr/bin/env python3
"""Python runner and input validator for hr-probation-offer-onboarding."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "052",
  "slug": "hr-probation-offer-onboarding",
  "title": "Lập Thư mời nhận việc (Offer Letter) và Hợp đồng thử việc",
  "description": "Quy trình soạn thảo Thư mời nhận việc (Offer Letter) chặt chẽ tránh rủi ro ràng buộc pháp lý ngoài ý muốn và lập Hợp đồng thử việc đúng giới hạn thời gian, mức lương tối thiểu 85% theo BLLĐ 2019.",
  "category": "Nhân sự, Lao động, Lương & BHXH 2026",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin ứng viên và vị trí",
      "detail": "Họ tên, email, chức danh, phòng ban, người quản lý trực tiếp, ngày dự kiến nhận việc."
    },
    {
      "field": "Trình độ yêu cầu của công việc",
      "detail": "Cơ sở xác định thời gian thử việc tối đa (180 ngày, 60 ngày, 30 ngày hoặc 6 ngày làm việc)."
    },
    {
      "field": "Gói đãi ngộ đề xuất",
      "detail": "Lương chính thức, lương thử việc (>= 85%), phụ cấp, thưởng (nếu có) và chính sách phúc lợi."
    },
    {
      "field": "Điều kiện tiền đề (Conditions Precedent)",
      "detail": "Yêu cầu bổ sung hồ sơ nhân thân, giấy khám sức khỏe, xác minh bằng cấp hoặc tham chiếu."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định thời gian thử việc hợp pháp",
      "actions": [
        "Đối chiếu chức danh và yêu cầu chuyên môn: tối đa 180 ngày (người quản lý doanh nghiệp theo Luật Doanh nghiệp), 60 ngày (trình độ cao đẳng trở lên), 30 ngày (trung cấp, công nhân kỹ thuật, nhân viên nghiệp vụ), 06 ngày làm việc (công việc khác).",
        "Kiểm tra chắc chắn không áp dụng thử việc đối với HĐLĐ có thời hạn dưới 01 tháng và chỉ thử việc 01 lần cho một công việc."
      ]
    },
    {
      "stepTitle": "Soạn thảo Thư mời nhận việc (Offer Letter)",
      "actions": [
        "Nêu rõ chức danh, ngày nhận việc, mức lương thử việc, mức lương chính thức, địa điểm làm việc và thời hạn phản hồi Offer.",
        "Bổ sung điều khoản miễn trừ/điều kiện hiệu lực: Offer chỉ có giá trị khi ứng viên cung cấp đủ hồ sơ hợp lệ, vượt qua kiểm tra sức khỏe/tham chiếu và không có tranh chấp ràng buộc với công ty cũ."
      ]
    },
    {
      "stepTitle": "Lựa chọn hình thức ký kết thử việc",
      "actions": [
        "Tư vấn dùng Hợp đồng thử việc riêng (không bắt buộc đóng BHXH bắt buộc trong thời gian thử việc theo quy định hiện hành) hoặc điều khoản thử việc trong HĐLĐ (phải đóng BHXH ngay nếu thuộc diện tham gia).",
        "Thiết lập mức lương thử việc >= 85% mức lương của công việc đó (không thấp hơn 85% mức lương chính thức đã thỏa thuận)."
      ]
    },
    {
      "stepTitle": "Thiết lập tiêu chí và quy trình đánh giá thử việc",
      "actions": [
        "Đính kèm Bảng mục tiêu thử việc (Probation KPIs) để làm căn cứ khách quan đánh giá đạt hoặc không đạt.",
        "Nhắc lịch trưởng bộ phận hoàn tất phiếu đánh giá trước ngày hết hạn thử việc ít nhất 05 ngày làm việc."
      ]
    },
    {
      "stepTitle": "Xử lý kết thúc thời gian thử việc",
      "actions": [
        "Nếu đạt: ban hành Thông báo đạt thử việc và ký HĐLĐ chính thức trước khi hết hạn thử việc.",
        "Nếu không đạt: gửi Thông báo chấm dứt Hợp đồng thử việc bằng văn bản trước ngày kết thúc thử việc và thanh toán đủ lương cho các ngày đã làm việc."
      ]
    }
  ],
  "rules": [
    "Tiền lương thử việc tối thiểu = 85% x Mức lương của công việc đó.",
    "Thời gian thử việc tối đa: 180 ngày (Quản lý DN); 60 ngày (Cao đẳng trở lên); 30 ngày (Trung cấp/Nghiệp vụ); 06 ngày làm việc (Khác).",
    "Trong thời gian thử việc, mỗi bên có quyền hủy bỏ hợp đồng thử việc hoặc HĐLĐ đã giao kết mà không cần báo trước và không phải bồi thường."
  ],
  "pitfalls": [
    "Để ứng viên làm việc quá ngày hết hạn thử việc mà không ký HĐLĐ và không thông báo chấm dứt, dẫn đến mặc nhiên được coi là đã giao kết HĐLĐ.",
    "Áp dụng thời gian thử việc 60 ngày cho vị trí không yêu cầu trình độ cao đẳng trở lên (ví dụ nhân viên giao hàng, bảo vệ, tạp vụ).",
    "Thư mời nhận việc ghi cam kết quá cứng nhắc khiến khi rút Offer do ứng viên không đạt kiểm tra tham chiếu bị kiện đòi bồi thường."
  ],
  "checklist": [
    "Thư mời nhận việc (Offer Letter) có điều khoản điều kiện tiền đề rõ ràng.",
    "Hợp đồng thử việc chuẩn BLLĐ 2019 kèm Phụ lục mục tiêu đánh giá thử việc.",
    "Mẫu Phiếu đánh giá kết quả thử việc và Thông báo kết quả thử việc (Đạt / Không đạt).",
    "Checklist hồ sơ nhân sự cần thu nhận ngày đầu tiên (Onboarding Document Checklist)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
