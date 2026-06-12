import Image from "next/image";
import Link from "next/link";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Container } from "@/components/ui/container";
import type { Article } from "@/features/news/types/article";
import { topStoriesStyles } from "./top-stories.styles";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["700"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

type TopStoriesProps = {
  articles: Article[];
};

const storyCategories = ["Tech", "Business", "Culture"];

export function TopStories({ articles }: TopStoriesProps) {
  if (!articles.length) {
    return null;
  }

  return (
    <section className={topStoriesStyles.section}>
      <Container>
        <div className={topStoriesStyles.header}>
          <h2 className={`${sourceSerif.className} ${topStoriesStyles.heading}`}>
            Top Stories
          </h2>
          <Link
            className={`${inter.className} ${topStoriesStyles.viewAll}`}
            href="/world"
          >
            View all
          </Link>
        </div>

        <div className={topStoriesStyles.storiesGrid}>
          {articles.map((article, index) => (
            <TopStoryCard
              article={article}
              category={storyCategories[index % storyCategories.length]}
              key={article.slug}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

type TopStoryCardProps = {
  article: Article;
  category: string;
};

function TopStoryCard({ article, category }: TopStoryCardProps) {
  const articleHref = `/article/${article.slug}`;

  return (
    <article className={topStoriesStyles.card}>
      <Link href={articleHref}>
        <div className={topStoriesStyles.cardImageFrame}>
          {article.imageUrl ? (
            <Image
              alt=""
              className={topStoriesStyles.cardImage}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 24rem, (min-width: 768px) 33vw, 100vw"
              src={article.imageUrl}
              unoptimized
            />
          ) : (
            <div className={topStoriesStyles.fallbackImage}>
              {article.source}
            </div>
          )}
        </div>

        <div className={topStoriesStyles.cardBody}>
          <p className={`${inter.className} ${topStoriesStyles.category}`}>
            {category}
          </p>
          <h3 className={`${sourceSerif.className} ${topStoriesStyles.cardTitle}`}>
            {article.title}
          </h3>
          <p className={`${inter.className} ${topStoriesStyles.cardExcerpt}`}>
            {article.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}
