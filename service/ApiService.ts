import { getAuthToken, removeAuthToken } from "@/utils/cookies";
import axios, { AxiosInstance, AxiosResponse } from "axios";
import { toast } from "sonner";

class ApiClient {
  private baseURL: string;
  private axiosInstance: AxiosInstance;
  private defaultHeaders: Record<string, string>;

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || "";
    this.defaultHeaders = {};
    this.axiosInstance = axios.create({
      baseURL: this.baseURL,
    });

    // Initialize with token from cookies if available
    this.initializeTokenFromCookies();

    // Add request interceptor to check for token before each request
    this.axiosInstance.interceptors.request.use((config) => {
      this.addTokenFromCookiesIfAvailable(config);
      return config;
    });
  }

  // defines whether the request should navigate to the not found page or not
  private shouldTriggerNotFound(url: string): boolean {
    const pageDataPatterns = [
      /courses\/[^\/\?]+/,
      /instructors\/[^\/\?]+/,
      /categories\/[^\/\?]+/,
      /episodes\/[^\/\?]+/,
      // Add more patterns as needed
    ];
    return pageDataPatterns.some((pattern) => pattern.test(url));
  }

  // Initialize token from cookies during class instantiation
  private initializeTokenFromCookies(): void {
    if (typeof document !== "undefined") {
      const token = this.getTokenFromCookies();
      if (token) {
        this.setAccessToken(token);
      }
    }
  }

  // Get token from cookies
  private getTokenFromCookies(): string | null {
    if (typeof document === "undefined") return null;

    const cookies = document.cookie.split(";");
    for (const cookie of cookies) {
      const [name, value] = cookie.trim().split("=");
      if (name === "auth_token" || name === "accessToken") {
        return decodeURIComponent(value);
      }
    }
    return null;
  }

  // Add token from cookies to request config if not already present
  private addTokenFromCookiesIfAvailable(config: any): void {
    // Only add token if Authorization header is not already set
    if (
      typeof document !== "undefined" &&
      !config.headers?.Authorization &&
      !this.defaultHeaders.Authorization
    ) {
      const token = this.getTokenFromCookies();
      if (token) {
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${token}`,
        };
      }
    }
  }

  // Set default headers for all requests
  public setDefaultHeaders(newHeaders: Record<string, string>): void {
    this.defaultHeaders = { ...this.defaultHeaders, ...newHeaders };
    Object.assign(this.axiosInstance.defaults.headers.common, newHeaders);
  }

  // Set Bearer token for authentication
  public setAccessToken(token: string): void {
    this.setDefaultHeaders({ Authorization: `Bearer ${token}` });
  }

  // Generic fetch request with cache control and revalidation options
  public async fetch<T>(
    endpoint: string,
    cache: RequestCache = "default",
    headers?: Record<string, string>,
    isRevalidate: boolean = false,
    revalidate: number = 60,
    tags: string[] = [],
  ): Promise<AxiosResponse<T> | undefined> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "GET",
        cache: cache,
        headers: { ...this.defaultHeaders, ...headers },
        ...(isRevalidate && {
          next: {
            revalidate: revalidate,
            tags: tags,
          },
        }),
      });
      return response.json();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw this.handleError(error, endpoint);
      }
    }
  }

  // Generic GET request (Read)
  public async get<T>(
    endpoint: string,
    params: Record<string, unknown> = {},
    headers: Record<string, string> = {},
    isToast?: boolean,
  ): Promise<AxiosResponse<T> | undefined> {
    try {
      const response = await this.axiosInstance.get<T>(endpoint, {
        params,
        headers: { ...this.defaultHeaders, ...headers },
      });
      return response;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw this.handleError(error, endpoint, isToast);
      }
    }
  }

  // Generic POST request (Create)
  public async post<T, D>(
    endpoint: string,
    data: D = {} as D,
    headers: Record<string, string> = {},
    isToast?: boolean,
  ): Promise<AxiosResponse<T> | undefined> {
    try {
      const response = await this.axiosInstance.post<T>(endpoint, data, {
        headers: { ...this.defaultHeaders, ...headers },
      });
      return response;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw this.handleError(error, endpoint, isToast);
      }
    }
  }

  // Generic PUT request (Update)
  public async put<T, D>(
    endpoint: string,
    data: D = {} as D,
    headers: Record<string, string> = {},
    isToast?: boolean,
  ): Promise<AxiosResponse<T> | undefined> {
    try {
      const response = await this.axiosInstance.put<T>(endpoint, data, {
        headers: { ...this.defaultHeaders, ...headers },
      });
      return response;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw this.handleError(error, endpoint, isToast);
      }
    }
  }

  // Generic PATCH request (Partial Update)
  public async patch<T, D>(
    endpoint: string,
    data: D = {} as D,
    headers: Record<string, string> = {},
    suppressToast: boolean = false,
    isToast?: boolean,
  ): Promise<AxiosResponse<T> | undefined> {
    try {
      const response = await this.axiosInstance.patch<T>(endpoint, data, {
        headers: { ...this.defaultHeaders, ...headers },
      });
      return response;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw this.handleError(error, endpoint, suppressToast, isToast);
      }
    }
  }

  // Generic DELETE request (Delete)
  public async delete<T>(
    endpoint: string,
    params: Record<string, unknown> = {},
    headers: Record<string, string> = {},
    isToast?: boolean,
  ): Promise<AxiosResponse<T> | undefined> {
    try {
      const response = await this.axiosInstance.delete<T>(endpoint, {
        params,
        headers: { ...this.defaultHeaders, ...headers },
      });
      return response;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw this.handleError(error, endpoint, isToast);
      }
    }
  }

  // Upload files with FormData
  public async uploadFile<T>(
    endpoint: string,
    formData: FormData,
    onUploadProgress?: (progressEvent: ProgressEvent) => void,
    headers: Record<string, string> = {},
    isToast?: boolean,
  ): Promise<AxiosResponse<T> | undefined> {
    try {
      const response = await this.axiosInstance.post<T>(endpoint, formData, {
        headers: {
          ...this.defaultHeaders,
          ...headers,
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: onUploadProgress as
          | ((progressEvent: import("axios").AxiosProgressEvent) => void)
          | undefined,
      });
      return response;
    } catch (error) {
      throw this.handleError(error, endpoint, isToast);
    }
  }

  // Fetch instructor sales analytics
  public async getInstructorSalesAnalytics<T>(): Promise<
    AxiosResponse<T> | undefined
  > {
    return this.get<T>("/instructors/sales-analytics");
  }

  // Error handling
  private handleError(
    error: unknown,
    endpoint: string,
    suppressToast: boolean = false,
    isToast: boolean = true,
  ): Error {
    // isToast = isToast === undefined ? true : false;
    if (axios.isAxiosError(error)) {
      // Network error (no connection to server)
      if (
        error.code === "ECONNABORTED" ||
        error.message.includes("Network Error")
      ) {
        if (typeof window !== "undefined" && !suppressToast) {
          toast.error("ارتباط با سرور برقرار نشد");
        }
        return new Error("Network error: Unable to connect to the server");
      }

      // Response exists (server responded with an error)
      if (error.response) {
        const { status, data } = error.response;

        interface ErrorResponse {
          message?: string;
        }
        if (status === 404) {
          if (this.shouldTriggerNotFound(endpoint)) {
            window.location.href = "/not-found";
          }
        }
        if (data.message && (isToast === undefined || true ? true : false)) {
          if (typeof window !== "undefined" && !suppressToast) {
            toast.error(data.message);
          }
        }
        if (status === 401) {
          if (!!getAuthToken()) {
            removeAuthToken();
            setTimeout(() => {
              window.location.reload();
            }, 1500);
          }
        }

        const message = `${
          (data as ErrorResponse)?.message || "Unknown error"
        }`;
        const customError = new Error(message);
        Object.defineProperty(customError, "cause", { value: error });
        return customError;
      }
      // Request was made but no response received
      else if (error.request) {
        const message = "No response received from the server";
        if (typeof window !== "undefined" && !suppressToast) {
          toast.error("پاسخی از سرور دریافت نشد");
        }
        const customError = new Error(message);
        Object.defineProperty(customError, "cause", { value: error });
        return customError;
      }
    }
    return error instanceof Error ? error : new Error(String(error));
  }
}

export default ApiClient;
