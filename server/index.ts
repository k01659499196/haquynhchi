import express from "express";
import { createServer } from "http";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to store diary data (local file-based fallback for dev)
const DATA_DIR = path.resolve(__dirname, "..", "data");
const DIARY_FILE = path.join(DATA_DIR, "diary.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readDiary(): any[] | null {
  try {
    if (fs.existsSync(DIARY_FILE)) {
      const raw = fs.readFileSync(DIARY_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    /* ignore read errors */
  }
  return null;
}

function writeDiary(pages: any[]): boolean {
  try {
    ensureDataDir();
    fs.writeFileSync(DIARY_FILE, JSON.stringify(pages, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}

// ===== Vercel Blob support (used when BLOB_READ_WRITE_TOKEN is set) =====
let blobAvailable = false;
let blobPut: any = null;
let blobList: any = null;
let blobDel: any = null;

async function initBlob() {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await import("@vercel/blob");
      blobPut = blob.put;
      blobList = blob.list;
      blobDel = blob.del;
      blobAvailable = true;
      console.log("Vercel Blob storage initialized");
    } catch {
      console.log("@vercel/blob not available, using file-based storage");
    }
  }
}

const BLOB_KEY = "diary/diary.json";

async function readDiaryBlob(): Promise<any[] | null> {
  if (!blobAvailable) return null;
  try {
    const { blobs } = await blobList({ prefix: "diary/" });
    const found = blobs.find((b: any) => b.pathname === BLOB_KEY);
    if (!found) return null;
    const res = await fetch(found.url);
    if (!res.ok) return null;
    const data = await res.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

async function writeDiaryBlob(pages: any[]): Promise<boolean> {
  if (!blobAvailable) return false;
  try {
    const { blobs } = await blobList({ prefix: "diary/" });
    const found = blobs.find((b: any) => b.pathname === BLOB_KEY);
    if (found) await blobDel(found.url);
    await blobPut(BLOB_KEY, JSON.stringify(pages), {
      access: "public",
      addRandomSuffix: false,
      contentType: "application/json",
    });
    return true;
  } catch {
    return false;
  }
}

async function startServer() {
  await initBlob();

  const app = express();
  const server = createServer(app);

  // Parse JSON body
  app.use(express.json({ limit: "5mb" }));

  // ===== DIARY API =====

  // GET /api/diary - Đọc nhật ký
  app.get("/api/diary", async (_req, res) => {
    // Try Blob first, then file
    if (blobAvailable) {
      const pages = await readDiaryBlob();
      if (pages) {
        res.json({ success: true, pages });
        return;
      }
    }
    const pages = readDiary();
    if (pages) {
      res.json({ success: true, pages });
    } else {
      res.json({ success: true, pages: null });
    }
  });

  // POST /api/diary - Lưu nhật ký
  app.post("/api/diary", async (req, res) => {
    const { pages } = req.body;
    if (!Array.isArray(pages)) {
      res.status(400).json({ success: false, error: "Invalid data: pages must be an array" });
      return;
    }

    // Save to Blob if available
    if (blobAvailable) {
      const ok = await writeDiaryBlob(pages);
      if (ok) {
        // Also save locally as backup
        writeDiary(pages);
        res.json({ success: true });
        return;
      }
    }

    // Fallback to file
    const ok = writeDiary(pages);
    if (ok) {
      res.json({ success: true });
    } else {
      res.status(500).json({ success: false, error: "Failed to save diary" });
    }
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
