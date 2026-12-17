import { z } from 'zod';

export const articleOriginSchema = z.enum(['original', 'repost', 'translation']);

export const articleFrontmatterSchema = z.object({
  title: z.string().trim().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}(?:T.*)?$/, 'Expected YYYY-MM-DD or an ISO timestamp'),
  category: z.array(z.string().trim().min(1)).default([]),
  tags: z.array(z.string().trim().min(1)).default([]),
  description: z.string().default(''),
  readingTime: z.string().trim().min(1).optional(),
  aiModel: z.string().trim().min(1).optional(),
  source: z.url().optional(),
  cover: z.string().regex(/^[a-zA-Z0-9_-]+\.(jpg|png|webp|jpeg)$/).optional(),
  origin: articleOriginSchema.default('original'),
  comments: z.boolean().optional(),
}).strict();

export type ArticleFrontmatter = z.infer<typeof articleFrontmatterSchema>;

export function parseArticleFrontmatter(value: unknown, path: string): ArticleFrontmatter {
  const result = articleFrontmatterSchema.safeParse(value);
  if (result.success) return result.data;

  throw new Error(`Invalid article frontmatter in ${path}:\n${z.prettifyError(result.error)}`);
}
