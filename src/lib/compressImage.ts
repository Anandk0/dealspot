/**
 * Client-side image preparation for every upload.
 *
 * The server accepts only JPG/PNG (magic-byte checked), max 5 MB per file.
 * Phones also produce HEIC/WebP and huge PNG screenshots, so every image is
 * decoded in the browser, resized to a long edge of MAX_DIMENSION and
 * re-encoded as JPEG (quality 0.80). A typical result is well under 1.5 MB.
 *
 * PNG is kept only when the caller asks for it (`keepPng`, e.g. category
 * icons where transparency matters); it is still resized and held under 5 MB.
 *
 * `prepareImages` returns the usable files plus bilingual error messages for
 * files that could not be decoded or are still over 5 MB. Those files must not
 * be uploaded. `compressImages` is the legacy wrapper that drops bad files.
 */
const MAX_DIMENSION = 1800;
const JPEG_QUALITY = 0.8;
const MAX_BYTES = 5 * 1024 * 1024;
const SAFE_BYTES = 4.8 * 1024 * 1024; // headroom under the server's 5 MB cap
const SKIP_JPEG_BYTES = 300 * 1024; // small JPEGs are already fine

export const MSG_PHOTO_TOO_LARGE = "ಫೋಟೋ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ (Photo is too large)";
export const MSG_PHOTO_TYPE = "ಕೇವಲ JPG/PNG ಫೋಟೋಗಳು (Only JPG/PNG photos)";

export interface PrepareOptions {
  /** Keep PNG output (for transparency). Non-PNG inputs still become JPEG. */
  keepPng?: boolean;
}

export interface PrepareResult {
  files: File[];
  errors: string[];
}

class PrepareError extends Error {}
// Files this module already produced; never re-encoded a second time.
const prepared = new WeakSet<File>();
async function isRealJpeg(file: File): Promise<boolean> {
  const b = new Uint8Array(await file.slice(0, 3).arrayBuffer());
  return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
}

function undecodable(name: string) {
  return new PrepareError(
    `ಈ ಫೋಟೋ ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ, JPG/PNG ಬಳಸಿ: ${name} (Could not read this photo, please use JPG/PNG: ${name})`,
  );
}

function tooLarge(name: string) {
  return new PrepareError(`${MSG_PHOTO_TOO_LARGE}: ${name}`);
}

type Decoded = { source: CanvasImageSource; width: number; height: number; close: () => void };

async function decode(file: File): Promise<Decoded> {
  if (typeof createImageBitmap === "function") {
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { source: bmp, width: bmp.width, height: bmp.height, close: () => bmp.close() };
    } catch {
      // fall through to <img> decoding
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("decode"));
      img.src = url;
    });
    return { source: img, width: img.naturalWidth, height: img.naturalHeight, close: () => {} };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

async function render(d: Decoded, maxEdge: number, type: "image/jpeg" | "image/png", quality?: number) {
  let { width, height } = d;
  const longEdge = Math.max(width, height);
  if (longEdge > maxEdge) {
    const ratio = maxEdge / longEdge;
    width = Math.max(1, Math.round(width * ratio));
    height = Math.max(1, Math.round(height * ratio));
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  if (type === "image/jpeg") {
    // JPEG has no alpha; paint white so transparent PNGs don't turn black.
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(d.source, 0, 0, width, height);
  return toBlob(canvas, type, quality);
}

/** Prepare one file. Throws PrepareError (bilingual message) when unusable. */
async function prepareOne(file: File, opts: PrepareOptions): Promise<File> {
  if (!file.type.startsWith("image/") && !/\.(jpe?g|png|webp|heic|heif)$/i.test(file.name)) {
    throw new PrepareError(`${MSG_PHOTO_TYPE}: ${file.name}`);
  }
  if (prepared.has(file)) return file;
  const wantPng = !!opts.keepPng && (file.type === "image/png" || /\.png$/i.test(file.name));
  const baseName = file.name.replace(/\.[^.]+$/, "") || "photo";

  let d: Decoded;
  try {
    d = await decode(file);
  } catch {
    throw undecodable(file.name);
  }
  if (!d.width || !d.height) {
    d.close();
    throw undecodable(file.name);
  }

  try {
    // Small, real JPEGs within the size limit keep their bytes (no extra lossy pass).
    if (
      !wantPng &&
      file.size <= SKIP_JPEG_BYTES &&
      Math.max(d.width, d.height) <= MAX_DIMENSION &&
      (await isRealJpeg(file))
    ) {
      prepared.add(file);
      return file;
    }
    if (wantPng) {
      for (const edge of [MAX_DIMENSION, 1200, 800]) {
        const blob = await render(d, edge, "image/png");
        if (blob && blob.size <= SAFE_BYTES) {
          const out = new File([blob], `${baseName}.png`, { type: "image/png" });
          prepared.add(out);
          return out;
        }
      }
      throw tooLarge(file.name);
    }
    for (const [edge, q] of [
      [MAX_DIMENSION, JPEG_QUALITY],
      [1400, 0.7],
      [1000, 0.6],
    ] as const) {
      const blob = await render(d, edge, "image/jpeg", q);
      if (!blob) throw undecodable(file.name);
      if (blob.size <= SAFE_BYTES) {
        const out = new File([blob], `${baseName}.jpg`, { type: "image/jpeg" });
        prepared.add(out);
        return out;
      }
    }
    throw tooLarge(file.name);
  } finally {
    d.close();
  }
}

/** Resize/convert every file. Bad files are reported in `errors`, never returned. */
export async function prepareImages(files: File[], opts: PrepareOptions = {}): Promise<PrepareResult> {
  const out: PrepareResult = { files: [], errors: [] };
  if (!files || files.length === 0) return out;
  const results = await Promise.all(
    files.map((f) =>
      prepareOne(f, opts).then(
        (file) => ({ file }),
        (err: unknown) => ({ error: err instanceof PrepareError ? err.message : undecodable(f.name).message }),
      ),
    ),
  );
  for (const r of results) {
    if ("file" in r) out.files.push(r.file);
    else out.errors.push(r.error);
  }
  return out;
}

/** Legacy wrapper: returns only the files that could be prepared. */
export async function compressImages(files: File[]): Promise<File[]> {
  return (await prepareImages(files)).files;
}

export async function compressImage(file: File): Promise<File | null> {
  return (await prepareImages([file])).files[0] ?? null;
}
