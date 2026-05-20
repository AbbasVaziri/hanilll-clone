import ApiClient from "./ApiService";
import { ApiMessagesResponse } from "@/types/Message";

class MessageService {
  private apiClient: ApiClient;

  constructor() {
    this.apiClient = new ApiClient();
  }

  async getMessages(options?: {
    limit?: number;
    roles?: string | string[];
    sort?: string;
    status?: "active" | "inactive";
  }): Promise<ApiMessagesResponse | null> {
    try {
      // Ensure Authorization header is set for this request
      const token = this.getTokenFromCookies();
      if (token) {
        this.apiClient.setAccessToken(token);
      }

      const params: Record<string, unknown> = {};
      if (options?.limit !== undefined) params.limit = options.limit;
      if (options?.status !== undefined) params.status = options.status;
      if (options?.sort !== undefined) params.sort = options.sort;
      if (options?.roles !== undefined)
        params.roles = Array.isArray(options.roles)
          ? options.roles.join(",")
          : options.roles;

      const response = await this.apiClient.get<ApiMessagesResponse>(
        "/messages",
        params,
      );

      return response?.data || null;
    } catch (error) {
      console.error("Error fetching messages:", error);
      return null;
    }
  }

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
}

export const messageService = new MessageService();
