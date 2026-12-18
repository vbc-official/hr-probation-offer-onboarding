<#
.SYNOPSIS
PowerShell runner for standalone skill repository hr-probation-offer-onboarding.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/hr-probation-offer-onboarding'
)

$ErrorActionPreference = 'Stop'
$SkillId = '052'
$SkillSlug = 'hr-probation-offer-onboarding'
$RepoUrl = 'https://github.com/vbc-official/hr-probation-offer-onboarding.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin ứng viên và vị trí'; Detail = 'Họ tên, email, chức danh, phòng ban, người quản lý trực tiếp, ngày dự kiến nhận việc.' },
    @{ Field = 'Trình độ yêu cầu của công việc'; Detail = 'Cơ sở xác định thời gian thử việc tối đa (180 ngày, 60 ngày, 30 ngày hoặc 6 ngày làm việc).' },
    @{ Field = 'Gói đãi ngộ đề xuất'; Detail = 'Lương chính thức, lương thử việc (>= 85%), phụ cấp, thưởng (nếu có) và chính sách phúc lợi.' },
    @{ Field = 'Điều kiện tiền đề (Conditions Precedent)'; Detail = 'Yêu cầu bổ sung hồ sơ nhân thân, giấy khám sức khỏe, xác minh bằng cấp hoặc tham chiếu.' }
)
$Checklist = @(
    'Thư mời nhận việc (Offer Letter) có điều khoản điều kiện tiền đề rõ ràng.',
    'Hợp đồng thử việc chuẩn BLLĐ 2019 kèm Phụ lục mục tiêu đánh giá thử việc.',
    'Mẫu Phiếu đánh giá kết quả thử việc và Thông báo kết quả thử việc (Đạt / Không đạt).',
    'Checklist hồ sơ nhân sự cần thu nhận ngày đầu tiên (Onboarding Document Checklist).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập Thư mời nhận việc (Offer Letter) và Hợp đồng thử việc'
            Category = 'Nhân sự, Lao động, Lương & BHXH 2026'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
