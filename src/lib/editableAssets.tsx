import { useCallback, useEffect, useState } from "react";

export const ASSET_KEYS = {
  logo: "dream-nose-logo",
  profile: "dream-nose-profile",
  socials: "dream-nose-socials",
} as const;

const SYNC_EVENT = "dream-nose-assets-updated";

function emit(key: string) {
  window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key } }));
}

export function readAsset(key: string): string {
  try {
    return window.localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}

export function writeAsset(key: string, value: string) {
  try {
    if (value) window.localStorage.setItem(key, value);
    else window.localStorage.removeItem(key);
  } catch {
    /* quota / unavailable — caller may still hold in state */
  }
  emit(key);
}

export function useStoredAsset(key: string, fallback = ""): [string, (v: string) => void] {
  const [value, setValue] = useState<string>(fallback);

  useEffect(() => {
    setValue(readAsset(key) || fallback);
    const onSync = (e: Event) => {
      const d = (e as CustomEvent<{ key: string }>).detail;
      if (d?.key === key) setValue(readAsset(key) || fallback);
    };
    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener("storage", onSync);
    };
  }, [key, fallback]);

  const set = useCallback(
    (v: string) => {
      setValue(v || fallback);
      writeAsset(key, v);
    },
    [key, fallback],
  );

  return [value, set];
}

/** Read an image file as a downscaled JPEG data URL. */
export function readImageAsDataURL(
  file: File,
  maxDim = 1200,
  quality = 0.9,
): Promise<{ dataUrl: string; error?: string }> {
  return new Promise((resolve) => {
    if (!file.type.startsWith("image/")) {
      resolve({ dataUrl: "", error: "Please choose an image file (JPG, PNG or WebP)." });
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => resolve({ dataUrl: "", error: "Could not read that image." });
    reader.onload = () => {
      const raw = String(reader.result);
      const img = new Image();
      img.onerror = () => resolve({ dataUrl: "", error: "Could not load that image." });
      img.onload = () => {
        try {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve({ dataUrl: raw });
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          // Use PNG for images that might need transparency (logos), else JPEG
          const out =
            file.type === "image/png" || file.type === "image/webp"
              ? canvas.toDataURL("image/png")
              : canvas.toDataURL("image/jpeg", quality);
          resolve({ dataUrl: out });
        } catch {
          resolve({ dataUrl: raw });
        }
      };
      img.src = raw;
    };
    reader.readAsDataURL(file);
  });
}

export type SocialLinksMap = Record<string, string>;

export function readSocials(): SocialLinksMap {
  try {
    const raw = window.localStorage.getItem(ASSET_KEYS.socials);
    return raw ? (JSON.parse(raw) as SocialLinksMap) : {};
  } catch {
    return {};
  }
}

export function writeSocials(map: SocialLinksMap) {
  try {
    const cleaned: SocialLinksMap = {};
    for (const [k, v] of Object.entries(map)) {
      if (v && v.trim()) cleaned[k] = v.trim();
    }
    if (Object.keys(cleaned).length) {
      window.localStorage.setItem(ASSET_KEYS.socials, JSON.stringify(cleaned));
    } else {
      window.localStorage.removeItem(ASSET_KEYS.socials);
    }
  } catch {
    /* ignore */
  }
  emit(ASSET_KEYS.socials);
}

export function useSocials(): [SocialLinksMap, (label: string, href: string) => void] {
  const [map, setMap] = useState<SocialLinksMap>({});

  useEffect(() => {
    setMap(readSocials());
    const onSync = (e: Event) => {
      const d = (e as CustomEvent<{ key: string }>).detail;
      if (d?.key === ASSET_KEYS.socials) setMap(readSocials());
    };
    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener("storage", onSync);
    };
  }, []);

  const setOne = useCallback((label: string, href: string) => {
    const next = { ...readSocials() };
    if (href && href.trim()) next[label] = href.trim();
    else delete next[label];
    writeSocials(next);
    setMap(next);
  }, []);

  return [map, setOne];
}

export function normalizeSocialUrl(label: string, value: string): string {
  let v = value.trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  // handle @username shortcuts
  const user = v.replace(/^@/, "");
  const l = label.toLowerCase();
  if (l === "instagram") return `https://instagram.com/${user}`;
  if (l === "facebook") return `https://facebook.com/${user}`;
  if (l === "youtube") return v.startsWith("@") ? `https://youtube.com/${v}` : `https://youtube.com/${user}`;
  if (l === "tiktok") return `https://tiktok.com/@${user}`;
  if (l === "linkedin") return /linkedin\.com/i.test(v) ? `https://${v.replace(/^https?:\/\//i, "")}` : `https://linkedin.com/in/${user}`;
  return `https://${v}`;
}
