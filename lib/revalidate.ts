import { revalidatePath } from "next/cache";

export function purgePortfolioCache() {
  try {
    revalidatePath("/api/public/portfolio", "page");
    revalidatePath("/", "page");
  } catch {
    // Cache purge is best-effort; the route revalidates anyway.
  }
}