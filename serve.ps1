param(
  [int]$Port = 4173
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Listener = [System.Net.HttpListener]::new()
$Prefix = "http://localhost:$Port/"
$Listener.Prefixes.Add($Prefix)

try {
  $Listener.Start()
} catch {
  Write-Error "Failed to start server on $Prefix : $_"
  exit 1
}

Write-Host "Darlyn M. Estrellado Portfolio running at $Prefix"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".pdf"  = "application/pdf"
  ".ico"  = "image/x-icon"
}

try {
  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    try {
      $Request = $Context.Request
      $Response = $Context.Response

      $RelPath = [System.Uri]::UnescapeDataString($Request.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrWhiteSpace($RelPath)) {
        $RelPath = "index.html"
      }

      $Candidate = [System.IO.Path]::GetFullPath((Join-Path $Root $RelPath))
      if (-not $Candidate.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -Path $Candidate -PathType Leaf)) {
        $Response.StatusCode = 404
        $Bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $Response.ContentLength64 = $Bytes.Length
        if ($Request.HttpMethod -ne "HEAD") {
          $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
        }
        $Response.OutputStream.Close()
        continue
      }

      $Ext = [System.IO.Path]::GetExtension($Candidate).ToLowerInvariant()
      $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
      $Bytes = [System.IO.File]::ReadAllBytes($Candidate)
      $Response.ContentType = $ContentType
      $Response.ContentLength64 = $Bytes.Length
      $Response.AddHeader("Cache-Control", "no-cache")
      if ($Request.HttpMethod -ne "HEAD") {
        $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
      }
      $Response.OutputStream.Close()
    } catch {
      try { $Context.Response.Abort() } catch {}
    }
  }
} finally {
  $Listener.Stop()
  $Listener.Close()
}
