import type { Article } from "@/features/news/types/article";

// Shape of the article objects we receive from the external news provider.
type NewsApiArticle = {
  author?: string | null;
  content?: string | null;
  description?: string | null;
  publishedAt?: string | null;
  source?: {
    name?: string | null;
  };
  title?: string | null;
  url?: string | null;
  urlToImage?: string | null;
};

// Keep this response type narrow so the rest of the app only handles our Article model.
type NewsApiResponse = {
  articles?: NewsApiArticle[];
  message?: string;
  status?: string;
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

// Convert provider-specific fields into the smaller Article shape used by our UI.
function normalizeArticle(article: NewsApiArticle): Article | null {
  if (!article.title || !article.url) {
    return null;
  }

  return {
    author: article.author ?? null,
    content: article.content ?? null,
    excerpt: article.description ?? "",
    imageUrl: article.urlToImage ?? null,
    publishedAt: article.publishedAt ?? new Date().toISOString(),
    source: article.source?.name ?? "Unknown source",
    slug: slugify(article.title),
    title: article.title,
    url: article.url,
  };
}

export async function getTopStories(): Promise<Article[]> {
  // Read API configuration on the server so secrets never reach the browser bundle.
  const apiKey = process.env.NEWS_API_KEY;
  const apiUrl = process.env.NEWS_API_URL;

  if (!apiKey) {
    throw new Error("NEWS_API_KEY is not configured.");
  }

  if (!apiUrl) {
    throw new Error("NEWS_API_URL is not configured.");
  }

  const url = new URL(apiUrl);
  url.searchParams.set("country", "us");
  url.searchParams.set("pageSize", "20");

  // Revalidate keeps top stories reasonably fresh without calling the API on every request.
  const response = await fetch(url, {
    headers: {
      "X-Api-Key": apiKey,
    },
    next: {
      revalidate: 300,
    },
  });

  const payload = (await response.json()) as NewsApiResponse;

  if (!response.ok) {
    throw new Error(payload.message ?? "Unable to fetch news.");
  }

  return (payload.articles ?? [])
    .map(normalizeArticle)
    .filter((article): article is Article => Boolean(article));
}

export async function getArticleBySlug(slug: string) {
  // Reuse the same normalized list so home and detail pages agree on slug generation.
  const articles = await getTopStories();

  return articles.find((article) => article.slug === slug) ?? null;
}
