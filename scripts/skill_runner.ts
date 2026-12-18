import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
