import type { IncomingMessage, ServerResponse } from "node:http";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { GET, POST } from "./api/chat.ts";

/** Локально /api/chat обслуговує той самий код, що й на Vercel. */
function api(): Plugin {
  const handle = async (req: IncomingMessage, res: ServerResponse) => {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const post = req.method === "POST";
    const request = new Request(`http://${req.headers.host}/api/chat`, {
      method: req.method,
      headers: Object.entries(req.headers).filter((h): h is [string, string] => typeof h[1] === "string"),
      body: post ? Buffer.concat(chunks) : undefined,
    });
    const r = post ? await POST(request) : GET();
    res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text());
  };
  return {
    name: "api-chat",
    configureServer: (s) => void s.middlewares.use("/api/chat", handle),
    configurePreviewServer: (s) => void s.middlewares.use("/api/chat", handle),
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "GEMINI_");
  for (const [k, v] of Object.entries(env)) process.env[k] ??= v;
  return { base: "./", plugins: [react(), tailwindcss(), api()] };
});
