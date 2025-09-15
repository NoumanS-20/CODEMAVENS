import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'

function openAiProxy(apiKeyFromEnv?: string): Plugin {
  const resolvedKey = apiKeyFromEnv
  return {
    name: 'openai-proxy',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        const startedAt = Date.now()
        const log = (...args: any[]) => console.log('[openai-proxy]', ...args)
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method Not Allowed')
          return
        }

        const apiKey = resolvedKey || process.env.OPENAI_API_KEY
        if (!apiKey) {
          res.statusCode = 500
          const msg = 'Missing OPENAI_API_KEY in environment (.env or shell)'
          log(msg)
          res.end(JSON.stringify({ error: msg }))
          return
        }

        let body = ''
        req.on('data', (chunk) => (body += chunk))
        req.on('end', async () => {
          try {
            log('request → OpenAI /chat/completions')
            const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${apiKey}`,
              },
              body,
            })

            const text = await upstream.text()
            log('response ←', upstream.status, `${Date.now() - startedAt}ms`)
            if (!upstream.ok) {
              log('error body:', text)
            }
            res.statusCode = upstream.status
            res.setHeader('Content-Type', 'application/json')
            res.end(text)
          } catch (e: any) {
            log('proxy exception:', e?.message)
            res.statusCode = 500
            res.end(JSON.stringify({ error: e?.message || 'Proxy error' }))
          }
        })
      })
    },
  }
}

// Single default export that loads env and configures the proxy
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = env.OPENAI_API_KEY || env.VITE_OPENAI_API_KEY
  return {
    plugins: [react(), openAiProxy(apiKey)],
  }
})