import Link from "next/link";

// Next.js adds <meta name="robots" content="noindex"> and the 404 status itself.
export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-7 py-20 bg-custom-primary text-custom-text-color text-center">
      <p className="font-semibold uppercase tracking-wide">404</p>
      <h1 className="text-4xl md:text-5xl font-eb-garamond font-semibold">Halaman tidak ditemukan</h1>
      <p className="max-w-xl">
        Halaman yang Anda cari tidak ada atau sudah dipindahkan. Silakan kembali ke beranda atau baca artikel kesehatan gigi kami.
      </p>
      <nav aria-label="Tautan bantuan" className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="underline underline-offset-4">Beranda</Link>
        <Link href="/blogs/id" className="underline underline-offset-4">Artikel</Link>
        <Link href="/dokter-gigi" className="underline underline-offset-4">Dokter Gigi</Link>
        <Link href="/treatment" className="underline underline-offset-4">Perawatan</Link>
      </nav>
    </section>
  );
}
