"use client";
import { useEffect, useState } from "react";
import { getCookie } from "cookies-next";
import MessagesIcon from "@/components/icons/MessagesIcon";
import NotificationBring from "../icons/NotificationBring";
import Link from "next/link";
import ApiClient from "@/service/ApiService";

interface MessagesListProps {
  user: any;
}

const MessagesList: React.FC<MessagesListProps> = ({ user }) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [messagesCount, setMessagesCount] = useState(0);

  const apiClient = new ApiClient();

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = getCookie("auth_token");
        if (!token) return;

        const response = await apiClient.get(
          "messages?sort=-createdAt&roles=user&type=notification",
        );

        if (!response) {
          setMessages([]);
          setMessagesCount(0);
          return;
        }

        const allMessages = (response as any).data?.data?.messages || [];
        const filtered = allMessages.filter((msg: any) => {
          if (user?.role === "administrator") {
            if (
              Array.isArray(msg.targetUsers) &&
              msg.targetUsers.includes(user?._id)
            ) {
              return true;
            }
            if (
              Array.isArray(msg.targetUsers) &&
              msg.targetUsers.length === 0 &&
              Array.isArray(msg.roles) &&
              msg.roles.includes("user")
            ) {
              return true;
            }
            return false;
          } else {
            if (Array.isArray(msg.targetUsers) && msg.targetUsers.length > 0) {
              return msg.targetUsers.includes(user?._id);
            }
            return true;
          }
        });
        setMessages(filtered);
        setMessagesCount(filtered.length);
      } catch (err) {
        // setMessages([]);
        // setMessagesCount(0);
      }
    };
    if (user?._id) fetchMessages();
  }, [user?._id, user?.role]);

  if (!user) return null;

  return (
    <>
      {messages.length > 0 ? (
        <div className="mt-8">
          <div className="flex items-center border-b border-Neutral-6 py-4  bg-white rounded-t-2xl px-4 justify-between">
            <Link
              href="/dashboard/student?tab=messages"
              className="text-Primary-6 text-xs font-medium hover:underline"
            >
              مشاهده همه
            </Link>
            <div className="flex items-center">
              <p className="text-base font-medium px-2">اطلاعیه‌ها</p>
              <MessagesIcon />
            </div>
          </div>
          <div className="flex flex-col ">
            {messages.slice(0, 2).map((msg, idx, arr) => (
              <div
                key={msg._id || idx}
                className={`p-4 flex flex-col border-t ${idx % 2 === 0 ? "bg-white" : "bg-Neutral-2"} ${idx === arr.length - 1 ? "rounded-b-2xl" : ""}`}
              >
                <div className="flex items-center gap-2 flex-row-reverse">
                  <div className="bg-gray-100 rounded-full p-1">
                    <NotificationBring className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-sm">{msg.title}</span>
                </div>
                <div className="text-gray-700 text-sm text-right pr-6">
                  {msg.description}
                </div>
                <div className="text-xs text-gray-400 mt-2 text-right pr-6">
                  {msg.createdAt
                    ? new Date(msg.createdAt * 1000).toLocaleDateString("fa-IR")
                    : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 text-center text-gray-400 text-sm">
          اطلاعیه‌ای وجود ندارد۔
        </div>
      )}
    </>
  );
};

export default MessagesList;
