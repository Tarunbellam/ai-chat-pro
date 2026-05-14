import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { Message } from '../types/chat'

interface Props {
  message: Message
}

export default function ChatMessage({ message }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-2xl max-w-3xl ${
        message.role === 'user'
          ? 'bg-blue-600 ml-auto'
          : 'bg-slate-800'
      }`}
    >
      <ReactMarkdown>{message.content}</ReactMarkdown>

      <div className="text-xs text-slate-300 mt-2">
        {message.timestamp}
      </div>
    </motion.div>
  )
}