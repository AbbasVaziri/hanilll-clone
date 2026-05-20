"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { getCookie } from "cookies-next";
import MessagesIcon from "@/components/icons/MessagesIcon";
import NotificationBring from "@/components/icons/NotificationBring";

interface InstructorMessageListProps {
  user: any;
}

const InstructorMessageList: React.FC<InstructorMessageListProps> = ({
  user,
}) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [messagesCount, setMessagesCount] = useState(0);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = getCookie("auth_token");

        if (!token) return;
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        let filtered: any[] = [];

        const res = await axios.get(
          `${apiUrl}messages?sort=-createdAt&roles=instructor`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const allMessages = res.data?.data?.messages || [];
        filtered = allMessages.filter(
          (msg: any) =>
            !msg.targetUsers ||
            (Array.isArray(msg.targetUsers) && msg.targetUsers.length === 0) ||
            (Array.isArray(msg.targetUsers) &&
              msg.targetUsers.includes(user._id)),
        );

        setMessages(filtered);
        setMessagesCount(filtered.length);
      } catch (err) {
        setMessages([]);
        setMessagesCount(0);
      }
    };
    if (user?._id) fetchMessages();
  }, [user?._id, user?.role]);

  if (!user) return null;

  return (
    <>
      {messages.length > 0 ? (
        <div className="mt-8">
          <div className="flex items-center flex-row-reverse border-b border-Neutral-6 py-4  bg-white rounded-t-2xl px-4 justify-between">
            <div className="flex items-center">
              <p className="text-[16px] font-medium px-2">اطلاعیه‌ها</p>
              <MessagesIcon />
            </div>
            {/* {messages.length > 0 && (
              <a
                href="/dashboard/messages"
                className="text-Primary-6 text-xs font-medium hover:underline"
              >
                مشاهده همه
              </a>
            )} */}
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
                    ? new Date(msg.createdAt).toLocaleDateString("fa-IR")
                    : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <div className="flex items-center flex-row-reverse border-b border-Neutral-6 py-4  bg-white rounded-t-xl px-4 justify-between">
            <div className="flex items-center flex-row-reverse">
              <MessagesIcon />
              <p className="text-[16px] font-medium px-2">اطلاعیه‌ها</p>
            </div>
            {messages.length > 0 && (
              <a
                href="/dashboard/messages"
                className="text-Primary-6 text-xs font-medium hover:underline"
              >
                مشاهده همه
              </a>
            )}
          </div>
          <div className="flex flex-col ">
            <div className="mt-8 text-center text-gray-400 text-sm">
              اطلاعیه‌ای وجود ندارد۔
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InstructorMessageList;
