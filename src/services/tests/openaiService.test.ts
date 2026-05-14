import axios from 'axios'
import { askAI } from '../openaiService'

vi.mock('axios')

describe('openaiService', () => {
  it('returns AI response', async () => {
    ;(axios.post as any).mockResolvedValue({
      data: {
        choices: [
          {
            message: {
              content: 'AI Response'
            }
          }
        ]
      }
    })

    const result = await askAI('Hello')

    expect(result).toBe('AI Response')
  })
})