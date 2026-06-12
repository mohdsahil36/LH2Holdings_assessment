import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { Container } from "@/components/ui/container";
import type { Article } from "@/features/news/types/article";
import { latestTickerStyles } from "./latest-ticker.styles";

const inter = Inter({
  subsets: ["latin"],
  weight: ["600", "700"],
});

type LatestTickerProps = {
  articles: Article[];
};

export function LatestTicker({ articles }: LatestTickerProps) {
  if (!articles.length) {
    return null;
  }

  const tickerItems = [...articles, ...articles];

  return (
    <section className={latestTickerStyles.section} aria-label="Latest news">
      <Container>
        <div className={latestTickerStyles.wrapper}>
          <span className={`${inter.className} ${latestTickerStyles.label}`}>
            <Image
              alt=""
              aria-hidden="true"
              className={latestTickerStyles.icon}
              height={12}
              src="/assets/latest-icon.svg"
              width={12}
            />
            Latest
          </span>
          <div className={latestTickerStyles.viewport}>
            <div className={`${inter.className} ${latestTickerStyles.track}`}>
              {tickerItems.map((article, index) => (
                <Link
                  className={latestTickerStyles.item}
                  href={`/article/${article.slug}`}
                  key={`${article.slug}-${index}`}
                >
                  {article.title}
                  <span
                    aria-hidden="true"
                    className={`ml-6 ${latestTickerStyles.separator}`}
                  >
                    •
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
