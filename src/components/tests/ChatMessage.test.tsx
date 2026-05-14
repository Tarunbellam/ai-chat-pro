import { render, screen } from '@testing-library/react'
import ChatMessage from '../ChatMessage'

describe('ChatMessage', () => {
  it('renders message text', () => {
    render(
      <ChatMessage
        message={{
          id: '1',
          role: 'assistant',
          content: 'Hello User',
          timestamp: '10:00 AM'
        }}
      />
    )

    expect(
      screen.getByText('Hello User')
    ).toBeInTheDocument()
  })
})