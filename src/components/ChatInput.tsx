import { useState } from 'react'
import { Send } from 'lucide-react'

interface Props {
  onSend: (value: string) => void
  loading: boolean
}

export default function ChatInput({ onSend, loading }: Props) {
  const [value, setValue] = useState('')

  const submit = () => {
    if (!value.trim()) return
    onSend(value)
    setValue('')
  }

  return (
    <div className="flex gap-3 p-4 border-t border-slate-700 bg-slate-900">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        placeholder="Ask anything..."
        className="flex-1 p-4 rounded-xl bg-slate-800 outline-none"
      />

      <button
        disabled={loading}
        onClick={submit}
        className="bg-blue-600 hover:bg-blue-700 px-5 rounded-xl transition"
      >
        <Send />
      </button>
    </div>
  )
}