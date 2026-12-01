import { getCollection, type CollectionEntry } from "astro:content";

export type Lab = CollectionEntry<"labs">;
export type Starter = CollectionEntry<"starters">;

const rank = { upcoming: 0, planned: 1, past: 2 } as const;

/** Labs in display order: upcoming first, then planned, then past. */
export async function getLabs(): Promise<Lab[]> {
  const all = await getCollection("labs");
  return all.sort((a, b) => rank[a.data.status] - rank[b.data.status] || a.data.order - b.data.order);
}

export async function getStarters(): Promise<Starter[]> {
  const all = await getCollection("starters");
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const statusLabel: Record<Lab["data"]["status"], string> = {
  upcoming: "Upcoming",
  planned: "Planned",
  past: "Past",
};
