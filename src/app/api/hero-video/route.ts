import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const ROOT_VIDEO_FILES = ["6195524-uhd_3840_2160_25fps.mp4", "6196263-uhd_3840_2160_25fps.mp4"] as const;

export async function GET() {
  for (const fileName of ROOT_VIDEO_FILES) {
    try {
      const absolutePath = path.join(process.cwd(), fileName);
      const fileBuffer = await readFile(absolutePath);
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          "Content-Type": "video/mp4",
          "Cache-Control": "public, max-age=3600",
        },
      });
    } catch {
      continue;
    }
  }

  return NextResponse.json({ error: "Kein Hero-Video im Root gefunden" }, { status: 404 });
}
