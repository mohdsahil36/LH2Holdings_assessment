import type { ReactNode } from "react";
import { layoutStyles } from "@/components/layout/layout.styles";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "page" | "article";
};

export function Container({
  children,
  className = "",
  size = "page",
}: ContainerProps) {
  const width = size === "article" ? "max-w-3xl" : layoutStyles.contentWidth;
  const gutter = layoutStyles.pageGutter;

  return (
    <div className={`mx-auto w-full ${gutter} ${width} ${className}`}>
      {children}
    </div>
  );
}
