param(
    [int]$UserId = 0,
    [string]$ApiUrl = "http://localhost:3003"
)

$ErrorActionPreference = "Stop"
$credential = Get-Credential -Message "Sign in as the configured NestJS provisioning owner"
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$loggedIn = $false
try {
    $payload = @{
        email = $credential.UserName
        password = $credential.GetNetworkCredential().Password
        trustPC = $false
    } | ConvertTo-Json -Compress
    Invoke-RestMethod "$ApiUrl/auth/login" -Method Post -ContentType "application/json" -Body $payload -WebSession $session | Out-Null
    $loggedIn = $true
    if ($UserId -eq 0) {
        $profile = Invoke-RestMethod "$ApiUrl/me" -WebSession $session
        $UserId = $profile.id
    }
    Invoke-RestMethod "$ApiUrl/admin/agents" -Method Post -ContentType "application/json" -Body (@{ userId = $UserId } | ConvertTo-Json -Compress) -WebSession $session
}
finally {
    $payload = $null
    $credential = $null
    if ($loggedIn) {
        Invoke-RestMethod "$ApiUrl/auth/logout" -Method Post -WebSession $session | Out-Null
    }
}
