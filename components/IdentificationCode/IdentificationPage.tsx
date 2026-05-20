"use client";
import Idcode from "@/public/images/Idcode";
import React, { useState, useEffect } from "react";
import Share from "@/components/icons/Share";
import Whatsapp from "@/components/icons/Whatsapp";
import Telegram from "@/components/icons/Telegram";
import Ita from "@/components/icons/Ita";
import { useToast } from "@/components/hooks/useToast";
import Idcode2 from "@/components/icons/Idcode2";
import Copy2 from "@/components/icons/Copy2";
import Bale from "@/components/icons/Bale";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import ApiClient from "@/service/ApiService";
import { useMetadata } from "@/providers/MetadataProvider";

const normalizeText = (value?: string) =>
  (value ?? "").replace(/\s+/g, " ").trim();

const buildInviteShareText = (params: {
  inviterFullName: string;
  inviteLink: string;
  identificationCode: string;
}) =>
  [
    "توام دعوتی!️",
    `شما از طرف ${params.inviterFullName} به هانیل دعوت شدین.`,
    `روی این لینک ${params.inviteLink} کلیک کنین و کد ${params.identificationCode} رو در قسمت کد معرف وارد کنین.`,
    "هانیل🩵| برای زندگی پرقدرت",
  ].join("\n");

function IdentificationPage() {
  const { setMetadata, resetMetadata } = useMetadata();
  const [baseUrl, setBaseUrl] = useState<string>("");
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAuthSlice();
  const { success: successToast, error: errorToast } = useToast();
  const apiClient = new ApiClient();

  useEffect(() => {
    setMetadata("کد معرف | هانیل", "ثبت‌‌نام در هانیل");
    return () => {
      resetMetadata();
    };
  }, [setMetadata, resetMetadata]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await apiClient.get<{
          status: string;
          data?: { user: any };
          message?: string;
        }>("auth/me");

        if (response?.data?.status === "success") {
          setUserData(response.data.data?.user);
        }
        // else {
        //   router.push("/login?redirect=" + encodeURIComponent(pathname));
        // }
      } catch (error) {
        console.error("Error fetching user data:", error);
        router.push("/login?redirect=" + encodeURIComponent(pathname));
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router, pathname]);

  const identificationCode =
    userData?.identificationCode || user?.identificationCode || "";
  const inviteLink = identificationCode
    ? `${baseUrl}/login?invite=${identificationCode}`
    : "";

  const inviterFullName = normalizeText(
    `${userData?.name ?? ""} ${userData?.lastName ?? ""}`.trim() ||
      userData?.userName ||
      "کاربر هانیل",
  );

  const inviteShareText =
    identificationCode && inviteLink
      ? buildInviteShareText({
          inviterFullName,
          inviteLink,
          identificationCode,
        })
      : "";

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(identificationCode);
      successToast("کد معرف کپی شد! ✅");
    } catch (error) {
      console.error("Error copying code:", error);
      // errorToast("خطا در کپی کردن");
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      successToast("لینک دعوت کپی شد! ✅");
    } catch (error) {
      console.error("Error copying link:", error);
      // errorToast("خطا در کپی کردن");
    }
  };

  const handleCopyInviteMessage = async () => {
    if (!inviteShareText) return;
    try {
      await navigator.clipboard.writeText(inviteShareText);
      successToast("متن دعوت کپی شد! ✅");
    } catch (error) {
      console.error("Error copying invite message:", error);
    }
  };

  // Share handlers
  const handleShare = async () => {
    if (navigator.share) {
      try {
        if (inviteShareText) {
          await navigator.share({
            title: "دعوت به هانیل",
            text: inviteShareText,
          });
        } else if (inviteLink) {
          await navigator.share({
            title: "دعوت به هانیل",
            url: inviteLink,
          });
        }
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      if (inviteShareText) {
        handleCopyInviteMessage();
      } else {
        handleCopyLink();
      }
    }
  };

  const openSocialShare = (platform: string, url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Show loading spinner while fetching user data
  if (loading) {
    return (
      <div className="bg-white py-8">
        <div className="container mx-auto max-w-[1440px] px-4 lg:px-[131px] lg:py-14">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-Primary-6"></div>
          </div>
        </div>
      </div>
    );
  }

  // Don't render anything if no user data (user will be redirected)
  if (!userData) {
    return null;
  }

  return (
    <div className="bg-white py-8">
      <div className="container mx-auto max-w-[1440px] px-4 lg:px-[131px] lg:py-14">
        <div className="flex flex-col lg:flex-row items-start lg:gap-12">
          <div className="w-full lg:hidden flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-800">
                معرفی به دوستان
              </h1>
              <p className="text-base text-gray-700 leading-relaxed">
                به دوستان خود بهترین فرصت یادگیری را هدیه دهید!
              </p>
            </div>
            <div className="w-1/2 flex justify-end">
              <Idcode2 />
            </div>
          </div>

          <div className="hidden lg:flex lg:w-1/2 justify-center">
            <Idcode />
          </div>

          <div className="w-full lg:w-1/2 space-y-6 text-right" dir="rtl">
            <h1 className="hidden lg:block text-xl lg:text-2xl font-semibold text-gray-800 mb-6 text-right">
              معرفی به دوستان
            </h1>

            <p className="hidden lg:block text-base text-gray-700 leading-relaxed">
              به دوستان خود بهترین فرصت یادگیری را هدیه دهید!
            </p>

            <p className="text-gray-600 leading-relaxed text-sm lg:text-xl">
              با معرفی دوستان خود به هانیل، هم به آن‌ها فرصت تجربه‌ی یک سرویس
              عالی را می‌دهید و هم برای خودتان امتیاز جمع‌آوری می‌کنید! هرچه
              دوستان بیشتری از طریق لینک دعوت شما ثبت‌نام کنند، امتیاز بیشتری
              دریافت خواهید کرد. این امتیازها مانند گنجینه‌ای هستند که در آینده
              نزدیک می‌توانید از آن‌ها برای دریافت مزایای ویژه، تخفیف‌ها یا
              خدمات خاص استفاده کنید.
            </p>

            <div className="text-sm lg:text-base font-semibold text-gray-800 mb-2 flex justify-between items-center">
              <span>کد معرف شما:</span>
              <div className="flex items-center gap-2">
                <span className="text-sm lg:text-lg text-gray-700 text-left">
                  {identificationCode}
                </span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 text-Primary-6 text-xs h-8 px-2  "
                >
                  <Copy2 />
                </button>
              </div>
            </div>

            {inviteShareText ? (
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-right">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <p className="text-sm font-semibold text-gray-800">
                    متن دعوت برای دوستان
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyInviteMessage}
                    className="flex shrink-0 items-center gap-1 self-end text-Primary-6 text-xs sm:self-start"
                  >
                    <Copy2 />
                    <span>کپی متن دعوت</span>
                  </button>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
                  {inviteShareText}
                </p>
              </div>
            ) : null}

            <div className="pt-10">
              <div className="text-sm lg:text-base font-semibold text-gray-800 mb-2 flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <span>لینک دعوت:</span>
                <div className="flex flex-row items-center gap-2 mt-2 lg:mt-0 lg:inline-flex justify-end text-left">
                  <Link
                    href={`/login?invite=${identificationCode}`}
                    className="text-sm lg:text-base break-all max-w-[300px] hover:underline cursor-pointer"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {inviteLink}
                  </Link>
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-1 text-Primary-6 text-xs h-8 px-2 "
                  >
                    <Copy2 />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 mb-10 md:mb-0  pt-10">
              <div className="flex justify-center lg:justify-end" dir="rtl">
                <button
                  onClick={handleShare}
                  className="flex flex-col items-center gap-2 cursor-pointer"
                  title="اشتراک‌گذاری"
                >
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Share />
                  </div>
                </button>

                <button
                  onClick={() =>
                    openSocialShare(
                      "whatsapp",
                      `https://wa.me/?text=${encodeURIComponent(inviteShareText)}`,
                    )
                  }
                  className="flex flex-col items-center gap-2 cursor-pointer"
                  title="اشتراک در واتساپ"
                >
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Whatsapp />
                  </div>
                </button>

                <button
                  onClick={() =>
                    openSocialShare(
                      "telegram",
                      `https://t.me/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent(inviteShareText)}`,
                    )
                  }
                  className="flex flex-col items-center gap-2 cursor-pointer"
                  title="اشتراک در تلگرام"
                >
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Telegram />
                  </div>
                </button>

                <button
                  onClick={() =>
                    openSocialShare(
                      "eitaa",
                      `https://www.eitaa.com/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent(inviteShareText)}`,
                    )
                  }
                  className="flex flex-col items-center gap-2 cursor-pointer"
                  title="اشتراک در ایتا"
                >
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Ita />
                  </div>
                </button>

                <button
                  onClick={() =>
                    openSocialShare(
                      "bale",
                      `https://web.bale.ai/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent(inviteShareText)}`,
                    )
                  }
                  className="flex flex-col items-center gap-2 cursor-pointer"
                  title="اشتراک در بله"
                >
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Bale />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IdentificationPage;
