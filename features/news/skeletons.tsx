import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export function HomeFeedSkeleton() {
  return (
    <main className="flex-1">
      <Container>
        <div className="grid w-full items-start md:h-[32.4375rem] md:grid-cols-[1fr_1.1fr] md:gap-8 md:py-12 lg:gap-16">
          <div className="hidden md:block">
            <Skeleton className="h-7 w-20 rounded-md" />
            <Skeleton className="mt-6 h-24 w-full max-w-xl md:mt-[1.46875rem] md:h-[9.9375rem]" />
            <Skeleton className="mt-5 h-20 w-full max-w-2xl md:h-[5.0625rem]" />
            <Skeleton className="mt-5 h-10 w-40" />
            <Skeleton className="mt-6 h-5 w-28" />
          </div>
          <Skeleton className="mx-[-1rem] h-[36rem] w-[calc(100%+2rem)] sm:mx-[-1.5rem] sm:w-[calc(100%+3rem)] md:mx-0 md:h-[26.4375rem] md:w-[35.25rem] md:rounded-lg" />
        </div>
      </Container>
      <Container className="pb-12 pt-12 md:pb-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-5 w-16" />
        </div>
        <div className="grid gap-6 md:grid-cols-[repeat(3,23rem)]">
          <Skeleton className="h-[24rem] rounded-lg md:h-[27.9375rem] md:w-[23rem]" />
          <Skeleton className="h-[24rem] rounded-lg md:h-[27.9375rem] md:w-[23rem]" />
          <Skeleton className="h-[24rem] rounded-lg md:h-[27.9375rem] md:w-[23rem]" />
        </div>
      </Container>
      <div className="bg-surface-muted py-3">
        <Container>
          <div className="flex items-center gap-6">
            <Skeleton className="h-9 w-24 rounded-md" />
            <Skeleton className="h-5 flex-1" />
          </div>
        </Container>
      </div>
      <Container className="py-12 md:py-16">
        <div className="mb-8 flex items-center gap-6">
          <Skeleton className="h-8 w-44" />
          <Skeleton className="h-px flex-1" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-[17rem] rounded-lg" />
          <Skeleton className="h-[17rem] rounded-lg" />
          <Skeleton className="h-[17rem] rounded-lg" />
          <Skeleton className="h-[17rem] rounded-lg" />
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
