"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Article } from "@/features/news/types/article";

type NewsStatus = "idle" | "loading" | "success" | "error";

type NewsState<T> = {
  data: T | null;
  error: string | null;
  isLoading: boolean;
  refetch: () => void;
  status: NewsStatus;
};

// Keep the fetch wrapper small so each hook only deals with the data it needs.
async function fetchJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  const payload = (await response.json()) as T & { message?: string };

  if (!response.ok) {
    throw new Error(payload.message ?? "Request failed.");
  }

  return payload;
}

function useNewsRequest<T>(url: string): NewsState<T> {
  // Start in a loading state so the page can show a clear first render.
  const [state, setState] = useState<Omit<NewsState<T>, "refetch">>({
    data: null,
    error: null,
    isLoading: true,
    status: "idle",
  });
  const [reloadCount, setReloadCount] = useState(0);

  // Expose a stable retry function for empty/error states without re-creating it on every render.
  const refetch = useCallback(() => {
    setReloadCount((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    // The browser calls our own API route, keeping the real news API key server-side.
    async function load() {
      setState((current) => ({
        data: current.data,
        error: null,
        isLoading: true,
        status: "loading",
      }));

      try {
        const data = await fetchJson<T>(url, controller.signal);

        setState({ data, error: null, isLoading: false, status: "success" });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setState({
          data: null,
          error: error instanceof Error ? error.message : "Unable to load news.",
          isLoading: false,
          status: "error",
        });
      }
    }

    load();

    // Abort the request if the user navigates away or a new request replaces this one.
    return () => {
      controller.abort();
    };
  }, [reloadCount, url]);

  return { ...state, refetch };
}

export function useNewsArticles() {
  const request = useNewsRequest<{ articles: Article[] }>("/api/news");

  return {
    ...request,
    data: request.data?.articles ?? null,
  };
}

export function useNewsArticle(slug: string) {
  // Encode the slug before it becomes part of the API route.
  const articleUrl = useMemo(
    () => `/api/news/${encodeURIComponent(slug)}`,
    [slug],
  );
  const request = useNewsRequest<{ article: Article }>(articleUrl);

  return {
    ...request,
    data: request.data?.article ?? null,
  };
}
