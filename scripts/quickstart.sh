#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="052"
SKILL_SLUG="hr-probation-offer-onboarding"
REPO_URL="https://github.com/vbc-official/hr-probation-offer-onboarding.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin ứng viên và vị trí" "Họ tên, email, chức danh, phòng ban, người quản lý trực tiếp, ngày dự kiến nhận việc."
  printf '  - %s: %s\n' "Trình độ yêu cầu của công việc" "Cơ sở xác định thời gian thử việc tối đa (180 ngày, 60 ngày, 30 ngày hoặc 6 ngày làm việc)."
  printf '  - %s: %s\n' "Gói đãi ngộ đề xuất" "Lương chính thức, lương thử việc (>= 85%), phụ cấp, thưởng (nếu có) và chính sách phúc lợi."
  printf '  - %s: %s\n' "Điều kiện tiền đề (Conditions Precedent)" "Yêu cầu bổ sung hồ sơ nhân thân, giấy khám sức khỏe, xác minh bằng cấp hoặc tham chiếu."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Thư mời nhận việc (Offer Letter) có điều khoản điều kiện tiền đề rõ ràng."
  printf '%s\n' "2. [ ] Hợp đồng thử việc chuẩn BLLĐ 2019 kèm Phụ lục mục tiêu đánh giá thử việc."
  printf '%s\n' "3. [ ] Mẫu Phiếu đánh giá kết quả thử việc và Thông báo kết quả thử việc (Đạt / Không đạt)."
  printf '%s\n' "4. [ ] Checklist hồ sơ nhân sự cần thu nhận ngày đầu tiên (Onboarding Document Checklist)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
