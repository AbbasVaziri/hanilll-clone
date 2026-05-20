"use client";

import NotFoundIcon from "@/components/icons/NotFoundIcon";
import ButtonForm from "@/components/reusableComponents/Button";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="flex flex-col justify-center items-center pt-[141px] pb-[127px]">
      <NotFoundIcon />
      <p className="w-[300px] text-center font-medium text-[22px] mt-6">
        اینجا خبری نیست، دوست عزیز! بیا با هم برگردیم و چیزی که دنبالش هستی رو
        پیدا کنیم 💚
      </p>
      <ButtonForm
        text="صفحه اصلی"
        className="h-12 w-[164px] font-medium text-lg mt-8"
        onClick={() => router.push("/")}
      />
    </div>
  );
}
