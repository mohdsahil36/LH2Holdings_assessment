import { getTopStories } from "@/lib/news";

export async function GET() {
  try {
    const articles = await getTopStories();

    return Response.json({ articles });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch news.";

    return Response.json({ message }, { status: 500 });
  }
}
