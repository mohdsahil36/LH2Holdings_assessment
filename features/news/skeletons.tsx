import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export function HomeFeedSkeleton() {
  return (
    <main className="flex-1 py-10">
      <Container>
        <Skeleton className="h-5 w-24" />
        <Skeleton className="mt-4 h-12 w-full max-w-xl" />
        <Skeleton className="mt-4 h-7 w-full max-w-2xl" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
        </div>
      </Container>
    </main>
  );
}

export function ArticlePageSkeleton() {
  return (
    <main className="flex-1 py-12">
      <Container size="article">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="mt-4 h-14 w-full" />
        <Skeleton className="mt-3 h-14 w-3/4" />
        <Skeleton className="mt-8 aspect-video w-full" />
        <div className="mt-10 space-y-4">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-5/6" />
        </div>
      </Container>
    </main>
  );
}
