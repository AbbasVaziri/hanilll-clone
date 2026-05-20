import { useState, useEffect } from "react";
import ApiClient from "@/service/ApiService";

interface Province {
  _id: string;
  name: string;
  nameFa: string;
}

export const useProvinces = (searchQuery?: string) => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        setLoading(true);
        setError(null);

        const apiClient = new ApiClient();
        const url = searchQuery
          ? `provinces?q.nameFa=${encodeURIComponent(searchQuery)}`
          : "provinces";

        const response = await apiClient.get<{
          data: {
            provinces: Province[];
          };
        }>(url);

        if (response?.data?.data?.provinces) {
          setProvinces(response.data.data.provinces);
        }
        // else {
        //   setProvinces([]);
        // }
      } catch (err) {
        console.error("Error fetching provinces:", err);
        // setError("خطا در بارگذاری لیست استان‌ها");
        // setProvinces([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProvinces();
  }, [searchQuery]);

  return {
    provinces,
    loading,
    error,
  };
};
