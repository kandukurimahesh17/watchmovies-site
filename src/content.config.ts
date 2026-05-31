import { defineCollection, z } from 'astro:content';

const movies = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = {
  movies,
};