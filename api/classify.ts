import { handleClassify } from '../server/classify.js'

// Node's process.env, typed locally so the function needs no @types/node.
declare const process: { env: Record<string, string | undefined> }

// Vercel serverless function. Set LLM_API_KEYS (and optionally LLM_BASE_URL, LLM_MODEL)
// in the Vercel project settings; the key never ships to the browser.
export async function POST(request: Request): Promise<Response> {
  return handleClassify(request, process.env)
}

// Preflight for the Android app, which calls this API from its own origin.
export async function OPTIONS(request: Request): Promise<Response> {
  return handleClassify(request, process.env)
}
