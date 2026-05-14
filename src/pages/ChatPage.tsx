import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import ChatMessage from '../components/ChatMessage'
import ChatInput from '../components/ChatInput'
import { useChatStore } from '../store/chatStore'
import { askAI } from '../services/openaiService'

export default function ChatPage() {
  const { messages, addMessage } = useChatStore()
  const [loading, setLoading] = useState(false)

  const sendMessage = async (text: string) => {
    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user' as const,
      content: text,
      timestamp: new Date().toLocaleTimeString()
    }

    addMessage(userMessage)

    try {
      setLoading(true)

      const aiResponse = await askAI(text)

      addMessage({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toLocaleTimeString()
      })
    } catch (error) {
      addMessage({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Something went wrong while fetching AI response.',
        timestamp: new Date().toLocaleTimeString()
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <div className="h-full flex items-center justify-center text-slate-400 text-center">
              <div>
                <h2 className="text-4xl font-bold mb-4">
                  Welcome to AI Chat Pro
                </h2>
                <p>Start a conversation with AI.</p>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {loading && (
            <div className="bg-slate-800 p-4 rounded-2xl w-fit">
              AI is thinking...
            </div>
          )}
        </div>

        <ChatInput onSend={sendMessage} loading={loading} />
      </div>
    </div>
  )
}