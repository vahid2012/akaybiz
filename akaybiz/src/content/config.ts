import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.string(),
    updateDate: z.string(),
    author: z.string(),
    heroImage: z.string(),
    heroImageAlt: z.string(),
    inContentImage: z.string().optional(),
    inContentImageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
