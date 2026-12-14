// Old URL patterns (/en/…, /id/…, /layanan/…) still linked from article bodies in the CMS.
// Used twice: permanent redirects in next.config.ts, and href rewriting before an article renders,
// so crawlers never see these as 404s or internal redirects. Remove an entry once the CMS no longer links it.
export const legacyRedirects: Record<string, string> = {
  "/en": "/",
  "/en/dental-veneers-guide": "/blogs/dental-veneers-guide",
  "/en/dental-crowns-guide": "/blogs/dental-crowns-complete-guide-types-procedure",
  "/en/services/orthodontics": "/treatment/orthodontic-and-clear-aligner",
  "/en/technology": "/blogs/advanced-dental-technology-behind-onyx-s-beautiful-smiles",
  "/id/apa-itu-aligner-gigi": "/blogs/apa-itu-aligner-gigi",
  "/id/apa-itu-veneer-gigi": "/blogs/apa-itu-veneer-gigi",
  "/id/crown-gigi": "/blogs/crown-gigi-fungsi-jenis-prosedur",
  "/layanan/ortodontik": "/treatment/orthodontic-and-clear-aligner",
  "/teknologi": "/blogs/teknologi-canggih-di-balik-senyum-sempurna-onyx",
  "/tentang-kami": "/",
};

const HREF = /href=(["'])(?:https?:\/\/(?:www\.)?onyxdentalcenter\.id)?(\/[^"'#?]*)\1/g;

/** Rewrites internal links in CMS HTML that point at a legacy path. */
export function fixLegacyLinks(html: string): string {
  return html.replace(HREF, (match, quote: string, path: string) => {
    const key = path.length > 1 ? path.replace(/\/+$/, "") : path;
    const target = legacyRedirects[key];
    return target ? `href=${quote}${target}${quote}` : match;
  });
}
