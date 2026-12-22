import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";

const ASSETS_ROOT = path.resolve(process.cwd(), "assets");

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".bmp": "image/bmp",
  ".ico": "image/x-icon",
  ".tif": "image/tiff",
  ".tiff": "image/tiff",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".webm": "video/webm",
};

function makeEtag(stat: fs.Stats): string {
  return `"${stat.size.toString(16)}-${Math.trunc(stat.mtimeMs).toString(16)}"`;
}

async function resolveAsset(segments: string[] | undefined) {
  if (!segments || segments.length === 0) {
    return { error: new NextResponse("Not found", { status: 404 }) };
  }

  let decoded: string[];
  try {
    decoded = segments.map((s) => decodeURIComponent(s));
  } catch {
    return { error: new NextResponse("Bad request", { status: 400 }) };
  }

  const resolved = path.resolve(ASSETS_ROOT, ...decoded);
  if (!resolved.startsWith(ASSETS_ROOT + path.sep)) {
    return { error: new NextResponse("Forbidden", { status: 403 }) };
  }

  let stat: fs.Stats;
  try {
    stat = await fsp.stat(resolved);
  } catch {
    return { error: new NextResponse("Not found", { status: 404 }) };
  }

  if (!stat.isFile()) {
    return { error: new NextResponse("Not found", { status: 404 }) };
  }

  const ext = path.extname(resolved).toLowerCase();
  const contentType = MIME_TYPES[ext] ?? "application/octet-stream";
  const etag = makeEtag(stat);
  const lastModified = stat.mtime.toUTCString();

  return { resolved, stat, contentType, etag, lastModified };
}

function toWebStream(nodeStream: fs.ReadStream): ReadableStream<Uint8Array> {
  return Readable.toWeb(nodeStream) as unknown as ReadableStream<Uint8Array>;
}

export async function HEAD(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  const result = await resolveAsset(segments);
  if ("error" in result) return result.error;

  const { stat, contentType, etag, lastModified } = result;
  if (request.headers.get("if-none-match") === etag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  return new NextResponse(null, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(stat.size),
      "Accept-Ranges": "bytes",
      ETag: etag,
      "Last-Modified": lastModified,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  const result = await resolveAsset(segments);
  if ("error" in result) return result.error;

  const { resolved, stat, contentType, etag, lastModified } = result;
  const commonHeaders: Record<string, string> = {
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    ETag: etag,
    "Last-Modified": lastModified,
    "Cache-Control": "public, max-age=31536000, immutable",
  };

  if (request.headers.get("if-none-match") === etag) {
    return new NextResponse(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  const range = request.headers.get("range");
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (match) {
      const start = match[1] ? Number(match[1]) : 0;
      const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
      if (
        Number.isFinite(start) &&
        Number.isFinite(end) &&
        start >= 0 &&
        start <= end &&
        start < stat.size
      ) {
        const chunkSize = end - start + 1;
        const stream = fs.createReadStream(/*turbopackIgnore: true*/ resolved, {
          start,
          end,
          highWaterMark: 64 * 1024,
        });
        return new NextResponse(toWebStream(stream), {
          status: 206,
          headers: {
            ...commonHeaders,
            "Content-Range": `bytes ${start}-${end}/${stat.size}`,
            "Content-Length": String(chunkSize),
          },
        });
      }
      return new NextResponse("Requested range not satisfiable", {
        status: 416,
        headers: {
          "Content-Range": `bytes */${stat.size}`,
        },
      });
    }
  }

  const stream = fs.createReadStream(/*turbopackIgnore: true*/ resolved, {
    highWaterMark: 64 * 1024,
  });
  return new NextResponse(toWebStream(stream), {
    status: 200,
    headers: {
      ...commonHeaders,
      "Content-Length": String(stat.size),
    },
  });
}
