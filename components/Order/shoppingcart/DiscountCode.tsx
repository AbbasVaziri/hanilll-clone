import React from "react";

const DiscountCode = ({
  appliedDiscount,
  discountInput,
  setDiscountInput,
  discountError,
  setDiscountError,
  validateDiscount,
  handelRemoveDiscount,
}: {
  appliedDiscount: string | null;
  discountInput: string;
  setDiscountInput: (value: string) => void;
  discountError: string | null;
  setDiscountError: (value: string | null) => void;
  validateDiscount: (value: string) => void;
  handelRemoveDiscount: () => void;
}) => {
  return (
    <div className="bg-white p-4 lg:p-6 flex flex-col mt-2 lg:mt-0 gap-8 lg:gap-3 rounded-none lg:rounded-2xl">
      <label className="font-medium lg:font-bold mb-1 lg:mb-2 text-base lg:text-lg">
        کد تخفیف
      </label>

      {!appliedDiscount ? (
        <div className="flex gap-2 relative">
          <input
            className="flex-1 border rounded-lg px-2 lg:px-3 py-2 text-[13px] lg:text-xs"
            placeholder="کد تخفیف خود را وارد کنید"
            value={discountInput ? discountInput : ""}
            onChange={(e) => {
              setDiscountInput(e.target.value);
              setDiscountError(null);
            }}
          />
          <button
            onClick={() => {
              if (!discountInput.trim()) return;
              validateDiscount(discountInput.trim());
            }}
            className="absolute left-2 text-Primary-6 top-0 bottom-0 text-xs lg:text-sm cursor-pointer"
          >
            اعمال
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <input
            className="flex-1 border rounded-lg px-2 lg:px-3 py-2 bg-neutral-200 border-Neutral-6 text-[13px] lg:text-xs"
            placeholder="کد تخفیف خود را وارد کنید"
            value={""}
            disabled
          />
          <div className="flex justify-between items-center bg-background rounded-lg px-2 lg:px-3 py-2 text-[13px] lg:text-xs">
            <span className="text-black">{appliedDiscount}</span>
            <button className="text-Primary-6" onClick={handelRemoveDiscount}>
              حذف
            </button>
          </div>
        </div>
      )}

      {discountError && (
        <div className="bg-surface-NegativeLight text-Dust-Red-5 rounded-lg px-2 lg:px-3 py-2 lg:py-[10px] text-[13px] lg:text-xs">
          {discountError}
        </div>
      )}
    </div>
  );
};

export default DiscountCode;
