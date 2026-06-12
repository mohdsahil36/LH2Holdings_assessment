"use client";

import { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { EditorPicks } from "@/features/news/components/editor-picks";
import { LatestTicker } from "@/features/news/components/latest-ticker";
import { NewsHero } from "@/features/news/components/news-hero";
import { TopStories } from "@/features/news/components/top-stories";
import { useNewsArticles } from "@/features/news/hooks/news-hooks";
import { HomeFeedSkeleton } from "@/features/news/skeletons";

export function HomePage() {
  const { data: articles, error, isLoading, refetch } = useNewsArticles();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    function readSearchTerm() {
      const params = new URLSearchParams(window.location.search);
      setSearchTerm(params.get("q") ?? "");
    }

    readSearchTerm();
    window.addEventListener("popstate", readSearchTerm);
    window.addEventListener("news-search-change", readSearchTerm);

    return () => {
      window.removeEventListener("popstate", readSearchTerm);
      window.removeEventListener("news-search-change", readSearchTerm);
    };
  }, []);

  const visibleArticles = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();

    if (!articles || !normalizedTerm) {
      return articles ?? [];
    }

    return articles.filter((article) =>
      [
        article.author,
        article.excerpt,
        article.source,
        article.title,
      ].some((value) => value?.toLowerCase().includes(normalizedTerm)),
    );
  }, [articles, searchTerm]);

  const heroArticle = visibleArticles[0];
  const topStories = visibleArticles.slice(1, 4);
  const latestArticles = visibleArticles.slice(4, 10);
  const editorPicks = visibleArticles.slice(10, 14);

  if (isLoading) {
    return <HomeFeedSkeleton />;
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
      {heroArticle ? (
        <>
          <NewsHero article={heroArticle} />
          <TopStories articles={topStories} />
          <LatestTicker articles={latestArticles} />
          <EditorPicks articles={editorPicks} />
        </>
      ) : (
        <Container className="py-10">
          <p>No articles are available right now.</p>
        </Container>
      )}
    </main>
  );
}
