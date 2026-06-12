import Image from "next/image";
import Link from "next/link";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Container } from "@/components/ui/container";
import type { Article } from "@/features/news/types/article";
import { editorPicksStyles } from "./editor-picks.styles";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["700"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["600"],
});

type EditorPicksProps = {
  articles: Article[];
};

const editorCategories = ["Urban", "Climate", "Science", "Space"];

export function EditorPicks({ articles }: EditorPicksProps) {
  if (!articles.length) {
    return null;
  }

  return (
    <section className={editorPicksStyles.section}>
      <Container>
        <div className={editorPicksStyles.header}>
          <h2
            className={`${sourceSerif.className} ${editorPicksStyles.heading}`}
          >
            Editor&apos;s Picks
          </h2>
          <div className={editorPicksStyles.rule} />
        </div>

        <div className={editorPicksStyles.storiesGrid}>
          {articles.map((article, index) => (
            <EditorPickCard
              article={article}
              category={editorCategories[index % editorCategories.length]}
              key={article.slug}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

type EditorPickCardProps = {
  article: Article;
  category: string;
};

function EditorPickCard({ article, category }: EditorPickCardProps) {
  return (
    <article className={editorPicksStyles.card}>
      <Link href={`/article/${article.slug}`}>
        <div className={editorPicksStyles.cardImageFrame}>
          {article.imageUrl ? (
            <Image
              alt=""
              className={editorPicksStyles.cardImage}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw"
              src={article.imageUrl}
              unoptimized
            />
          ) : (
            <div className={editorPicksStyles.fallbackImage}>
              {article.source}
            </div>
          )}
        </div>

        <div className={editorPicksStyles.cardBody}>
          <p className={`${inter.className} ${editorPicksStyles.category}`}>
            {category}
          </p>
          <h3
            className={`${sourceSerif.className} ${editorPicksStyles.cardTitle}`}
          >
            {article.title}
          </h3>
        </div>
      </Link>
    </article>
  );
}
