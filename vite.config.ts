import { defineConfig, lazyPlugins } from "vite-plus";
import react from "@vitejs/plugin-react";
import { appendFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Development-only stand-in for the Worker endpoint at worker/index.ts.
 * Accepts the same JSON body and logs it to artifacts/enquiries.log so the
 * form can be exercised locally. Production delivery is handled by the Worker.
 */
function devEnquiryEndpoint() {
  return {
    name: "dev-enquiry-endpoint",
    configureServer(server: { middlewares: { use: Function } }) {
      server.middlewares.use("/api/enquiry", (req: any, res: any) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify({ ok: false, error: "method_not_allowed" }));
          return;
        }

        let raw = "";
        req.on("data", (chunk: Buffer) => {
          raw += chunk.toString();
          if (raw.length > 32_000) req.destroy();
        });

        req.on("end", async () => {
          try {
            const body = JSON.parse(raw || "{}");
            if (!body.name || !body.email || !body.interest || body.consent !== true) {
              res.statusCode = 422;
              res.setHeader("content-type", "application/json");
              res.end(JSON.stringify({ ok: false, error: "invalid_enquiry" }));
              return;
            }

            const dir = path.resolve("artifacts");
            await mkdir(dir, { recursive: true });
            await appendFile(
              path.join(dir, "enquiries.log"),
              `${new Date().toISOString()} ${JSON.stringify(body)}\n`,
            );

            res.statusCode = 200;
            res.setHeader("content-type", "application/json");
            res.end(JSON.stringify({ ok: true, delivered: false, mode: "dev-log" }));
          } catch {
            res.statusCode = 400;
            res.setHeader("content-type", "application/json");
            res.end(JSON.stringify({ ok: false, error: "invalid_json" }));
          }
        });
      });
    },
  };
}


/**
 * Development-only logo drop page at /__logo.
 *
 * Chat attachments never reach this machine, so this gives the owner a direct
 * way to place the official artwork: open the page, pick the file, and the
 * browser downscales it to a square PNG and writes it to
 * `src/assets/brand/logo.png`, where `src/brand.ts` picks it up automatically.
 *
 * Never runs in a production build — it lives in the Vite dev server only.
 */
const LOGO_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>Add the academy logo</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body {
    margin: 0; min-height: 100vh; display: grid; place-items: center;
    background: #f8f4e9; color: #191510; padding: 24px;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  main { width: min(520px, 100%); }
  h1 { font-size: 26px; line-height: 1.15; letter-spacing: -0.02em; margin: 0 0 8px; }
  p { font-size: 15px; line-height: 1.6; color: #3d3629; margin: 0 0 18px; }
  .drop {
    display: grid; place-items: center; gap: 10px; padding: 40px 20px;
    border: 2px dashed #c9a24a; border-radius: 4px; background: #fdfaf2;
    text-align: center; cursor: pointer; transition: background .2s, border-color .2s;
  }
  .drop:hover, .drop.over { background: #f4ead2; border-color: #8a6a1f; }
  .drop strong { font-size: 17px; }
  .drop span { font-size: 13px; color: #7a6f5c; }
  input[type=file] { position: absolute; width: 1px; height: 1px; opacity: 0; }
  img.preview {
    width: 100%; max-width: 260px; aspect-ratio: 1; object-fit: contain;
    background: #fff; border: 1px solid #e3d9bf; border-radius: 50%;
  }
  .ok { color: #2f6b3a; font-weight: 600; margin-top: 14px; }
  .err { color: #a5342a; font-weight: 600; margin-top: 14px; }
  .hint { margin-top: 18px; font-size: 13px; color: #7a6f5c; }
</style>
</head>
<body>
<main>
  <h1>Add the Unique Education Academy logo</h1>
  <p>Choose the image you want on the website. It is saved into the project
     folder here, cropped square and resized automatically — nothing else to do.</p>

  <label class="drop" id="drop">
    <strong>Choose the logo file</strong>
    <span>PNG, JPG or WebP · tap here on your phone</span>
    <input type="file" id="file" accept="image/png,image/jpeg,image/webp" />
  </label>

  <div id="out"></div>
  <p class="hint">Use the full seal artwork on a plain or white background.
     Avoid WhatsApp "photo" copies if the edges get cropped — a saved file is best.</p>
</main>
<script>
const drop = document.getElementById("drop");
const input = document.getElementById("file");
const out = document.getElementById("out");

async function send(file) {
  out.innerHTML = '<p class="hint">Reading the image…</p>';
  try {
    const bitmap = await createImageBitmap(file);
    const side = Math.min(bitmap.width, bitmap.height);
    const size = 640;
    const canvas = document.createElement("canvas");
    canvas.width = size; canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fdfaf2";
    ctx.fillRect(0, 0, size, size);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);
    const dataUrl = canvas.toDataURL("image/png");

    const res = await fetch("/__logo", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ dataUrl }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "save failed");
    out.innerHTML =
      '<img class="preview" src="' + dataUrl + '" alt="Saved logo" />' +
      '<p class="ok">Saved to ' + data.path + ' (' + data.bytes.toLocaleString() + " bytes)</p>" +
      '<p class="hint">Reload the website to see it in the header. Tell the assistant it is uploaded and it will rebuild.</p>';
  } catch (err) {
    out.innerHTML = '<p class="err">Could not read that file. ' +
      'If it is an iPhone HEIC photo, take a screenshot of the logo and choose that instead, or export it as JPG/PNG.</p>';
  }
}

input.addEventListener("change", () => { if (input.files[0]) send(input.files[0]); });
["dragenter", "dragover"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add("over"); }));
["dragleave", "drop"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", e => { const f = e.dataTransfer?.files?.[0]; if (f) send(f); });
</script>
</body>
</html>`;

function devLogoDrop() {
  return {
    name: "dev-logo-drop",
    configureServer(server: {
      middlewares: { use: Function };
      watcher: { add: Function; emit: Function };
      moduleGraph: { invalidateAll: Function };
      ws: { send: Function };
    }) {
      server.middlewares.use(async (req: any, res: any, next: Function) => {
        const url = String(req.url || "");
        if (!url.startsWith("/__logo")) return next();

        if (req.method === "GET") {
          res.statusCode = 200;
          res.setHeader("content-type", "text/html; charset=utf-8");
          res.end(LOGO_PAGE);
          return;
        }

        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end("Method not allowed");
          return;
        }

        let raw = "";
        req.on("data", (chunk: Buffer) => {
          raw += chunk.toString();
          if (raw.length > 12_000_000) req.destroy();
        });

        req.on("end", async () => {
          try {
            const { dataUrl } = JSON.parse(raw || "{}");
            const match = /^data:image\/png;base64,(.+)$/.exec(String(dataUrl || ""));
            if (!match) throw new Error("bad_image");

            const buffer = Buffer.from(match[1], "base64");
            if (buffer.length < 2000) throw new Error("too_small");
            if (buffer.length > 4_000_000) throw new Error("too_large");

            const dir = path.resolve("src/assets/brand");
            await mkdir(dir, { recursive: true });
            const target = path.join(dir, "logo.png");
            await writeFile(target, buffer);

            // Nudge Vite so the newly added file enters the module graph and
            // the running dev server serves the new logo without a restart.
            try {
              server.watcher.add(target);
              server.watcher.emit("add", target);
              server.moduleGraph.invalidateAll();
              server.ws.send({ type: "full-reload" });
            } catch {
              /* reload is a convenience, never a requirement */
            }

            res.statusCode = 200;
            res.setHeader("content-type", "application/json");
            res.end(
              JSON.stringify({
                ok: true,
                path: "src/assets/brand/logo.png",
                bytes: buffer.length,
              }),
            );
          } catch (error) {
            res.statusCode = 400;
            res.setHeader("content-type", "application/json");
            res.end(
              JSON.stringify({
                ok: false,
                error: error instanceof Error ? error.message : "save_failed",
              }),
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  fmt: {},
  lint: {
    plugins: ["react", "typescript", "oxc"],
    rules: {
      "react/rules-of-hooks": "error",
      "react/only-export-components": ["warn", { allowConstantExport: true }],
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    options: { typeAware: true, typeCheck: true },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
  },
  plugins: lazyPlugins(() => [react(), devEnquiryEndpoint(), devLogoDrop()]),
  server: {
    allowedHosts: process.env.FREECODE_PREVIEW_HOST ? [process.env.FREECODE_PREVIEW_HOST] : [],
    watch: {
      // The delivery copy of the project lives here; watching it would reload
      // the dev server on every file change and pick up its own tsconfig.
      ignored: ["**/github-upload/**", "**/artifacts/**"],
    },
  },
});
