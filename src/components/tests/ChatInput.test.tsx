import { render, screen, fireEvent } from '@testing-library/react'
import ChatInput from '../ChatInput'

describe('ChatInput', () => {
  it('renders input field', () => {
    render(
      <ChatInput
        onSend={() => {}}
        loading={false}
      />
    )

    expect(
      screen.getByPlaceholderText('Ask anything...')
    ).toBeInTheDocument()
  })

  it('calls onSend when button clicked', () => {
    const mockSend = vi.fn()

    render(
      <ChatInput
        onSend={mockSend}
        loading={false}
      />
    )

    const input =
      screen.getByPlaceholderText('Ask anything...')

    fireEvent.change(input, {
      target: { value: 'Hello AI' }
    })

    fireEvent.click(screen.getByRole('button'))

    expect(mockSend).toHaveBeenCalled()
  })
})