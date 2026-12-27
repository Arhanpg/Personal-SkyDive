# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: scripts/jiwa-speech-check.ps1
# Role: Voice capture, speech recognition, voice activity detection or spoken interaction.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Developer/build/test/release helper; run only via the matching README/package script.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$voice = [System.Speech.Synthesis.SpeechSynthesizer]::new()
$audio = [IO.MemoryStream]::new()
$engine = [System.Speech.Recognition.SpeechRecognitionEngine]::new([Globalization.CultureInfo]::GetCultureInfo('en-US'))
try {
    $voice.SetOutputToWaveStream($audio)
    $voice.Speak("open notepad")
    $voice.SetOutputToNull()
    $audio.Position = 0
    $engine.LoadGrammar([System.Speech.Recognition.DictationGrammar]::new())
    $engine.SetInputToWaveStream($audio)
    $result = $engine.Recognize()
    if ($null -eq $result) { throw 'No recognition' }
    Write-Output ($result.Text + " confidence " + $result.Confidence)
    if ($result.Text -notmatch '^open notepad[.!]?$' -or $result.Confidence -lt 0.5) {throw 'Unexpected transcript'}
} finally {
    $engine.Dispose()
    $voice.Dispose()
    $audio.Dispose()
}
