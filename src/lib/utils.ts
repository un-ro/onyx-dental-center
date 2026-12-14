import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const ONYX_WHATSAPP_NUMBER = "6281286632240";
export const ONYX_WHATSAPP_DISPLAY = "+62 812-8663-2240";

export const ONYX_WHATSAPP_MESSAGES = {
  en: "Hi Onyx Dental Center, I would like to consult and book a dental session.",
  id: "Halo Onyx Dental Center, saya ingin konsultasi dan reservasi jadwal perawatan gigi.",
} as const;

const LEGACY_PLACEHOLDER_MESSAGES = new Set(["Hi, ONYX...", "Hi ONYX..."]);

export function isIndonesianPath(pathname?: string | null): boolean {
  if (!pathname) return false;
  return (
    pathname.startsWith("/dokter-gigi") ||
    pathname.startsWith("/blogs/id") ||
    pathname.startsWith("/location/klinik-gigi")
  );
}

export function whatsappLink(phoneNo: string, message: string) {
  // Remove any non-numeric characters and fall back to canonical clinic number if empty
  const cleanNumber = phoneNo.replace(/\D/g, "") || ONYX_WHATSAPP_NUMBER;
  const encodedMsg = encodeURIComponent(message);

  // Add country code if not present
  const numberWithCode = cleanNumber.startsWith("62")
    ? cleanNumber
    : `62${cleanNumber.startsWith("0") ? cleanNumber.slice(1) : cleanNumber}`;

  return `https://wa.me/${numberWithCode}?text=${encodedMsg}`;
}

export function getWhatsappUrl(options?: {
  settings?: Partial<Setting> | null;
  locale?: "en" | "id";
  message?: string;
  useLocaleMessage?: boolean;
}): string {
  const locale = options?.locale ?? "en";
  const phone =
    options?.settings?.socials?.whatsapp?.trim() || ONYX_WHATSAPP_NUMBER;
  const cmsMessage = options?.settings?.socials?.whatsappMessage?.trim();
  const hasCustomCmsMessage =
    Boolean(cmsMessage) && !LEGACY_PLACEHOLDER_MESSAGES.has(cmsMessage!);

  const resolvedMessage =
    options?.message ??
    (!options?.useLocaleMessage && hasCustomCmsMessage
      ? cmsMessage!
      : ONYX_WHATSAPP_MESSAGES[locale]);

  return whatsappLink(phone, resolvedMessage);
}

// Animated SVG data URL for next/image `placeholder` (Next.js shimmer example)
export function shimmer(w: number, h: number) {
  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g"><stop stop-color="#eee" offset="20%"/><stop stop-color="#ddd" offset="50%"/><stop stop-color="#eee" offset="70%"/></linearGradient></defs><rect width="${w}" height="${h}" fill="#eee"/><rect width="${w}" height="${h}" fill="url(#g)"><animate attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"/></rect></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}` as const;
}
