import type { Metadata } from 'next';
import BlogList, { blogListMetadata } from '@/components/BlogList';

export const revalidate = 60; // ISR: update list every 60s

export function generateMetadata(): Metadata {
    return blogListMetadata('id');
}

export default function BlogListPage() {
    return <BlogList lang="id" />;
}
