import axios from 'axios'

const API_URL = 'https://api.openai.com/v1/chat/completions'

export const askAI = async (message: string) => {
  const response = await axios.post(
    API_URL,
    {
      model: 'gpt-5.4-mini',
      messages: [{ role: 'user', content: message }]
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer AUTH_KEY`
      }
    }
  )

  return response.data.choices[0].message.content
}