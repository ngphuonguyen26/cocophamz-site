import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const career = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/career" }),
  schema: z.object({
    title: z.string(),
    events: z.array(
      z.object({
        date: z.coerce.date().optional(),
        type: z.enum([
          "debut", "release", "music", "award", "show", "activity",
          "schedule", "brand-ambassador", "brand-campaign", "magazine", "other",
        ]),
        title: z.string(),
        description: z.string(),
        sourceUrl: z.string().url().optional(),
        sourceLabel: z.string().optional(),
      })
    ),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/videos" }),
  schema: z.object({
    title: z.string(),
    items: z.array(
      z.object({
        youtubeId: z.string(),
        title: z.string(),
        type: z.enum(["fancam", "source", "show", "radio"]),
        date: z.coerce.date().optional(),
        note: z.string().optional(),
      })
    ),
  }),
});

const playlist = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/playlist" }),
  schema: z.object({
    title: z.string(),
    playlists: z.array(
      z.object({
        name: z.string(),
        date: z.coerce.date().optional(),
        platform: z.string().optional(),
        url: z.string().url().optional(),
        note: z.string().optional(),
        tracks: z.array(z.object({ title: z.string(), artist: z.string() })),
      })
    ),
  }),
});

const trans = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/trans" }),
  schema: z.object({
    title: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        category: z.enum(["song", "speech", "interview", "magazine", "phoning"]),
        date: z.coerce.date().optional(),
        translator: z.string(),
        sourceUrl: z.string().url().optional(),
        sourceLabel: z.string().optional(),
        body: z.string(),
      })
    ),
  }),
});

const quiz = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/quiz" }),
  schema: z.object({
    title: z.string(),
    questions: z.array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).min(2),
        answer: z.number().int().min(0), // vị trí đáp án đúng, bắt đầu từ 0
        explain: z.string().optional(),
      })
    ),
  }),
});

export const collections = { career, videos, playlist, trans, quiz };