import { ArticlePage } from "@/features/news/article-page";

type ArticleRouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function Page({ params }: ArticleRouteProps) {
  const { slug } = await params;

  return <ArticlePage slug={slug} />;
}
