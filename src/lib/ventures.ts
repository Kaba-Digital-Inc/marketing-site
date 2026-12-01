import { getCollection } from "astro:content";
export async function getVentures() {
  return (await getCollection("ventures", (entry) => entry.data.visible)).sort(
    (a, b) => a.data.order - b.data.order,
  );
}
