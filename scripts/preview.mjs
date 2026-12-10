/**
 * Dev preview launcher.
 *
 * Vite serves on an internal port; a small proxy listens on $PORT (3000) and
 * forwards HTTP and HMR websockets. This keeps the public preview address
 * stable even when the dev server is restarted.
 */
import { spawn } from "node:child_process";
import http from "node:http";
import net from "node:net";

const PUBLIC_PORT = Number(process.env.PORT || 3000);
const INTERNAL_PORT = Number(process.env.INTERNAL_PORT || 3200);

const dev = spawn(
  "bun",
  ["run", "dev", "--", "--port", String(INTERNAL_PORT), "--host", "127.0.0.1", "--strictPort"],
  { stdio: "inherit", env: process.env },
);

const proxy = http.createServer((req, res) => {
  const upstream = http.request(
    {
      host: "127.0.0.1",
      port: INTERNAL_PORT,
      method: req.method,
      path: req.url,
      headers: req.headers,
    },
    (up) => {
      res.writeHead(up.statusCode || 502, up.headers);
      up.pipe(res);
    },
  );

  upstream.on("error", () => {
    res.writeHead(502, { "content-type": "text/plain" });
    res.end("Dev server is starting…");
  });

  req.pipe(upstream);
});

proxy.on("upgrade", (req, socket, head) => {
  const upstream = net.connect(INTERNAL_PORT, "127.0.0.1", () => {
    const lines = [`${req.method} ${req.url} HTTP/1.1`];
    for (const [key, value] of Object.entries(req.headers)) {
      lines.push(`${key}: ${value}`);
    }
    upstream.write(`${lines.join("\r\n")}\r\n\r\n`);
    if (head.length) upstream.write(head);
    upstream.pipe(socket);
    socket.pipe(upstream);
  });

  upstream.on("error", () => socket.destroy());
  socket.on("error", () => upstream.destroy());
});

proxy.listen(PUBLIC_PORT, "0.0.0.0", () => {
  console.log(`Preview proxy on http://0.0.0.0:${PUBLIC_PORT} → 127.0.0.1:${INTERNAL_PORT}`);
});

const shutdown = () => {
  dev.kill("SIGTERM");
  proxy.close();
  process.exit(0);
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
dev.on("exit", (code) => {
  proxy.close();
  process.exit(code ?? 0);
});
