/// <reference types="vite/client" />

declare module "virtual:blog-posts" {
  interface BlogPost {
    slug: string;
    title: string;
    seoTitle: string;
    description: string;
    excerpt: string;
    category: string;
    author: string;
    image: string;
    featured: boolean;
    publishDate: string;
    modifiedDate?: string;
    readingTime?: string;
    keywords: string[];
    faqs: Array<{ question: string; answer: string }>;
    content: string;
  }
  const posts: BlogPost[];
  export default posts;
}
