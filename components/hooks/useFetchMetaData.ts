"use client";
import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import ApiClient from "@/service/ApiService";
import { useMetadata } from "@/providers/MetadataProvider";

interface UseFetchMetaDataOptions<T> {
  endpoint: string;
  slug?: string;
  defaultTitle?: string;
  defaultDesc?: string;
  onSuccess?: (data: T) => void;
  onError?: (err: unknown) => void;
  getTitle?: (data: T) => string;
  getDescription?: (data: T) => string;
  resetOnUnmount?: boolean;
}

export function useFetchMetaData<T = any>({
  endpoint,
  slug,
  defaultTitle = "Loading...",
  defaultDesc = "Please wait while we fetch the data.",
  onSuccess,
  onError,
  getTitle,
  getDescription,
  resetOnUnmount = true,
}: UseFetchMetaDataOptions<T>) {
  const api = useMemo(() => new ApiClient(), []);
  const [data, setData] = useState<T | null>(null);
  const [pageTitle, setPageTitle] = useState(defaultTitle);
  const [desc, setDesc] = useState(defaultDesc);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { setMetadata, resetMetadata } = useMetadata();
  const didSetMetadataRef = useRef(false);

  const handleSetMetadata = useCallback(
    (title: string, description: string) => {
      setPageTitle(title);
      setDesc(description);
      setMetadata(title, description);
      didSetMetadataRef.current = true;
    },
    [setMetadata],
  );

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const path = slug ? `${endpoint}/${slug}` : endpoint;
        const res = await api.get<{ data: { data: Record<string, T> } }>(
          path,
          {},
          {},
          false,
        );
        const item = res?.data?.data as T | undefined;

        if (cancelled) return;

        if (item) {
          setData(item);
          const title = getTitle ? getTitle(item) : defaultTitle;
          const description = getDescription
            ? getDescription(item)
            : defaultDesc;
          handleSetMetadata(title, description);
          onSuccess?.(item);
        } else {
          setError("Item not found");
          handleSetMetadata("Not found", "No data found for this item.");
        }
      } catch (err) {
        if (cancelled) return;

        const errorMessage =
          err instanceof Error ? err.message : "Unknown error";
        setError(errorMessage);
        handleSetMetadata("Error", "An error occurred while fetching data.");
        onError?.(err);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
      if (resetOnUnmount && didSetMetadataRef.current) {
        resetMetadata();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api, slug, endpoint, resetOnUnmount]);

  return { data, pageTitle, desc, loading, error };
}
