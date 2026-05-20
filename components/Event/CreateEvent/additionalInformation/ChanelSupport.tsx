import React, { InputHTMLAttributes, forwardRef } from "react";
import Image from "next/image";
import BaleD from "@/components/icons/bale-d.svg";
import EitaIcon from "@/components/icons/EitaIcon";
import TelegramIcon from "@/components/icons/TelegramIcon";
import WhatsappIcon from "@/components/icons/WhatsappIcon";
import { Phone } from "lucide-react";

interface ChannelInfo {
  icon: React.ReactNode;
  label: string;
  title: string;
  placeholder: string;
}

export type Channel = "phoneNumber" | "bale" | "eita" | "telegram" | "whatsapp";

export const channelMap: Record<Channel, ChannelInfo> = {
  phoneNumber: {
    icon: <Phone size={16} />,
    label: "شماره تماس",
    title: "شماره تماس",
    placeholder: "شماره تماس خود را وارد کنید",
  },
  bale: {
    icon: <Image src={BaleD} alt="Bale" width={16} height={16} />,
    label: "بله",
    title: " آی‌دی بله",
    placeholder: "آی‌دی بله",
  },
  eita: {
    icon: <EitaIcon fillColor="#EE7F22" size={16} />,
    label: "ایتا",
    title: "آی‌دی ایتا",
    placeholder: "آی‌دی ایتا",
  },
  telegram: {
    icon: <TelegramIcon />,
    label: "تلگرام",
    title: "شماره یا آی‌دی تلگرام",
    placeholder: "شماره یا آی‌دی تلگرام",
  },
  whatsapp: {
    icon: <WhatsappIcon />,
    label: "واتس‌اپ",
    title: "شماره یا آی‌دی واتس‌اپ",
    placeholder: "شماره یا آی‌دی واتس‌اپ",
  },
};

interface ChannelSupportProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "placeholder"> {
  channel: Channel;
  wrapperClassName?: string;
  labelClassName?: string;
}

const ChannelSupport = forwardRef<HTMLInputElement, ChannelSupportProps>(
  (
    {
      channel,
      className = "",
      wrapperClassName = "",
      labelClassName = "",
      ...props
    },
    ref,
  ) => {
    const config = channelMap[channel];

    if (!config) {
      return null;
    }

    return (
      <div className={`space-y-2 ${wrapperClassName}`}>
        <label
          className={`flex items-center gap-2 text-sm font-medium text-gray-700 ${labelClassName}`}
        >
          {config.icon}
          <span>{config.title}</span>
        </label>
        <input
          ref={ref}
          type="text"
          placeholder={config.placeholder}
          className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`}
          dir="rtl"
          {...props}
        />
      </div>
    );
  },
);

ChannelSupport.displayName = "ChannelSupport";

export default ChannelSupport;
