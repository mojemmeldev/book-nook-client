/**
 * Upload a book cover image.
 *
 * Uses ImgBB when an API key is configured (NEXT_PUBLIC_IMGBB_API_KEY).
 * The key is safe to expose in client-side uploads for this assignment.
 * If no key is configured, falls back to a local data URL so the app
 * still works in development (but the README/.env.example documents the key).
 */
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

export class ImageUploadError extends Error {}

export async function uploadImage(file: File): Promise<string> {
  if (!file || file.size === 0) {
    throw new ImageUploadError("Please select an image file.");
  }
  if (file.size > MAX_IMAGE_SIZE) {
    throw new ImageUploadError("Image must be 5 MB or smaller.");
  }

  const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (file.type && !allowed.includes(file.type)) {
    throw new ImageUploadError("Please upload a PNG, JPG, WEBP, or GIF image.");
  }

  const apiKey =
    process.env.NEXT_PUBLIC_IMGBB_API_KEY ||
    process.env.NEXT_PUBLIC_IMAGE_HOSTING_KEY ||
    "";

  if (apiKey) {
    const body = new FormData();
    body.append("image", file);

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      body,
    });

    const json = (await response.json().catch(() => null)) as
      | { data?: { url?: string; display_url?: string }; error?: { message?: string } }
      | null;

    if (!response.ok) {
      throw new ImageUploadError(json?.error?.message || "Uploading the image to ImgBB failed.");
    }

    const url = json?.data?.display_url ?? json?.data?.url;
    if (!url) {
      throw new ImageUploadError("ImgBB did not return an image URL.");
    }
    return url;
  }

  // No API key configured — keep the image inline so local dev still works.
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new ImageUploadError("Failed to read the selected image."));
    reader.readAsDataURL(file);
  });
  return dataUrl;
}
