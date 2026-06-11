"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { useNewsArticles } from "@/features/news/hooks/news-hooks";

export function HomePage() {
  const { data: articles, error, isLoading, refetch } = useNewsArticles();

  if (isLoading) {
    return (
      <main>
        <Container>Loading articles...</Container>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <Container>
          <p>{error}</p>
          <button type="button" onClick={refetch}>
            Try again
          </button>
        </Container>
      </main>
    );
  }

  return (
    <main>
      <Container>
        <h1>Top stories</h1>
        <ul>
          {(articles ?? []).map((article) => (
            <li key={article.slug}>
              <Link href={`/article/${article.slug}`}>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
                <p>
                  {article.source} ·{" "}
                  {new Date(article.publishedAt).toLocaleString()}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
