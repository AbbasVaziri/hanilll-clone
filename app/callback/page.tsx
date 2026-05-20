"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/service/AuthService";
import { setAuthToken } from "@/utils/cookies";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";

const LoginPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { refreshAuth } = useAuthSlice();

  useEffect(() => {
    const handleLoginCallback = async () => {
      try {
        const user = await authService.handleCallback();
        if (user) {
          setAuthToken(user.access_token);
          // Refresh auth state to update Redux store with user data
          refreshAuth();
          // Small delay to ensure Redux state is updated before redirect
          setTimeout(() => {
            router.push("/");
          }, 100);
        } else {
          setError("Login failed. User not found.");
        }
      } catch (err) {
        setError("Login error: " + (err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    handleLoginCallback();
  }, [router, refreshAuth]);

  if (loading) return <div>در حال ورود...</div>;
  if (error) return <div>خطا در ورود: {error}</div>;

  return null;
};

export default LoginPage;
