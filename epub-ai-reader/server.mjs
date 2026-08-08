import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const port = Number(process.env.PORT || 3000);
const apiKey = process.env.DEEPSEEK_API_KEY;
const mimeTypes = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/chat") {
    if (!apiKey) {
      res.writeHead(503, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Server is missing DEEPSEEK_API_KEY." }));
    }
    try {
      const payload = await readBody(req);
      const upstream = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify(payload),
      });
      const body = await upstream.text();
      res.writeHead(upstream.status, { "Content-Type": "application/json" });
      return res.end(body);
    } catch {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Invalid API request." }));
    }
  }

  if (req.method !== "GET") {
    res.writeHead(405);
    return res.end();
  }
  const requestPath = req.url === "/" ? "/index.html" : req.url;
  if (requestPath.includes("..")) {
    res.writeHead(400);
    return res.end();
  }
  try {
    const file = await readFile(join(process.cwd(), requestPath));
    res.writeHead(200, { "Content-Type": mimeTypes[extname(requestPath)] || "application/octet-stream" });
    res.end(file);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(port, () => console.log(`Open http://localhost:${port}`));
