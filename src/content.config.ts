import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    date: z.coerce.date(),
    category: z.enum(["Tutorial", "Concepts", "Lab notes"]),
    // Shorter <title> for search results when the headline is long.
    seoTitle: z.string().optional(),
    displayTitle: z.string().optional(),
  }),
});

const labs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/labs" }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(170),
    seoTitle: z.string().optional(),
    displayTitle: z.string().optional(),
    level: z.enum(["Beginner", "Intermediate", "Advanced"]),
    duration: z.string(),
    stack: z.array(z.string()).default([]),
    prerequisites: z.array(z.string()).default([]),
    // What each person builds, in one line each.
    builds: z.array(z.string()).default([]),
    // Slug of an entry in the starters collection used by this lab.
    starter: z.string().optional(),
    // "planned" until a real date is set. Never invent dates or places.
    status: z.enum(["upcoming", "planned", "past"]).default("planned"),
    when: z.string().optional(),
    place: z.string().optional(),
    order: z.number().default(100),
    date: z.coerce.date(),
  }),
});

const starters = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/starters" }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(170),
    stack: z.array(z.string()).default([]),
    license: z.string().default("MIT"),
    // Only set once the repository really exists and is public.
    repo: z.string().url().optional(),
    status: z.enum(["published", "in-progress"]).default("in-progress"),
    learns: z.array(z.string()).default([]),
    order: z.number().default(100),
    date: z.coerce.date(),
  }),
});

const partners = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/partners" }),
  schema: z.object({
    name: z.string(),
    kind: z.enum(["Platform", "Technology", "Sponsor"]),
    tagline: z.string(),
    description: z.string().max(170),
    // Optional: a partner without written permission to show its logo is shown as a text wordmark.
    logo: z.string().optional(),
    // Icon-only marks get the company name set beside them.
    logoIsIcon: z.boolean().default(false),
    // Some logo files have more padding than others; scale to even them out visually.
    logoScale: z.number().default(1),
    url: z.string().url(),
    // Only partners with something substantive to say get their own page.
    page: z.boolean().default(false),
    order: z.number().default(100),
    // One honest line about where the relationship stands. Never claim more than is true.
    status: z.string().optional(),
    // Add credentials only when they are real and verifiable.
    credentials: z
      .array(z.object({ name: z.string(), detail: z.string() }))
      .default([]),
    events: z
      .array(
        z.object({
          title: z.string(),
          note: z.string().optional(),
          date: z.string().optional(),
          place: z.string().optional(),
        }),
      )
      .default([]),
    date: z.coerce.date(),
  }),
});

const ventures = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/ventures" }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string().max(170),
    visible: z.boolean().default(false),
    status: z.enum(["live", "in-development"]),
    url: z.string().url().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    relationship: z.string(),
    stack: z.array(z.string()).default([]),
    date: z.coerce.date(),
    order: z.number().default(100),
  }),
});
export const collections = { posts, labs, starters, partners, ventures };
