import { layoutStyles } from "@/components/layout/layout.styles";

export const navbarStyles = {
  actionGroup: "flex shrink-0 items-center gap-2 sm:h-9 sm:w-[11.729375rem]",
  desktopSubscribe:
    "hidden h-9 items-center justify-center rounded-[0.375rem] bg-[#D30046] px-4 pb-[0.53125rem] pt-[0.46875rem] text-sm font-medium text-white opacity-100 shadow-[0_0.0625rem_0.125rem_0_rgba(0,0,0,0.05)] sm:inline-flex sm:w-full md:w-[6.229375rem] hover:cursor-pointer",
  drawerSubscribe:
    "inline-flex h-9 items-center justify-center rounded-[0.375rem] bg-[#D30046] px-4 pb-[0.53125rem] pt-[0.46875rem] text-sm font-medium text-white opacity-100 shadow-[0_0.0625rem_0.125rem_0_rgba(0,0,0,0.05)] sm:w-full md:w-[6.229375rem]",
  header: "fixed inset-x-0 top-0 z-40 border-b border-border bg-background",
  iconButton:
    "flex size-10 items-center justify-center text-foreground sm:size-9",
  mobileMenuButton:
    "flex size-10 items-center justify-center text-foreground sm:hidden",
  mobileMenuIcon: "size-5 shrink-0 bg-current",
  nav: `mx-auto flex h-14 w-full items-center justify-between gap-4 ${layoutStyles.contentWidth} ${layoutStyles.pageGutter}`,
  navList:
    "hidden min-w-0 flex-1 items-center justify-center gap-2 overflow-x-auto text-sm font-medium text-muted-foreground sm:flex",
  navLink:
    "flex h-9 w-[5.346875rem] items-center justify-center gap-1.5 rounded-lg px-3 py-2 align-middle text-[0.875rem] font-semibold leading-5 tracking-normal transition-colors hover:bg-surface-muted hover:text-foreground",
  navLinkActive: "text-[#D30046]",
  navLinkInactive: "text-muted-foreground",
  searchPanel:
    "absolute inset-x-0 top-14 border-b border-border bg-background",
  searchPanelInner:
    `mx-auto flex h-14 w-full items-center ${layoutStyles.contentWidth} ${layoutStyles.pageGutter}`,
  searchInput:
    "h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-[#D6253B]",
  searchIcon: "size-5 shrink-0 bg-current",
  themeButton:
    "hidden size-9 items-center justify-center text-foreground sm:flex",
};
