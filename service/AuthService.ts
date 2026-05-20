import { UserManager, User, WebStorageStateStore } from "oidc-client-ts";
import { usePathname } from "next/navigation";

class AuthService {
  private userManager: UserManager;

  constructor() {
    const pathname =
      typeof window !== "undefined"
        ? window.location.origin
        : "http://localhost:3000";

    this.userManager = new UserManager({
      authority: "https://accounts.google.com",
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      redirect_uri: `${pathname}/callback`,
      response_type: "code",
      scope: "openid profile email",
      post_logout_redirect_uri: pathname,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
    });
  }

  public async login(): Promise<void> {
    try {
      await this.userManager.signinRedirect();
    } catch (error) {
      console.error("Error during login:", error);
      throw error;
    }
  }

  public async handleCallback(): Promise<User | null> {
    try {
      const user = await this.userManager.signinRedirectCallback();
      return user;
    } catch (error) {
      console.error("Error handling callback:", error);
      return null;
    }
  }

  public async getUser(): Promise<User | null> {
    try {
      return await this.userManager.getUser();
    } catch (error) {
      console.error("Error getting user:", error);
      return null;
    }
  }

  public async logout(): Promise<void> {
    try {
      await this.userManager.signoutRedirect();
    } catch (error) {
      console.error("Error during logout:", error);
      throw error;
    }
  }
}

export const authService = new AuthService();
