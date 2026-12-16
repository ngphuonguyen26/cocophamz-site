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
        type: z.enum(["mv", "cover", "show", "fancam", "vlog", "radio"]),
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

const place = z.object({
  city: z.string().optional(),
  location: z.string().optional(),
  details: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    items: z.array(
      z.object({
        year: z.number().int(),
        name: z.string(), // tên chủ đề của project
        organizers: z.array(z.string()).default([]),
        summary: z.string().optional(),
        led: z.array(place).default([]),
        photobooth: z.array(place).default([]),
        ads: z
          .array(
            z.object({
              platform: z.string(), // vd: "Instagram"
              details: z.string().optional(),
              url: z.string().url().optional(),
            })
          )
          .default([]),
        parties: z
          .array(
            z.object({
              city: z.string().optional(),
              venue: z.string().optional(),
              address: z.string().optional(),
              date: z.coerce.date().optional(),
              dateEnd: z.coerce.date().optional(),
              time: z.string().optional(),
              organizer: z.string().optional(),
              details: z.string().optional(),
            })
          )
          .default([]),
        charity: z
          .array(
            z.object({
              title: z.string(),
              organization: z.string().optional(),
              amount: z.string().optional(), // ghi nguyên văn, vd: "15 triệu đồng"
              note: z.string().optional(),
            })
          )
          .default([]),
        sourceUrl: z.string().url().optional(),
        sourceLabel: z.string().optional(),
      })
    ),
  }),
});

// Hoạt động ủng hộ tổ chức do chính Hanni thực hiện (hiện ở trang About)
const charity = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/charity" }),
  schema: z.object({
    title: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        organization: z.string(),
        date: z.coerce.date().optional(),
        dateText: z.string().optional(), // dùng khi chỉ biết tháng/năm, vd: "Tháng 5/2023"
        description: z.string(),
        sourceUrl: z.string().url().optional(),
        sourceLabel: z.string().optional(),
      })
    ),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/about" }),
  schema: z.object({
    title: z.string(),
    profile: z.array(z.object({ label: z.string(), value: z.string() })),
    facts: z.array(
      z.object({
        category: z.enum(["family", "career", "talent", "daily", "fan"]),
        emoji: z.string(),
        title: z.string(),
        text: z.string(),
        sourceUrl: z.string().url().optional(),
        sourceLabel: z.string().optional(),
      })
    ),
  }),
});

export const collections = { career, videos, playlist, trans, quiz, projects, charity, about };