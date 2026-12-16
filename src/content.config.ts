import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    pubDate: z.coerce.date(),
    /** English translations live in src/content/news/en/ with the same file name. */
    lang: z.enum(['zh', 'en']).default('zh'),
    category: z.enum(['新闻', '指南']),
    newsType: z.enum(['新闻周报', '时事焦点', '其他']).optional(),
    keyMode: z.enum(['4K', '7K', 'OTHER']).optional(),
    tournamentStatus: z.enum(['ongoing', 'finished', 'open', 'upcoming']).optional(),
    rankTier: z.enum(['open', '1000+', '5000+', '10000+']).optional(),
    tournamentSlug: z.string().optional(),
    tournamentSlugs: z.array(z.string().min(1)).default([]),
    author: z.string().default('ManiaPulse 编辑部'),
    featured: z.boolean().default(false),
    readTime: z.string().default('3 分钟'),
    tags: z.array(z.string()).default([]),
  }).refine(data => data.category === '新闻' ? !!data.newsType : !data.newsType, {
    message: '新闻必须填写 newsType，指南请省略该字段',
  }),
});

export const collections = { news };
