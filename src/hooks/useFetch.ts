import { useEffect, useState } from "react";

export function useFetch<T>(url: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    setData(null);
  }, [url]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      if (!url) return;

      try {
        setIsLoading(true);
        setFetchError(null);

        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

        const json = (await response.json()) as T;
        setData(json);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        setFetchError(error instanceof Error ? error.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
    return () => controller.abort();
  }, [url]);

  return { data, isLoading, fetchError };
}
