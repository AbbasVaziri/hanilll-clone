import React from "react";
import Checkedicon from "@/components/icons/Checkedicon";
import { Cart } from "@/types/Shopping";

const Stepper = ({ orders }: { orders: Cart | undefined }) => {
  return (
    <div className="w-full mb-4 lg:mb-6 max-w-[311px] lg:max-w-[884px] mx-auto">
      <div className="flex items-center justify-between py-4 lg:py-6 px-2 lg:px-4">
        {/* Inactive Step: ثبت اطلاعات فردی */}
        {/* Step 1: ثبت اطلاعات فردی */}
        <div className="flex flex-col items-center pt-2 lg:pt-7">
          <div className="w-7 h-7 lg:w-8 lg:h-8 bg-Primary-6 rounded-full flex items-center justify-center">
            <Checkedicon />
          </div>
          <span className="mt-1 lg:mt-2 text-xs lg:text-base flex items-center gap-1">
            ثبت اطلاعات فردی
          </span>
        </div>

        {/* Blue Line */}
        <div className="flex-1 h-0.25 bg-Primary-6 bottom-2 lg:bottom-0 -mx-8 lg:-mx-[37px] relative -right-3 lg:-right-2"></div>

        {/* Step 2: سبد خرید */}
        <div className="flex flex-col items-center pt-2 lg:pt-7">
          <div className="w-7 h-7 lg:w-8 lg:h-8 border-2 border-Primary-6 rounded-full bg-white flex items-center justify-center">
            <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-Primary-6 rounded-full" />
          </div>
          <span className="text-xs lg:text-base mt-1 lg:mt-2 flex flex-row items-center gap-1 lg:text-Primary-6">
            سبد خرید
            <span className="text-xs lg:text-base font-normal lg:hidden">
              ({orders?.items.length ?? 0})
            </span>
            <span className="text-xs lg:text-base font-normal hidden lg:inline">
              ({orders?.items.length ?? 0})
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Stepper;
