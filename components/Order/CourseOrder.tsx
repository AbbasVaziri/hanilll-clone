"use client";
import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import ApiClient from "@/service/ApiService";
import { getAuthToken } from "@/utils/cookies";
import PhoneVerificationOrder from "@/components/Auth/PhoneVerificationOrder";
import { ShoppingData } from "@/types/Shopping";

function CourseOrder() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [redirecting, setRedirecting] = useState(false);
  const [form, setForm] = useState({ name: "", lastName: "", phone: "" });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [userId, setUserId] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState("");

  const apiClient = useMemo(() => new ApiClient(), []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = await getAuthToken();
        if (!token) {
          setLoading(false);
          return;
        }
        apiClient.setAccessToken(token);
        const response = await apiClient.get<{
          status: string;
          data?: { user: any };
          message?: string;
        }>("auth/me");
        const user = response?.data?.data?.user;
        if (user?.phoneNumber) {
          setRedirecting(true);
          router.replace("/order/shoppingcart");
          return;
        }
        setUserId(user?._id || null);
        setForm({
          name: user?.name || "",
          lastName: user?.lastName || "",
          phone: user?.phoneNumber || "",
        });
      } catch (e) {
        console.error("Error fetching user data:", e);
      } finally {
        setLoading(false);
      }
    };

    const fetchCartData = async () => {
      try {
        const token = await getAuthToken();
        if (token) {
          apiClient.setAccessToken(token);
          const result = await apiClient.get<ShoppingData>(`shopping/cart`);
          setCartItemsCount(result?.data?.data?.cart?.items?.length ?? 0);
        }
      } catch (error) {
        console.error("Error fetching cart data:", error);
      }
    };

    fetchUser();
    fetchCartData();
  }, [router, apiClient]);

  const isValidPhone = (phoneNumber: string): boolean => {
    const iranianMobileRegex = /^09[0-9]{9}$/;
    return iranianMobileRegex.test(phoneNumber);
  };

  const handleVerificationSuccess = async (token: string) => {
    try {
      apiClient.setAccessToken(token);

      if (userId) {
        await apiClient.patch<
          { status: string; message?: string },
          { name: string; lastName: string; phoneNumber: string }
        >(`users/${userId}`, {
          name: form.name,
          lastName: form.lastName,
          phoneNumber: form.phone,
        });
      }
    } catch (_error) {}

    router.push("/order/shoppingcart");
  };

  if (loading || redirecting) {
    return null;
  }

  return (
    <div className="w-full min-h-screen rounded-none shadow-none bg-gray-50 flex items-start justify-start flex-col pt-4 md:pt-8">
      <div className="w-full md:max-w-2xl mx-auto md:px-0">
        <div className="w-full mb-6">
          <div className="py-6 px-8 md:px-4">
            <div className="flex items-center px-6 ">
              <div className="w-8 h-8 border-2 border-Primary-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <div className="w-1.5 h-1.5 bg-Primary-6 rounded-full" />
              </div>
              <div className="flex-1 h-0.5 bg-gray-300"></div>
              <div className="w-8 h-8 border-2 border-gray-300 rounded-full bg-white flex-shrink-0" />
            </div>

            <div className="flex justify-between mt-2">
              <span className="text-md">ثبت اطلاعات فردی</span>
              <span className="text-md text-gray-400">
                سبد خرید ({cartItemsCount})
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-t-4xl p-4 md:p-8 md:px-30 w-full md:w-[666px] min-h-[400px] md:min-h-[529px] md:rounded-b-4xl pb-safe-area-inset-bottom md:pb-8">
          <div className="text-center font-semibold text-lg mb-8">
            مشخصات شرکت‌کننده
          </div>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (!form.phone.trim()) {
                setPhoneError(
                  "شماره موبایل ثبت نشده است، لطفاً برای تکمیل سفارش، شماره خود را وارد نمایید.",
                );
                return;
              }
              if (!isValidPhone(form.phone)) {
                setPhoneError("لطفاً شماره موبایل معتبر وارد کنید.");
                return;
              }
              setPhoneError("");
              setShowAuthModal(true);
            }}
          >
            <div>
              <label className="block text-right text-sm mb-1 font-medium">
                شماره موبایل
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  if (value.length <= 11) {
                    setForm((f) => ({ ...f, phone: value }));
                    if (phoneError) {
                      setPhoneError("");
                    }
                  }
                }}
                placeholder="مثال:*********۰۹"
                className={`w-full border rounded-lg px-3 py-3 text-left text-sm ${
                  phoneError ? "border-red-500" : "border-gray-300"
                }`}
                dir="ltr"
              />
              {phoneError && (
                <p className="text-red-500 text-sm mt-1 text-right">
                  {phoneError}
                </p>
              )}
            </div>
            <div>
              <label className="block text-right text-sm mb-1 font-medium">
                نام
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg px-3  py-3 text-right focus:outline-none focus:ring-2 focus:ring-Primary-6"
              />
            </div>
            <div>
              <label className="block text-right text-sm mb-1 font-medium">
                نام خانوادگی
              </label>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, lastName: e.target.value }))
                }
                className="w-full border border-gray-300 rounded-lg px-3  py-3 text-right focus:outline-none focus:ring-2 focus:ring-Primary-6"
              />
            </div>
            <div className="flex justify-center pb-12">
              <button
                type="submit"
                className="w-full md:w-auto px-8 bg-Primary-6 text-white rounded-lg py-3 mt-14 md:text-m md:px-15 cursor-pointer"
              >
                تایید و دریافت کد
              </button>
            </div>
          </form>
        </div>
      </div>
      <PhoneVerificationOrder
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleVerificationSuccess}
        initialPhone={form.phone}
      />
    </div>
  );
}

export default CourseOrder;
