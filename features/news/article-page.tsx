"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { useNewsArticle } from "@/features/news/hooks/news-hooks";

type ArticlePageProps = {
  slug: string;
};

export function ArticlePage({ slug }: ArticlePageProps) {
  const { data: article, error, isLoading, refetch } = useNewsArticle(slug);

  if (isLoading) {
    return (
      <main>
        <Container size="article">Loading article...</Container>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <Container size="article">
          <p>{error}</p>
          <button type="button" onClick={refetch}>
            Try again
          </button>
          <Link href="/">Back to home</Link>
        </Container>
      </main>
    );
  }

  if (!article) {
    return (
      <main>
        <Container size="article">
          <p>Article not found.</p>
          <Link href="/">Back to home</Link>
        </Container>
      </main>
    );
  }

  return (
    <main>
      <Container size="article">
        <Link href="/">Back to home</Link>
        <article>
          <h1>{article.title}</h1>
          <p>
            {article.author ?? article.source} ·{" "}
            {new Date(article.publishedAt).toLocaleString()}
          </p>
          {article.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={article.imageUrl} alt="" loading="lazy" />
          ) : null}
          <p>{article.content ?? article.excerpt}</p>
          <a href={article.url} target="_blank" rel="noreferrer">
            Read original article
          </a>
        </article>
      </Container>
    </main>
  );
}
