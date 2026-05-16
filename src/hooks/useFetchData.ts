import { useEffect, useState } from "react";

export type FetchError = {
  status: number;
  message?: string;
};

export type FetchResult<T> = {
  data: T | null;
  loading: boolean;
  error: FetchError | null;
};

export function useFetchData<T>(url: string): FetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FetchError | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw { status: response.status, message: response.statusText } as FetchError;
        }
        const json = (await response.json()) as T;
        if (!cancelled) setData(json);
      } catch (err) {
        if (cancelled || (err as { name?: string }).name === "AbortError") return;
        setError(err as FetchError);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}
