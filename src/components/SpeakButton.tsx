import { Volume2 } from 'lucide-react'
import { speakIndonesian } from './speech'

export default function SpeakButton({ text, label = 'Dengarkan' }: { text: string; label?: string }) {
  return <button type="button" className="soft-button speak-button" onClick={() => speakIndonesian(text)} aria-label={`${label}: ${text}`}><Volume2 size={17}/><span>{label}</span></button>
}
