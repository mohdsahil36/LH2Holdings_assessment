import Image from "next/image";
import Link from "next/link";
import { Source_Serif_4 } from "next/font/google";
import { Container } from "@/components/ui/container";
import type { Article } from "@/features/news/types/article";
import { newsHeroStyles } from "./news-hero.styles";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["700"],
});

type NewsHeroProps = {
  article: Article;
};

const heroCategory = "World";

function formatDisplayDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function NewsHero({ article }: NewsHeroProps) {
  const articleHref = `/article/${article.slug}`;
  const authorName = article.author || article.source;

  return (
    <section className={newsHeroStyles.section}>
      <Container>
        <div className={newsHeroStyles.body}>
          <div className={newsHeroStyles.copy}>
            <span className={newsHeroStyles.tag}>{heroCategory}</span>
            <h1 className={`${sourceSerif.className} ${newsHeroStyles.title}`}>
              {article.title}
            </h1>
            <p className={newsHeroStyles.excerpt}>{article.excerpt}</p>
            <div className={newsHeroStyles.meta}>
              <div className={newsHeroStyles.authorBlock}>
                <span className={newsHeroStyles.authorName}>{authorName}</span>
                <time dateTime={article.publishedAt}>
                  {formatDisplayDate(article.publishedAt)}
                </time>
              </div>
            </div>
            <Link className={newsHeroStyles.readMore} href={articleHref}>
              Read More
              <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>

          <Link
            aria-label={`Read ${article.title}`}
            className={newsHeroStyles.imageFrame}
            href={articleHref}
          >
            {article.imageUrl ? (
              <Image
                alt=""
                className={newsHeroStyles.image}
                fill
                priority
                sizes="(min-width: 1024px) 42rem, (min-width: 768px) 50vw, 100vw"
                src={article.imageUrl}
                unoptimized
              />
            ) : (
              <div className={newsHeroStyles.fallbackImage}>
                {article.source}
              </div>
            )}
            <div className={newsHeroStyles.mobileOverlay} />
            <div className={newsHeroStyles.mobileContent}>
              <span className={newsHeroStyles.mobileTag}>{heroCategory}</span>
              <h1
                className={`${sourceSerif.className} ${newsHeroStyles.mobileTitle}`}
              >
                {article.title}
              </h1>
              <p className={newsHeroStyles.mobileByline}>
                By {authorName} · {formatDisplayDate(article.publishedAt)}
              </p>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
