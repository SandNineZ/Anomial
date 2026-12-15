param([switch]$SkipBuild)
$ErrorActionPreference = 'Stop'
$taskRoot = $PSScriptRoot
$taskRuntime = Join-Path $taskRoot 'runtime'
$taskExecutable = Join-Path $taskRuntime 'Animoia.exe'
if ([System.Diagnostics.Process]::GetProcessesByName('Animoia').Length -gt 0) {
    throw 'Salve o projeto e feche o Animoia antes de abrir esta versao. As duas versoes usam o mesmo perfil.'
}
if (-not $SkipBuild) {
    & node (Join-Path $taskRoot 'tools/build.cjs') --if-needed
    if ($LASTEXITCODE -ne 0) { throw 'Build falhou; aplicativo nao iniciado.' }
}
if (Test-Path -LiteralPath (Join-Path $taskRuntime 'resources/app.asar')) { throw 'ASAR inesperado no runtime editavel; isso impediria carregar a pasta app.' }
if (-not (Test-Path -LiteralPath (Join-Path $taskRuntime 'resources/app/electron/main.js'))) { throw 'Entrada do aplicativo nao encontrada.' }
Start-Process -FilePath $taskExecutable -WorkingDirectory $taskRuntime -WindowStyle Hidden
