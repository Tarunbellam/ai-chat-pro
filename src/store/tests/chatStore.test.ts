import { useChatStore } from '../chatStore'

describe('chatStore', () => {
  it('adds message', () => {
    useChatStore.getState().addMessage({
      id: '1',
      role: 'user',
      content: 'Hello',
      timestamp: '10:00'
    })

    expect(
      useChatStore.getState().messages.length
    ).toBe(1)
  })
})