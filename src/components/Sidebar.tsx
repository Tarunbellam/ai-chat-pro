import { Trash2 } from 'lucide-react'
import { useChatStore } from '../store/chatStore'

export default function Sidebar() {
  const clearMessages = useChatStore((s) => s.clearMessages)

  return (
    <div className="w-72 bg-slate-900 border-r border-slate-700 p-4 hidden md:flex flex-col">
      <h1 className="text-2xl font-bold mb-6">AI Chat Pro</h1>

      <div className="text-sm text-slate-400 mb-4">
        Modern AI powered chat application.
      </div>

      <button
        onClick={clearMessages}
        className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl transition"
      >
        <Trash2 size={18} />
        Clear Chats
      </button>

      <div className="mt-auto text-xs text-slate-500">
        Built with React + TypeScript + Zustand
      </div>
    </div>
  )
}