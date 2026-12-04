export function speakIndonesian(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'id-ID'
  utterance.rate = 0.88
  utterance.pitch = 1.08
  const voices = window.speechSynthesis.getVoices()
  const indonesianVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('id'))
  if (indonesianVoice) utterance.voice = indonesianVoice
  window.speechSynthesis.speak(utterance)
}
