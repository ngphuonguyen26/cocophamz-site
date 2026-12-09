import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const career = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/career",
  }),
  schema: z.object({
    title: z.string(),
    events: z.array(
      z.object({
        date: z.coerce.date().optional(),
        type: z.enum([
          "debut",
          "release",
          "music",
          "award",
          "show",
          "activity",
          "schedule",
          "brand-ambassador",
          "brand-campaign",
          "magazine",
          "other",
        ]),
        title: z.string(),
        description: z.string(),
        sourceUrl: z.string().url().optional(),
        sourceLabel: z.string().optional(),
      })
    ),
  }),
});

export const collections = { career };

