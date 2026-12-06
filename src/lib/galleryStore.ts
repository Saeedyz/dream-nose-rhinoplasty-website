export const GALLERY_CATEGORIES = [
  "Primary Rhinoplasty",
  "Septorhinoplasty",
  "Revision",
  "Nasal Trauma",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export type GalleryCase = {
  id: string;
  category: GalleryCategory;
  before: string; // data URL
  after: string; // data URL
  note: string;
  createdAt: number;
};

const DB_NAME = "dream-nose-gallery";
const STORE = "cases";
const DB_VERSION = 1;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("Storage is not available in this browser."));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Could not open gallery storage."));
  });
}

export async function getAllCases(): Promise<GalleryCase[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = () => {
      const items = (req.result as GalleryCase[]) || [];
      items.sort((a, b) => b.createdAt - a.createdAt);
      resolve(items);
    };
    req.onerror = () => reject(req.error);
    tx.oncomplete = () => db.close();
  });
}

export async function saveCase(item: GalleryCase): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(item);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteCase(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => reject(tx.error);
  });
}

export function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `case-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Read an image file and downscale it to keep storage/browser memory reasonable. */
export function readImageFile(
  file: File,
): Promise<{ dataUrl: string; error?: string }> {
  return new Promise((resolve) => {
    if (!file.type.startsWith("image/")) {
      resolve({ dataUrl: "", error: "Please choose a JPG, PNG or WebP image." });
      return;
    }
    const reader = new FileReader();
    reader.onerror = () =>
      resolve({ dataUrl: "", error: "That image could not be read. Please try another file." });
    reader.onload = () => {
      const raw = String(reader.result);
      const img = new Image();
      img.onerror = () =>
        resolve({ dataUrl: "", error: "That image could not be loaded. Please try another file." });
      img.onload = () => {
        try {
          const MAX = 1400;
          const scale = Math.min(1, MAX / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ dataUrl: raw });
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve({ dataUrl: canvas.toDataURL("image/jpeg", 0.88) });
        } catch {
          resolve({ dataUrl: raw });
        }
      };
      img.src = raw;
    };
    reader.readAsDataURL(file);
  });
}
