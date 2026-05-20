import React from "react";
import LayoutSidBarCart from "../LayoutSidBarCart";
import { useToast } from "@/components/hooks/useToast";
import ButtonForm from "@/components/reusableComponents/Button";

interface Props {
  title: string;
  link?: string;
  isEnrolled?: boolean;
}

const LoginLinkCart = ({ title, link, isEnrolled = false }: Props) => {
  const { success: successToast } = useToast();

  // فقط نمایش بده اگر کاربر ثبت‌نام کرده و لینک جلسه بعدی وجود داشته باشه
  if (!isEnrolled || !link) return null;
  return (
    <LayoutSidBarCart
      title={`لینک ورود به جلسه "${title}" `}
      className="bg-surface-Primary m-4 lg:m-0 lg:!w-full rounded-4xl !w-auto"
    >
      <div className="flex flex-col gap-6">
        <div className="border rounded-lg flex justify-between">
          <input
            type="text"
            disabled
            value={link}
            className="w-8/12 text-[14px] p-3 text-surface-Disable"
          />
          <ButtonForm
            type="border"
            className="w-4/12 !rounded-lg"
            onClick={() => {
              navigator.clipboard.writeText(link);
              successToast("لینک کپی شد");
            }}
          >
            کپی لینک
          </ButtonForm>
        </div>
        <ButtonForm
          type="primary"
          className="w-full font-medium h-10"
          onClick={() => {
            window.open(link, "_blank");
          }}
        >
          ورود به اتاق جلسه
        </ButtonForm>
      </div>
    </LayoutSidBarCart>
  );
};

export default LoginLinkCart;
