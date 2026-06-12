import { layoutStyles } from "@/components/layout/layout.styles";

export const footerStyles = {
  brandCopy:
    "mt-[0.65625rem] max-w-full align-middle text-[0.875rem] font-normal leading-[1.421875rem] tracking-[0] text-muted-foreground",
  brandSection: "col-span-2 w-full md:col-span-1 md:w-[16.5rem]",
  brandTitle:
    "align-middle text-[1.25rem] font-bold leading-7 tracking-[0] uppercase text-foreground",
  bottom:
    "flex flex-col items-center gap-4 border-t border-border pt-6 text-center md:flex-row md:items-center md:justify-between md:text-left",
  bottomLinks: "flex flex-wrap justify-center gap-4 md:justify-end",
  column: "space-y-4",
  columnList: "space-y-3 text-muted-foreground",
  columnTitle:
    "align-middle text-[0.875rem] font-semibold leading-5 tracking-[0] text-foreground",
  copyrightText:
    "align-middle text-[0.875rem] font-normal leading-5 tracking-[0] text-footer-muted",
  footer: "mt-12 w-full bg-footer",
  followColumn: "col-span-2 w-full space-y-4 md:col-span-1 md:w-[16.5rem]",
  inner: `mx-auto w-full ${layoutStyles.contentWidth} ${layoutStyles.pageGutter} py-10 md:py-14`,
  linkColumn: "flex w-full flex-col gap-2 md:h-[8.5rem] md:w-[16.5rem]",
  linkItem:
    "align-middle text-[0.875rem] font-normal leading-5 tracking-[0] text-footer-muted",
  linkList: "space-y-2",
  legalLink:
    "align-middle text-[0.875rem] font-normal leading-5 tracking-[0] text-footer-muted",
  socialButton:
    "size-9 rounded-[0.375rem] bg-background shadow-[0_0.0625rem_0.1875rem_0_rgba(0,0,0,0.12)]",
  socialList: "flex gap-2",
  top: "grid grid-cols-2 gap-x-8 gap-y-8 pb-10 md:grid-cols-[repeat(4,16.5rem)]",
};
