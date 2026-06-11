import { getArticleBySlug } from "@/lib/news";

type NewsArticleRouteContext = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(_request: Request, context: NewsArticleRouteContext) {
  const { slug } = await context.params;

  try {
    const article = await getArticleBySlug(slug);

    if (!article) {
      return Response.json({ message: "Article not found." }, { status: 404 });
    }

    return Response.json({ article });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch article.";

    return Response.json({ message }, { status: 500 });
  }
}
