# Trans Natal Autolot - Local Preview Server
param(
    [int]$Port = 8080
)

$listener = New-Object System.Net.HttpListener

function Start-ServerOnPort($p) {
    try {
        $l = New-Object System.Net.HttpListener
        $l.Prefixes.Add("http://localhost:$p/")
        $l.Prefixes.Add("http://127.0.0.1:$p/")
        $l.Start()
        return $l
    } catch {
        return $null
    }
}

$listener = Start-ServerOnPort $Port
if ($null -eq $listener) {
    $Port = 8081
    $listener = Start-ServerOnPort $Port
}
if ($null -eq $listener) {
    $Port = 3000
    $listener = Start-ServerOnPort $Port
}

if ($null -eq $listener) {
    Write-Host "Failed to bind port. Please run index.html directly by double clicking it." -ForegroundColor Red
    exit 1
}

$rootDir = $PSScriptRoot
if (-not $rootDir) { $rootDir = (Get-Location).Path }

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  Trans Natal Autolot - Web Preview Server Running" -ForegroundColor Green
Write-Host "  URL: http://localhost:$Port/" -ForegroundColor Yellow
Write-Host "  Serving: $rootDir" -ForegroundColor Gray
Write-Host "  Press Ctrl+C to stop the server." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $urlPath = $request.Url.LocalPath
        if ($urlPath -eq "/" -or $urlPath -eq "") { $urlPath = "/index.html" }
        
        $filePath = Join-Path $rootDir $urlPath.TrimStart('/')
        
        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            
            switch ($ext) {
                ".html" { $response.ContentType = "text/html; charset=utf-8" }
                ".css"  { $response.ContentType = "text/css; charset=utf-8" }
                ".js"   { $response.ContentType = "application/javascript; charset=utf-8" }
                ".jsx"  { $response.ContentType = "application/javascript; charset=utf-8" }
                ".json" { $response.ContentType = "application/json; charset=utf-8" }
                ".jpg"  { $response.ContentType = "image/jpeg" }
                ".jpeg" { $response.ContentType = "image/jpeg" }
                ".png"  { $response.ContentType = "image/png" }
                ".svg"  { $response.ContentType = "image/svg+xml" }
                ".webp" { $response.ContentType = "image/webp" }
                ".ico"  { $response.ContentType = "image/x-icon" }
                default { $response.ContentType = "application/octet-stream" }
            }
            
            $response.KeepAlive = $false
            $response.AddHeader("Access-Control-Allow-Origin", "*")
            $response.AddHeader("Cache-Control", "no-cache, no-store, must-revalidate")
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            $response.OutputStream.Flush()
            $response.OutputStream.Close()
        } else {
            $response.StatusCode = 404
            $response.KeepAlive = $false
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $urlPath")
            $response.ContentLength64 = $errBytes.Length
            $response.OutputStream.Write($errBytes, 0, $errBytes.Length)
            $response.OutputStream.Flush()
            $response.OutputStream.Close()
        }
        $response.Close()
    } catch {
        # continue handling requests
    }
}
