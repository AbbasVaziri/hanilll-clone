import { useMemo, useReducer, useEffect, useRef } from "react";
import ApiClient from "@/service/ApiService";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { FilterKey, FilterState } from "@/types/event";

const slugify = (text: string) => {
  return text ? text.trim().replace(/\s+/g, "-") : "";
};

export const useEventFilters = () => {
  const apiClient = useMemo(() => new ApiClient(), []);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const isInitialMount = useRef(true);
  const prevFiltersRef = useRef<string>("");

  const getInitialFilters = (): Record<FilterKey, string | string[]> => {
    return {
      categoryID: [],
      minimumPrice: searchParams.get("minimumPrice") ?? "",
      holdingType: searchParams.get("holdingType") ?? "",
      time: searchParams.get("time") ?? "",
      hasGift: searchParams.get("hasGift") ?? "",
      cities: searchParams.get("cities")?.split(",")?.filter(Boolean) ?? [],
    };
  };

  const initialState: FilterState = {
    selectedFilters: getInitialFilters(),
    categories: [],
    cities: [],
    loadingCategories: true,
    loadingCities: false,
    error: null,
  };

  const [state, dispatch] = useReducer(
    (prevState: FilterState, action: { type: string; payload?: any }) => {
      switch (action.type) {
        case "SET_SELECTED":
          return {
            ...prevState,
            selectedFilters: {
              ...prevState.selectedFilters,
              [action.payload.key]: action.payload.value,
            },
          };
        case "SET_CATEGORIES":
          return { ...prevState, categories: action.payload };
        case "SET_CITIES":
          return { ...prevState, cities: action.payload };
        case "SET_LOADING_CATEGORIES":
          return { ...prevState, loadingCategories: action.payload };
        case "SET_LOADING_CITIES":
          return { ...prevState, loadingCities: action.payload };
        case "SET_ERROR":
          return { ...prevState, error: action.payload };
        case "RESET_FILTERS":
          return {
            ...prevState,
            selectedFilters: {
              categoryID: [],
              minimumPrice: "",
              holdingType: "",
              time: "",
              hasGift: "",
              cities: [],
            },
          };
        default:
          return prevState;
      }
    },
    initialState,
  );

  useEffect(() => {
    if (state.categories.length > 0) {
      const categorySlugParam = searchParams.get("category");

      if (categorySlugParam) {
        const slugs = categorySlugParam.split(",").filter(Boolean);

        const matchedIds: string[] = state.categories
          .filter((cat: { _id: string; title: string }) =>
            slugs.includes(slugify(cat.title)),
          )
          .map((cat: { _id: string }) => cat._id);

        const currentIds = state.selectedFilters.categoryID;
        const isSame =
          Array.isArray(currentIds) &&
          matchedIds.length === currentIds.length &&
          matchedIds.every((val) => currentIds.includes(val));

        if (!isSame) {
          dispatch({
            type: "SET_SELECTED",
            payload: { key: "categoryID", value: matchedIds },
          });
        }
      }
    }
  }, [state.categories]);

  useEffect(() => {
    const currentFiltersStr = JSON.stringify(state.selectedFilters);

    if (isInitialMount.current) {
      isInitialMount.current = false;
      prevFiltersRef.current = currentFiltersStr;
      return;
    }

    const filtersChanged = prevFiltersRef.current !== currentFiltersStr;
    if (!filtersChanged) return;

    prevFiltersRef.current = currentFiltersStr;
    const params = new URLSearchParams(searchParams.toString());

    const sortValue = params.get("sort");
    params.delete("page");
    params.delete("sort");

    Object.entries(state.selectedFilters).forEach(([key, value]) => {
      if (key === "categoryID") {
        params.delete("categoryID");
        params.delete("category");

        if (Array.isArray(value) && value.length > 0) {
          const categorySlugs = value
            .map((id) => {
              const cat = state.categories.find((c: any) => c._id === id);
              return cat ? slugify(cat.title) : null;
            })
            .filter(Boolean);

          if (categorySlugs.length > 0) {
            params.set("category", categorySlugs.join(","));
          }
        }
      } else if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
      } else if (typeof value === "string" && value && value !== "all") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    let finalUrl = params.toString();
    const endParams: string[] = [];
    if (sortValue) {
      endParams.push(`sort=${sortValue}`);
    }
    endParams.push("page=1");

    if (finalUrl) {
      finalUrl = `${finalUrl}&${endParams.join("&")}`;
    } else {
      finalUrl = endParams.join("&");
    }

    router.replace(`${pathname}?${finalUrl}`, { scroll: false });
  }, [state.selectedFilters, state.categories, pathname, router]);

  useEffect(() => {
    const fetchCategories = async () => {
      dispatch({ type: "SET_LOADING_CATEGORIES", payload: true });
      try {
        const response = await apiClient.get<{
          status: string;
          data?: {
            categories: { _id: string; title: string; description?: string }[];
          };
          message?: string;
        }>("/categories", {}, {}, false);

        if (
          response?.data?.status === "success" &&
          response.data.data?.categories
        ) {
          dispatch({
            type: "SET_CATEGORIES",
            payload: response.data.data.categories,
          });
        } else {
          dispatch({
            type: "SET_ERROR",
            payload: "دریافت دسته‌بندی‌ها ناموفق بود",
          });
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        dispatch({ type: "SET_ERROR", payload: "خطا در دریافت دسته‌بندی‌ها" });
      } finally {
        dispatch({ type: "SET_LOADING_CATEGORIES", payload: false });
      }
    };

    fetchCategories();
  }, [apiClient]);

  useEffect(() => {
    const fetchCities = async () => {
      dispatch({ type: "SET_LOADING_CITIES", payload: true });
      try {
        const response = await apiClient.get<{
          success: boolean;
          count?: number;
          data: { province: string; city: string }[];
        }>("/events/cities", {}, {}, false);

        if (response?.data?.success && response.data.data) {
          dispatch({
            type: "SET_CITIES",
            payload: response.data.data,
          });
        } else {
          dispatch({
            type: "SET_ERROR",
            payload: "دریافت شهرها ناموفق بود",
          });
        }
      } catch (error) {
        console.error("Error fetching cities:", error);
        dispatch({ type: "SET_ERROR", payload: "خطا در دریافت شهرها" });
      } finally {
        dispatch({ type: "SET_LOADING_CITIES", payload: false });
      }
    };

    fetchCities();
  }, [apiClient]);

  const handleSelect = (key: FilterKey, id: string) => {
    const current = state.selectedFilters[key];
    let newValue: string | string[];

    if (Array.isArray(current)) {
      newValue = current.includes(id)
        ? current.filter((x) => x !== id)
        : [...current, id];
    } else {
      newValue = current === id ? "" : id;
    }
    dispatch({ type: "SET_SELECTED", payload: { key, value: newValue } });
  };

  const handleResetAll = () => {
    dispatch({ type: "RESET_FILTERS" });
  };

  return {
    ...state,
    loadingCities: state.loadingCities,
    handleResetAll,
    handleSelect,
  };
};
