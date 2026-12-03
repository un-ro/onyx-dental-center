import type { Metadata } from 'next';
import BlogList, { blogListMetadata, getBlogPageCount, parsePageParam } from '@/components/BlogList';

export const revalidate = 60; // ISR: update list every 60s

export async function generateStaticParams() {
    const total = await getBlogPageCount('en');
    return Array.from({ length: total - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
    return blogListMetadata('en', parsePageParam((await params).page));
}

export default async function BlogListPagedPage({ params }: { params: Promise<{ page: string }> }) {
    return <BlogList lang="en" page={parsePageParam((await params).page)} />;
}
