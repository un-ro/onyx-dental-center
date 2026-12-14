import Link from 'next/link';
import Image from '@/components/SafeImage';
import { format } from 'date-fns';
import { id as idLocale, enUS } from 'date-fns/locale';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { shimmer } from '@/lib/utils';
import Icons from '@/components/Icon';
import { PageWrapper } from '@/components';
import { getBlogs } from '@/lib/api';
import { metaData } from '@/lib/utils/metadata';
import Cta from '@/components/Cta';
import HtmlLang from '@/components/HtmlLang';

export type BlogLang = 'id' | 'en';

// Keeps each hub page's HTML small; every article stays linked from some page.
export const BLOGS_PER_PAGE = 18;

const COPY = {
    id: {
        apiLanguage: 'id-id',
        title: 'Artikel Kesehatan Gigi - Onyx Dental Center',
        description: 'Tips dan wawasan kesehatan gigi terbaru dari dokter ahli kami. Pelajari cara merawat gigi dengan benar.',
        heading: 'Artikel Kesehatan Gigi Onyx',
        intro: 'Tips dan wawasan terbaru tentang perawatan gigi dari para ahli kami.',
        readMore: 'Baca Selengkapnya',
        pageLabel: 'Halaman',
        prev: 'Sebelumnya',
        next: 'Berikutnya',
        pagination: 'Navigasi halaman artikel',
        locale: idLocale,
        cta: {
            title: 'Mulai transformasi senyuman Anda',
            description: 'Senyuman Anda adalah ciri khas Anda. Biarkan kami memperbaikinya dengan perhatian, presisi, dan mata yang melihat keanggunan.',
            buttonLabel: 'Pesan Sesi Anda Sekarang',
        },
    },
    en: {
        apiLanguage: 'en-id',
        title: 'Expert Dental Insights & Tips - Onyx Dental Blog',
        description: 'Discover the latest in dental care, innovative treatments, and oral health tips from our expert dentists. Stay informed, stay healthy.',
        heading: 'Onyx Dental Blog',
        intro: 'Expert insights on dental care and innovations.',
        readMore: 'Read More',
        pageLabel: 'Page',
        prev: 'Previous',
        next: 'Next',
        pagination: 'Article pages',
        locale: enUS,
        cta: {
            title: 'Begin your smile transformation',
            description: 'Your smile is your signature. Let us refine it with care, precision, and an eye for elegance.',
            buttonLabel: 'Book Your Session Now',
        },
    },
} as const;

export const blogHubPath = (lang: BlogLang, page = 1) =>
    page > 1 ? `/blogs/${lang}/page/${page}` : `/blogs/${lang}`;

async function getAllPosts(lang: BlogLang) {
    return (await getBlogs(COPY[lang].apiLanguage)).data ?? [];
}

export async function getBlogPageCount(lang: BlogLang) {
    return Math.max(1, Math.ceil((await getAllPosts(lang)).length / BLOGS_PER_PAGE));
}

/** Parses the [page] segment; anything but an integer ≥ 2 is a 404 (page 1 lives at /blogs/{lang}). */
export function parsePageParam(raw: string) {
    const page = Number(raw);
    if (!/^\d+$/.test(raw) || page < 2) notFound();
    return page;
}

export function blogListMetadata(lang: BlogLang, page = 1): Metadata {
    const c = COPY[lang];
    return metaData({
        title: page > 1 ? `${c.title} - ${c.pageLabel} ${page}` : c.title,
        description: c.description,
        images: [{ url: '/assets/images/home-section4-3.webp' }],
        path: blogHubPath(lang, page),
        // Only page 1 of each hub is a translation of the other hub's page 1.
        languageAlternates: page > 1 ? undefined : {
            'id-ID': 'https://onyxdentalcenter.id/blogs/id',
            'en-ID': 'https://onyxdentalcenter.id/blogs/en',
            'x-default': 'https://onyxdentalcenter.id/blogs/en',
        },
    });
}

export default async function BlogList({ lang, page = 1 }: { lang: BlogLang; page?: number }) {
    const c = COPY[lang];
    const all = await getAllPosts(lang);
    const totalPages = Math.max(1, Math.ceil(all.length / BLOGS_PER_PAGE));
    if (page > totalPages) notFound();

    const blogs = all.slice((page - 1) * BLOGS_PER_PAGE, page * BLOGS_PER_PAGE);

    return (
        <PageWrapper className=" bg-custom-primary">
            {lang === 'id' && <HtmlLang lang="id" />}
            <section className='min-h-screen flex justify-center px-4 py-8 md:py-20'>
                <div className='w-full md:max-w-5xl xl:max-w-6xl'>
                    <div className='mb-24'>
                        <div className='flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-10'>
                            <div>
                                <h1 className="leading-[130%] text-3xl md:text-5xl font-eb-garamond font-bold text-heading-1">
                                    {c.heading}{page > 1 && <span className="sr-only"> - {c.pageLabel} {page}</span>}
                                </h1>
                                <p className="text-gray-600 mt-2">{c.intro}</p>
                            </div>

                            {/* Language Switcher */}
                            <div className='flex gap-2 mt-4 md:mt-0'>
                                <Link
                                    href="/blogs/id"
                                    hrefLang="id"
                                    className='px-4 py-2 rounded-lg font-medium transition-colors bg-white text-custom-text-color border border-gray-300 hover:bg-gray-50'
                                >
                                    Bahasa Indonesia
                                </Link>
                                <Link
                                    href="/blogs/en"
                                    hrefLang="en"
                                    className='px-4 py-2 rounded-lg font-medium transition-colors bg-white text-custom-text-color border border-gray-300 hover:bg-gray-50'
                                >
                                    English
                                </Link>
                            </div>
                        </div>

                        <div className='w-full flex flex-col md:flex-row flex-wrap items-stretch gap-5 md:gap-7 xl:gap-10'>
                            {blogs.map((e, i) => (
                                <Link key={e.id} href={`/blogs/${e.slug}`} className='w-full md:w-[31%] flex flex-col gap-4 bg-white drop-shadow-md'>
                                    <Image
                                        src={e.thumbnailUrl}
                                        alt={e.title}
                                        width={400}
                                        height={250}
                                        sizes="(min-width:768px) 31vw, 100vw"
                                        className='w-full h-[250px] object-cover'
                                        placeholder={shimmer(400, 250)}
                                        priority={i < 3}
                                    />
                                    <div className='w-full h-full flex flex-col justify-between p-4'>
                                        <div>
                                            <h2 className='leading-[130%] text-2xl font-semibold text-custom-text-color mb-2'>{e.title}</h2>
                                            <p className='leading-[150%] text-[#7C7C7C]'>{e.excerpt}</p>
                                        </div>

                                        <div className='flex justify-between items-center mt-8'>
                                            <span className='leading-[150%] text-[#7C7C7C]'>{format(e.published_at ?? '', 'dd MMMM yyyy', { locale: c.locale })}</span>
                                            <p className='leading-[150%] text-custom-text-color font-semibold flex items-center gap-2'>{c.readMore} <Icons name='arrow-forward' className='w-6 h-6 text-black'></Icons></p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <nav aria-label={c.pagination} className='mt-12 flex flex-wrap items-center justify-center gap-2 text-custom-text-color'>
                                {page > 1 && (
                                    <Link href={blogHubPath(lang, page - 1)} className='min-h-11 px-4 inline-flex items-center border border-gray-300 bg-white hover:bg-gray-50'>
                                        {c.prev}
                                    </Link>
                                )}
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                                    <Link
                                        key={n}
                                        href={blogHubPath(lang, n)}
                                        aria-current={n === page ? 'page' : undefined}
                                        aria-label={`${c.pageLabel} ${n}`}
                                        className={`min-h-11 min-w-11 px-3 inline-flex items-center justify-center border ${n === page ? 'border-black bg-black text-white font-semibold' : 'border-gray-300 bg-white hover:bg-gray-50'}`}
                                    >
                                        {n}
                                    </Link>
                                ))}
                                {page < totalPages && (
                                    <Link href={blogHubPath(lang, page + 1)} className='min-h-11 px-4 inline-flex items-center border border-gray-300 bg-white hover:bg-gray-50'>
                                        {c.next}
                                    </Link>
                                )}
                            </nav>
                        )}
                    </div>
                </div>
            </section>

            <Cta
                title={c.cta.title}
                description={c.cta.description}
                image="proven-result/proven-result-cta"
                classNameTitle="text-2xl"
                buttonLabel={c.cta.buttonLabel}
            />
        </PageWrapper>
    );
}
