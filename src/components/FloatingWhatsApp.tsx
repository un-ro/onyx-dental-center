"use client";

import { track } from "@vercel/analytics";
import { usePathname } from "next/navigation";
import Icons from "./Icon";
import { getWhatsappUrl, isIndonesianPath } from "@/lib/utils";

type FloatingWhatsAppProps = {
  settings?: Partial<Setting> | null;
};

export default function FloatingWhatsApp({ settings }: FloatingWhatsAppProps) {
  const pathname = usePathname();
  const isIndonesian = isIndonesianPath(pathname);
  const locale = isIndonesian ? "id" : "en";

  const label = isIndonesian ? "Konsultasi WhatsApp" : "Consult on WhatsApp";
  const ariaLabel = isIndonesian
    ? "Konsultasi WhatsApp dengan Onyx Dental Center"
    : "Consult on WhatsApp with Onyx Dental Center";

  const whatsappUrl = getWhatsappUrl({
    settings,
    locale,
    useLocaleMessage: isIndonesian,
  });

  const handleClick = () => {
    try {
      const currentPath = pathname || "/";
      track("whatsapp_cta_click", {
        source: "floating_button",
        locale,
        path: currentPath,
      });

      if (typeof window !== "undefined") {
        window.fbq?.("track", "Contact", {
          content_name: "Floating WhatsApp CTA",
        });

        const win = window as Window & {
          gtag?: (...args: unknown[]) => void;
        };
        win.gtag?.("event", "generate_lead", {
          method: "whatsapp_floating",
          page_path: currentPath,
        });
        win.gtag?.("event", "whatsapp_cta_click", {
          source: "floating_button",
          locale,
          page_path: currentPath,
        });
      }
    } catch {
      // Never block external WhatsApp navigation if analytics scripts are blocked
    }
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={handleClick}
      style={{ contain: "layout style" }}
      className="group fixed z-40 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-[calc(1rem+env(safe-area-inset-right,0px))] md:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:right-[calc(1.5rem+env(safe-area-inset-right,0px))] inline-flex min-h-12 min-w-12 items-center justify-center rounded-full border border-custom-brown/55 bg-custom-black/95 p-1.5 text-white shadow-[0_10px_28px_-4px_rgba(0,0,0,0.4)] backdrop-blur-xs md:gap-3 md:pr-5 hover:border-custom-brown hover:bg-[#1f1f1f] hover:shadow-[0_14px_32px_-4px_rgba(0,0,0,0.5)] motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97] motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custom-black"
    >
      <span
        aria-hidden="true"
        className="relative flex h-11 w-11 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-full bg-[#178740] text-white shadow-xs group-hover:bg-[#137035] motion-safe:transition-colors"
      >
        <Icons
          name="whatsapp"
          size={24}
          aria-hidden="true"
          className="h-6 w-6 md:h-[22px] md:w-[22px] text-white"
        />
        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75 motion-safe:animate-ping motion-reduce:hidden" />
          <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-custom-black bg-[#4ade80]" />
        </span>
      </span>
      <span className="hidden md:inline-block font-helvetica text-sm font-semibold tracking-wide text-white whitespace-nowrap">
        {label}
      </span>
    </a>
  );
}
