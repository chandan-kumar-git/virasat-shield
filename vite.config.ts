import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { handleClassify } from './server/classify.ts'

// Serves /api/classify during `npm run dev` with the same handler Vercel runs
// in production, so the LLM key stays on the server in both places.
function apiDevProxy(env: Record<string, string>): Plugin {
  return {
    name: 'virasat-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/classify', async (req, res) => {
        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk as Buffer)
        const request = new Request('http://localhost/api/classify', {
          method: req.method,
          headers: { 'content-type': 'application/json', origin: req.headers.origin ?? '' },
          body: req.method === 'POST' ? Buffer.concat(chunks).toString('utf8') : undefined,
        })
        const response = await handleClassify(request, env)
        res.statusCode = response.status
        response.headers.forEach((value, key) => res.setHeader(key, value))
        res.end(await response.text())
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), apiDevProxy(env)],
    build: {
      // The largest chunk is the password checker's word dictionary (~600 kB gzip). It is
      // lazy-loaded only on the password tool page, so it does not affect first load.
      chunkSizeWarningLimit: 1300,
    },
  }
})
