param([switch]$DryRun)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

$LogDir = Join-Path $env:LOCALAPPDATA "notes-publish"
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
$Log = Join-Path $LogDir ("publish-" + (Get-Date -Format "yyyy-MM-dd") + ".log")
Start-Transcript -Path $Log -Append | Out-Null

function Fail([string]$Message) {
	Write-Host "[FAIL] $Message"
	exit 1
}

try {
	Write-Host "[start] $Root"
	Write-Host "[time]  $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"

	if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Fail "node not found in PATH" }
	if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) { Fail "pnpm not found in PATH" }

	# VitePress build and dev server share .vitepress/.temp
	$dev = Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue
	if ($dev) { Fail "dev server is running on port 5173; close it before the scheduled publish" }

	Write-Host "[1/4] pnpm sync"
	pnpm sync
	if ($LASTEXITCODE -ne 0) { Fail "pnpm sync failed" }

	$NotePaths = @("docs/posts", "docs/.vitepress/theme/data/notes.json")
	git add -A -- $NotePaths
	if (Test-Path "scripts/.imagebed-cache.json") { git add -- "scripts/.imagebed-cache.json" }
	$staged = @(git diff --cached --name-only)
	$ahead = [int](git rev-list --count origin/main..HEAD 2>$null)

	if ($staged.Count -eq 0 -and $ahead -eq 0) {
		Write-Host "[done] no note changes"
		exit 0
	}

	if ($DryRun) {
		Write-Host "[dry-run] staged files:"
		$staged | Select-Object -First 20 | ForEach-Object { Write-Host "  $_" }
		Write-Host "[dry-run] local commits ahead: $ahead"
		exit 0
	}

	if ($staged.Count -gt 0) {
		Write-Host "[2/4] pnpm build"
		pnpm build
		if ($LASTEXITCODE -ne 0) { Fail "pnpm build failed; nothing was committed" }

		# build 内部的 sync 可能又改了文件，重新暂存
		git add -A -- $NotePaths
		if (Test-Path "scripts/.imagebed-cache.json") { git add -- "scripts/.imagebed-cache.json" }
		Write-Host "[3/4] git commit"
		git commit -m ("docs: auto publish " + (Get-Date -Format "yyyy-MM-dd HH:mm"))
		if ($LASTEXITCODE -ne 0) { Fail "git commit failed" }
	} else {
		Write-Host "[2/4] build skipped (only unpushed commits)"
		Write-Host "[3/4] commit skipped (no new changes)"
	}

	Write-Host "[4/4] git push"
	for ($i = 1; $i -le 3; $i++) {
		git push origin main
		if ($LASTEXITCODE -eq 0) { break }
		if ($i -lt 3) {
			Write-Host "[retry] push failed, retry in 15s ($i/3)"
			Start-Sleep -Seconds 15
		}
	}
	if ($LASTEXITCODE -ne 0) { Fail "git push failed after 3 attempts" }

	Write-Host "[done] published successfully"
} catch {
	Write-Host "[ERROR] $($_.Exception.Message)"
	exit 1
} finally {
	Stop-Transcript | Out-Null
}
