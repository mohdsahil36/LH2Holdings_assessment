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

  return (
    <div
      className={`mx-auto w-full ${layoutStyles.pageGutter} ${width} ${className}`}
    >
      {children}
    </div>
  );
}
