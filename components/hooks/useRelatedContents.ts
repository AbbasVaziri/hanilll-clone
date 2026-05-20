"use client";

import { useEffect, useMemo, useState } from "react";
import ApiClient from "@/service/ApiService";
import { RelatedContent } from "@/types/RelatedContent";

const pickRelatedContents = (payload: unknown): RelatedContent[] => {
  if (!payload) return [];
  if (Array.isArray(payload)) {
    return payload as RelatedContent[];
  }

  const keysToTry = ["relatedContents", "contents", "items", "data"];
  for (const key of keysToTry) {
    const candidate = (payload as Record<string, unknown>)[key];
    if (Array.isArray(candidate)) {
      return candidate as RelatedContent[];
    }
  }

  return [];
};

const useRelatedContents = (eventID?: string) => {
  const apiClient = useMemo(() => new ApiClient(), []);
  const [relatedContents, setRelatedContents] = useState<RelatedContent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!eventID) {
      setRelatedContents([]);
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;

    const fetchContents = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiClient.get<{ data?: unknown }>(
          "related-content",
          {
            eventID,
          },
          {},
          false,
        );
        if (cancelled) return;

        const payload = response?.data?.data;
        const data = pickRelatedContents(payload);
        setRelatedContents(data);
      } catch (err) {
        if (cancelled) return;
        setRelatedContents([]);
        setError(
          err instanceof Error ? err.message : "خطا در دریافت محتواهای مرتبط",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchContents();

    return () => {
      cancelled = true;
    };
  }, [apiClient, eventID]);

  return { relatedContents, loading, error };
};

export default useRelatedContents;
