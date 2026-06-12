export const newsHeroStyles = {
  authorBlock: "flex flex-col text-sm leading-5 text-muted-foreground",
  authorName: "font-semibold text-foreground",
  body: "grid w-full items-start md:h-[32.4375rem] md:grid-cols-[1fr_1.1fr] md:gap-8 md:py-12 lg:gap-16",
  copy: "hidden max-w-[42rem] md:block",
  excerpt:
    "mt-5 text-[1.0625rem] font-normal leading-[1.6875rem] tracking-[0] text-muted-foreground md:line-clamp-3",
  fallbackImage:
    "flex size-full items-center justify-center bg-surface-muted text-sm font-medium uppercase tracking-wide text-muted-foreground",
  image:
    "object-cover transition-transform duration-500 group-hover:scale-[1.02]",
  imageFrame:
    "group relative mx-[-1rem] h-[36rem] w-[calc(100%+2rem)] overflow-hidden bg-surface-muted shadow-sm sm:mx-[-1.5rem] sm:w-[calc(100%+3rem)] md:mx-0 md:h-[26.4375rem] md:w-[35.25rem] md:rounded-lg",
  meta: "mt-5 flex items-center gap-3",
  mobileByline:
    "mt-4 line-clamp-1 text-[1rem] font-normal leading-6 tracking-[0] text-white/75",
  mobileContent: "absolute inset-x-0 bottom-0 z-10 px-6 pb-7 md:hidden",
  mobileOverlay:
    "absolute inset-0 z-[1] bg-gradient-to-t from-black/85 via-black/40 to-black/10 md:hidden",
  mobileTag:
    "inline-flex h-10 items-center justify-center rounded-full bg-[#D6253B] px-4 text-sm font-bold uppercase leading-5 tracking-[0] text-white",
  mobileTitle:
    "mt-4 line-clamp-3 text-[2.25rem] font-bold leading-[2.55rem] tracking-[0] text-white",
  readMore:
    "mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D30046]",
  section:
    "border-b border-border bg-[image:var(--hero-gradient)] bg-cover bg-center md:h-[32.4375rem]",
  tag:
    "inline-flex h-6 w-[4.378125rem] items-center justify-center rounded-md bg-[#D6253B] px-3 py-1 text-xs font-bold uppercase leading-4 tracking-wide text-white",
  title:
    "mt-6 max-w-[44rem] text-[2.5rem] font-bold leading-[1.05] tracking-[0] text-foreground md:mt-[1.46875rem] md:line-clamp-3 md:text-[3rem] md:leading-[3.3125rem]",
};
