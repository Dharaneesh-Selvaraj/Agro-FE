/**
 * Resizes and compresses oversized image files client-side so uploads stay
 * well below Vercel's 4.5 MB serverless function request body limit.
 */
export async function compressImageFile(
  file,
  { maxDimension = 1600, targetBytes = 2 * 1024 * 1024 } = {}
) {
  if (
    !file ||
    !file.type?.startsWith("image/") ||
    file.type === "image/gif" ||
    file.type === "image/svg+xml" ||
    file.size <= 800 * 1024
  ) {
    return file;
  }

  try {
    const objectUrl = URL.createObjectURL(file);
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = objectUrl;
    });
    URL.revokeObjectURL(objectUrl);

    let { width, height } = img;
    if (width > maxDimension || height > maxDimension) {
      const ratio = Math.min(maxDimension / width, maxDimension / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, width, height);

    const qualities = [0.85, 0.72, 0.58, 0.45];
    let bestBlob = null;

    for (const quality of qualities) {
      const blob = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", quality)
      );
      if (!blob) continue;
      bestBlob = blob;
      if (blob.size <= targetBytes) break;
    }

    if (!bestBlob || bestBlob.size >= file.size) {
      return file;
    }

    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([bestBlob], `${baseName}.jpg`, { type: "image/jpeg" });
  } catch {
    return file;
  }
}

/**
 * Compresses and uploads an image file to `/api/upload`, handling non-JSON
 * error responses (e.g., 413 Content Too Large) gracefully.
 */
export async function uploadImageFile(file) {
  const preparedFile = await compressImageFile(file);
  const data = new FormData();
  data.append("file", preparedFile);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: data,
  });

  const rawText = await res.text();
  let json = null;
  try {
    json = JSON.parse(rawText);
  } catch {
    if (res.status === 413) {
      throw new Error("Image file is too large (max ~4 MB). Please choose a smaller image.");
    }
    throw new Error(rawText || `Upload failed with status ${res.status}`);
  }

  if (!res.ok || !json?.success) {
    throw new Error(json?.error || `Upload failed with status ${res.status}`);
  }

  return json.imageUrl;
}
