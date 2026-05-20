import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/types/User";
import ApiClient from "@/service/ApiService";

const apiClient = new ApiClient();

export const useInstructorStatus = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const checkInstructorStatus = async () => {
      try {
        setLoading(true);

        const response = await apiClient.get<{
          status: string;
          data?: { user: User };
          message?: string;
        }>("auth/me");

        if (response?.data?.status === "success") {
          const user = response.data.data?.user;
          if (user) {
            if (user.isInstructor) {
              router.push("/dashboard/instructor");
              return;
            }

            setUserData(user);
            if (!user.phoneNumber) {
              setShowAuthModal(true);
            }
          }
        }
      } catch {
        // Error handling
      } finally {
        setLoading(false);
      }
    };

    checkInstructorStatus();
  }, [router]);

  const handleVerificationSuccess = async (_token: string) => {
    setShowAuthModal(false);
    window.location.reload();
  };

  return {
    loading,
    userData,
    showAuthModal,
    setShowAuthModal,
    handleVerificationSuccess,
  };
};
