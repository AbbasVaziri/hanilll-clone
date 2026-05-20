import { authService } from "@/service/AuthService";

export const useAuth = () => {
  return {
    login: authService.login.bind(authService),
    logout: authService.logout.bind(authService),
    getUser: authService.getUser.bind(authService),
    handleCallback: authService.handleCallback.bind(authService),
  };
};
