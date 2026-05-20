import { useState, useEffect, useCallback } from "react";
import { Province, City } from "@/components/pages/profile/types/user";
import ApiClient from "@/service/ApiService";

const apiClient = new ApiClient();

export const useLocationData = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [citiesName, setCitiesName] = useState<City[]>([]);
  const [loadingProvinces, setLoadingProvinces] = useState(false);
  const [loadingCitiesName, setLoadingCitiesName] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  const fetchProvinces = async () => {
    try {
      setLoadingProvinces(true);
      const response = await apiClient.get<{
        status: string;
        data?: { provinces: Province[] };
        message?: string;
      }>("provinces");
      if (
        response?.data?.status === "success" &&
        response.data.data?.provinces
      ) {
        setProvinces(response.data.data.provinces);
      }
    } catch (error) {
      console.error("Error fetching provinces:", error);
    } finally {
      setLoadingProvinces(false);
    }
  };

  const getCitiesByName = useCallback(async (cityTitle: string) => {
    const trimmed = cityTitle.trim();
    if (!trimmed) {
      setCitiesName([]);
      return;
    }

    try {
      setLoadingCitiesName(true);
      const response = await apiClient.get<{
        status: string;
        data?: { cities: City[] };
        message?: string;
      }>(`cities?q.nameFa=${trimmed}`);
      if (response?.data?.status === "success" && response.data.data?.cities) {
        setCitiesName(response.data.data.cities);
      } else {
        setCitiesName([]);
      }
    } catch (error) {
      console.error("Error fetching cities by name:", error);
      setCitiesName([]);
    } finally {
      setLoadingCitiesName(false);
    }
  }, []);

  const fetchCities = useCallback(async (provinceId: string) => {
    try {
      setLoadingCities(true);
      const response = await apiClient.get<{
        status: string;
        data?: { cities: City[] };
        message?: string;
      }>(`cities?provinceID=${provinceId}`);
      if (response?.data?.status === "success" && response.data.data?.cities) {
        setCities(response.data.data.cities);
      }
    } catch (error) {
      console.error("Error fetching cities:", error);
    } finally {
      setLoadingCities(false);
    }
  }, []);

  useEffect(() => {
    fetchProvinces();
  }, []);

  return {
    provinces,
    cities,
    loadingProvinces,
    loadingCities,
    loadingCitiesName,
    citiesName,
    getCitiesByName,
    fetchCities,
    setCities,
  };
};
