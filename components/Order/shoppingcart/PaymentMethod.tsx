import ZarinPalIcon from "@/components/icons/zarinpalIcon";
import React from "react";

const PaymentMethod = () => {
  return (
    <div className="bg-white rounded-2xl py-4 lg:py-6">
      <div className="font-medium mb-8 lg:mb-10 px-4 lg:px-6 text-base lg:text-lg">
        انتخاب روش پرداخت
      </div>
      <div className="flex flex-col gap-4 divide-y divide-Neutral-5">
        <div className="flex flex-col gap-6 px-4 lg:px-6 pb-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="payment"
              defaultChecked
              className="accent-Primary-6"
            />
            <div className="flex flex-col gap-1">
              <span className="text-[15px]">پرداخت آنلاین</span>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <ZarinPalIcon />
                درگاه پرداخت زرین پال
              </span>
            </div>
          </label>
          {/* <label className="flex items-center gap-2 text-gray-400">
                    <input type="radio" name="payment" disabled />
                    <div className="flex flex-col gap-1">
                      <span className="text-[15px]">پرداخت آنلاین</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <ZarinPalIcon />
                        درگاه پرداخت به‌پرداخت
                      </span>
                    </div>
                  </label> */}
        </div>
        {/* <div className="flex flex-col gap-4 px-4 lg:px-6">
                  <div className="flex items-center gap-2 mt-2">
                    <Switch className="data-[state=checked]:bg-Primary-6" />
                    <span className="text-[15px]">اعتبار کیف پول</span>
                  </div>
                  <div className="bg-orange-50 text-orange-600 rounded-lg p-2 text-xs flex items-center gap-2">
                    <InfoIcon color="#FF9800" />
                    <span>
                      فراگیر عزیز، در نظر داشته باشید ابتدا کیف پول شما شارژ
                      می‌شود و سپس پرداخت از اعتبار کیف پول انجام خواهد شد.
                    </span>
                  </div>
                  <div className="flex items-center py-2 px-4 text-sm text-white gap-2 mt-2 w-full justify-between bg-gradient-to-l from-tealPrimary to-deepTeal rounded-lg">
                    <span className="text-sm">موجودی کیف پول</span>
                    <span className="">۱,۰۰۰,۰۰۰ تومان</span>
                  </div>
                </div> */}
      </div>
    </div>
  );
};

export default PaymentMethod;
