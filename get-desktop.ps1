$wc = New-Object System.Net.WebClient
$r = $wc.DownloadString('http://localhost:5173/')
$r | Set-Content "D:\data\zopb\desktop-html.txt" -Encoding UTF8
Write-Host "Saved desktop HTML, length: $($r.Length)"