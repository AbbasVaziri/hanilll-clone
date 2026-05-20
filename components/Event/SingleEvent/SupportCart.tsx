import React from "react";

interface Props {
  title: string;
  value: string;
  icon: React.ReactNode;
  isExist: boolean;
}
const SUPPORT_LINKS: Record<string, (value: string) => string> = {
  "شماره تماس": (value) => `tel:${value}`,
  "واتس اپ": (value) => `https://wa.me/${value}`,
  تلگرام: (value) => `https://t.me/${value}`,
  بله: (value) => `https://ble.ir/${value}`,
  ایتا: (value) => `https://eitaa.com/${value}`,
};

const SupportCart = ({ title, value, icon, isExist }: Props) => {
  if (!isExist) return null;

  const href = SUPPORT_LINKS[title] ? SUPPORT_LINKS[title](value) : undefined;

  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="p-2 border border-border-Primary rounded-lg flex justify-between items-center text-sm font-medium hover:bg-muted transition"
    >
      <div className="flex gap-2">
        {icon}
        <span>{title}</span>
      </div>
      <div className="text-left">{value}</div>
    </a>
  );
};

export default SupportCart;
