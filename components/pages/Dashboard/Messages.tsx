import React, { useEffect, useState } from "react";
import ApiClient from "@/service/ApiService";
import Notification from "@/components/icons/Notification";
import Successful from "@/components/icons/Successful";
import Discount from "@/components/icons/Discount";
import ArrowRight from "@/components/icons/ArrowRight";
import { useRouter } from "next/navigation";

import { Metadata } from "next";
import Button from "@/components/reusableComponents/Button";
import { useDispatch } from "react-redux";
import { setInfoCount } from "@/store/notifCount";

export const metadata: Metadata = {
  title: "ویرایش پروفایل یادگیری | هانیل",
  description: "ثبت‌‌نام به عنوان مربی در پلتفرم هانیل",
};

function Messages() {
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<string>("all");
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const apiClient = new ApiClient();
        const res = await apiClient.get<any>("auth/me");
        setUser(res?.data?.data?.user || null);
        if (!!res?.data?.data?.user) {
          try {
            await apiClient.post("/messages/read-all");
            dispatch(setInfoCount(0));
          } catch (error) {
            console.error("notif read all didnt happend !");
          }
        }
      } catch (err) {
        // setUser(null);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        if (!user?._id) return;
        const apiClient = new ApiClient();

        const url = `messages?sort=-createdAt`;
        const res = await apiClient.get<any>(url);
        const allMessages = res?.data?.data?.messages || [];

        let filtered = [];
        if (user?.role === "user") {
          filtered = allMessages;
        } else {
          filtered = allMessages.filter((msg: any) => {
            if (Array.isArray(msg.targetUsers) && msg.targetUsers.length > 0) {
              return msg.targetUsers.includes(user._id);
            }
            if (Array.isArray(msg.roles) && msg.roles.includes("instructor")) {
              return true;
            }
            if (Array.isArray(msg.roles) && msg.roles.includes("user")) {
              return true;
            }
            if (msg.targetingType && msg.targetingType === user._id) {
              return true;
            }
            return false;
          });
        }

        setMessages(filtered);
      } catch (err) {
        // setMessages([]);
      }
    };
    if (user?._id) fetchMessages();
  }, [user?._id, user?.role]);

  const displayedMessages = messages.filter((msg: any) => {
    if (activeTab === "all") return true;
    if (activeTab === "purchase" && msg.messageType === "enrollment")
      return true;
    if (activeTab === "discount" && msg.messageType === "discount") return true;
    if (activeTab === "notification" && msg.messageType === "notification")
      return true;
    return false;
  });

  if (!user) return null;

  return (
    <>
      <div>
        <div className="flex justify-start items-center gap-2 p-4 lg:hidden">
          <button onClick={() => router.push("/dashboard/student")}>
            <ArrowRight />
          </button>
          <p className="text-sm font-medium">اعلان‌ها</p>
        </div>

        <div className="flex flex-row border-Neutral-6 py-9 bg-white rounded-t-2xl px-4">
          <div className="bg-[#F5F5F5] rounded-[8px] overflow-hidden p-1 flex flex-row items-center justify-start h-12">
            {[
              { label: "همه", value: "all" },
              { label: "خریدها", value: "purchase" },
              { label: "اطلاعیه ها", value: "notification" },
              { label: "تخفیف ها", value: "discount" },
            ].map((tab, idx, arr) => (
              <React.Fragment key={tab.value}>
                <button
                  className={`py-[10px] px-[8px] rounded-[6px] text-[14px] font-normal leading-[15.4px] border-none outline-none transition-[background,color] duration-200 cursor-pointer ${
                    activeTab === tab.value
                      ? "bg-white text-[#0FA3B3]"
                      : "bg-transparent text-[#141414]"
                  }`}
                  onClick={() => setActiveTab(tab.value)}
                >
                  {tab.label}
                </button>
                {idx < arr.length - 1 && (
                  <div className="w-[1px] h-[28px] bg-[#D9D9D9] mx-[10px] inline-block align-middle" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {displayedMessages.length > 0 ? (
          <div className="flex flex-col ">
            {displayedMessages.map((msg, idx, arr) => {
              let IconComponent = Notification;
              let rectColor = "var(--Color-Content-Warning, #FA8C16)";
              if (msg.messageType === "discount") {
                IconComponent = Discount;
                rectColor = "var(--Color-Content-Accent, #0FA3B3)";
              } else if (msg.messageType === "enrollment") {
                IconComponent = Successful;
                rectColor = "var(--Color-Content-Positive, #52C41A)";
              } else if (msg.messageType === "notification") {
                IconComponent = Notification;
                rectColor = "var(--Color-Content-Warning, #FA8C16)";
              }

              return (
                <div
                  key={msg._id || idx}
                  className={`py-4 flex flex-col relative ${idx % 2 === 1 ? "bg-white" : "bg-surface-Secondary"} ${idx === arr.length - 1 ? "rounded-b-2xl" : ""}`}
                >
                  <div className="flex items-center gap-2 flex-row px-3 justify-between relative">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-[4px] h-[24px] absolute right-0 top-[calc(50%+4px)] -translate-y-1/2 rounded-l-[16px]"
                        style={{ backgroundColor: rectColor }}
                      />
                      <div className="flex items-center mr-[8px] ml-[4px]">
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <span className="font-bold text-sm">{msg.title}</span>
                    </div>
                    {msg.link && (
                      <Button
                        className="text-Primary-6 border-Primary-6 ml-2"
                        onClick={() =>
                          window.open(msg.link, "_blank", "noopener,noreferrer")
                        }
                      >
                        لینک مربوطه
                      </Button>
                    )}
                  </div>
                  <div className="pr-13">
                    <div className="text-gray-700 text-sm text-right pl-10">
                      {msg.description}
                    </div>
                    <div className="text-xs text-gray-400 text-right  mt-2">
                      {msg.createdAt
                        ? new Date(msg.createdAt * 1000).toLocaleDateString(
                            "fa-IR",
                          )
                        : ""}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center text-gray-400 mt-8">
            اعلانی وجود ندارد.
          </div>
        )}
      </div>
    </>
  );
}

export default Messages;
