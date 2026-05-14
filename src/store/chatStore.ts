import { create } from 'zustand'
import { Message } from '../types/chat'

interface ChatState {
  messages: Message[]
  addMessage: (message: Message) => void
  clearMessages: () => void
}

export const useChatStore = create<ChatState>((set) => ({
  messages: JSON.parse(localStorage.getItem('messages') || '[]'),

  addMessage: (message) =>
    set((state) => {
      const updated = [...state.messages, message]
      localStorage.setItem('messages', JSON.stringify(updated))
      return { messages: updated }
    }),

  clearMessages: () => {
    localStorage.removeItem('messages')
    set({ messages: [] })
  }
}))