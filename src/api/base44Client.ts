import { createClient } from '@base44/sdk'

export const base44 = createClient({
  appId: '69e237894aa4253a0f3e13e5',
  headers: {
    api_key: '8c163b7d881d4bd7a1da577863cddd8b',
  },
})

export const { entities } = base44
