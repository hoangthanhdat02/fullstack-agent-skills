param(
    [Parameter(Mandatory = $true)]
    [ValidateSet("antigravity", "claude", "cursor", "codex", "project")]
    [string]$Target,

    [string]$ProjectPath = ""
)

$ErrorActionPreference = "Stop"
$SourceSkills = Join-Path $PSScriptRoot "skills"

switch ($Target) {
    "antigravity" { $DestDir = Join-Path $HOME ".gemini\config\skills" }
    "claude"      { $DestDir = Join-Path $HOME ".claude\skills" }
    "cursor"      { $DestDir = Join-Path $HOME ".cursor\skills" }
    "codex"       { $DestDir = Join-Path $HOME ".codex\skills" }
    "project"     {
        if ([string]::IsNullOrWhiteSpace($ProjectPath)) {
            throw "Please specify -ProjectPath when using -Target project."
        }
        $DestDir = Join-Path $ProjectPath ".agent\skills"
    }
}

if (-not (Test-Path $DestDir)) {
    New-Item -ItemType Directory -Path $DestDir -Force | Out-Null
}

$skills = Get-ChildItem -Path $SourceSkills -Directory
foreach ($skill in $skills) {
    $targetSkillDir = Join-Path $DestDir $skill.Name
    if (Test-Path $targetSkillDir) {
        Remove-Item -Path $targetSkillDir -Recurse -Force
    }
    Copy-Item -Path $skill.FullName -Destination $targetSkillDir -Recurse -Force
    Write-Host "Installed: $($skill.Name)" -ForegroundColor Green
}

Write-Host "`nDone! Installed $($skills.Count) skills to: $DestDir" -ForegroundColor Cyan
