import type { VercelRequest, VercelResponse } from "@vercel/node";
import { put, list, del } from "@vercel/blob";

const BLOB_KEY = "diary/diary.json";

async function getDiaryBlobUrl(): Promise<string | null> {
  try {
    const { blobs } = await list({ prefix: "diary/" });
    const found = blobs.find((b) => b.pathname === BLOB_KEY);
    return found ? found.url : null;
  } catch {
    return null;
  }
}

async function readDiary(): Promise<any[] | null> {
  try {
    const url = await getDiaryBlobUrl();
    if (!url) return null;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data)) return data;
    return null;
  } catch {
    return null;
  }
}

async function writeDiary(pages: any[]): Promise<boolean> {
  try {
    const oldUrl = await getDiaryBlobUrl();
    if (oldUrl) {
      await del(oldUrl);
    }
    await put(BLOB_KEY, JSON.stringify(pages), {
      access: "public",
      addRandomSuffix: false,
      contentType: "application/json",
    });
    return true;
  } catch {
    return false;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    const pages = await readDiary();
    if (pages) {
      return res.json({ success: true, pages });
    } else {
      return res.json({ success: true, pages: null });
    }
  }

  if (req.method === "POST") {
    const { pages } = req.body;
    if (!Array.isArray(pages)) {
      return res
        .status(400)
        .json({ success: false, error: "Invalid data: pages must be an array" });
    }
    const ok = await writeDiary(pages);
    if (ok) {
      return res.json({ success: true });
    } else {
      return res
        .status(500)
        .json({ success: false, error: "Failed to save diary" });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
