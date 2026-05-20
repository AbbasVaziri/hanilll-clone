import { ApiMessage } from "@/types/Message";
import { convertToShamsi } from "@/utils/date";
import MessagesIcon from "@/components/icons/MessagesIcon";
import NoticeIcon from "@/components/icons/NoticeIcon";

interface Props {
  message: ApiMessage;
}

const Announcement: React.FC<Props> = ({ message }) => {
  return (
    <div className="flex flex-col gap-y-2">
      <div className="flex items-center justify-between flex-row-reverse">
        <div className="flex items-center gap-2">
          <h4 className="font-medium text-gray-800 text-sm line-clamp-2">
            {message.title}
          </h4>
          <NoticeIcon />
        </div>
        {/* {message.messageType === "discount" && (
          <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">
            تخفیف
          </span>
        )} */}
      </div>
      <p className="text-gray-600 text-[13px] line-clamp-3 leading-relaxed text-right">
        {message.description}
      </p>
      <div className="flex items-center justify-between mt-2 flex-row-reverse">
        <span className="text-gray-500 text-xs">
          {convertToShamsi(message.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default Announcement;
