param(
    [Parameter(Mandatory)][string]$SdkRoot,
    [switch]$Update
)
$ErrorActionPreference = 'Stop'
$native = (Resolve-Path "$PSScriptRoot/../../native").Path
$sdk = (Resolve-Path $SdkRoot).Path
Push-Location "$native/source"
try {
    $target = 'x86_64-pc-windows-msvc'
    $compiler = rustc -vV
    if ($LASTEXITCODE -or $compiler -notcontains "host: $target") {
        throw "Build with the Rust $target host toolchain"
    }
    $sysroot = rustc --print sysroot
    if ($LASTEXITCODE) { throw 'Rust toolchain unavailable' }
    $env:PATH = "$sysroot\lib\rustlib\$target\bin;$env:PATH"
    $sdkLib = "$sdk\Windows Kits\10\Lib\10.0.26100"
    $env:LIB = "$sdk\VC\Tools\MSVC\14.44.17.14\lib\x64;$sdkLib\um\x64;$sdkLib\ucrt\x64"
    $env:CARGO_TARGET_X86_64_PC_WINDOWS_MSVC_LINKER = 'rust-lld'
    if (!$env:CARGO_TARGET_DIR) { $env:CARGO_TARGET_DIR = "$native/../.build/cargo" }
    $cargoHome = if ($env:CARGO_HOME) { $env:CARGO_HOME } else { "$env:USERPROFILE\.cargo" }
    $env:CARGO_ENCODED_RUSTFLAGS = @(
        '--remap-path-prefix', "$cargoHome=/cargo",
        '--remap-path-prefix', "$native=/native",
        '-C', 'link-arg=/DEBUG:NONE',
        '-C', 'link-arg=/timestamp:0'
    ) -join [char]31
    cargo build --locked --release
    if ($LASTEXITCODE) { throw 'Native build failed' }
    $dll = Join-Path $env:CARGO_TARGET_DIR 'release/taskbar_lyric.dll'
    $node = "$native/taskbar-lyric.node"
    $hash = (Get-FileHash -LiteralPath $dll).Hash.ToLowerInvariant()
    Write-Output "native/taskbar-lyric.node SHA-256 $hash"
    if ($Update) { Copy-Item -LiteralPath $dll -Destination $node }
    if ((Get-FileHash -LiteralPath $node).Hash -ne $hash) {
        throw 'Rebuilt native module differs from native/taskbar-lyric.node'
    }
    node -e "const a=require('../taskbar-lyric.node'), assert=require('node:assert/strict'); for(const k of ['TaskbarService','RegistryWatcher','UiaWatcher','TrayWatcher','TaskbarCreatedWatcher','taskbarExposed']) assert.equal(typeof a[k],'function',k); assert.equal(a.taskbarExposed(0),false)"
    if ($LASTEXITCODE) { throw 'Native module load check failed' }
} finally {
    Pop-Location
}
