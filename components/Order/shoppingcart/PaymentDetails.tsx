import ButtonForm from "@/components/reusableComponents/Button";
import { Cart } from "@/types/Shopping";

const PaymentDetails = ({
  orders,
  handelCheckout,
}: {
  orders: Cart | undefined;
  handelCheckout: () => void;
}) => {
  return (
    <div className="bg-white rounded-2xl py-6 px-4 lg:p-8">
      <div className="flex flex-col gap-4 lg:gap-6 lg:mb-8 text-sm">
        <div className="text-base font-medium mb-[6px] lg:hidden">
          جزئیات پرداخت
        </div>
        <div className="flex justify-between">
          <span className="text-base lg:text-base">مجموع خرید:</span>
          <span className="text-xs ">
            <span className="text-sm">
              {orders?.originalTotal?.toLocaleString()}
            </span>{" "}
            تومان
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-base lg:text-base">مجموع تخفیف:</span>
          <span className="text-xs  flex items-center gap-1">
            <span className="text-sm">
              {orders?.totalDiscount?.toLocaleString()}
            </span>{" "}
            تومان
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm lg:text-base">پرداخت نهایی:</span>
          <span className="text-Primary-6 text-xs ">
            <span className="text-xs">
              {orders?.totalAmount?.toLocaleString()}
            </span>{" "}
            تومان
          </span>
        </div>
      </div>
      <ButtonForm
        onClick={handelCheckout}
        disabled={orders?.items?.length === 0 ? true : false}
        type="primary"
        text="پرداخت آنلاین"
        className="w-full text-[15px] lg:text-base py-2 lg:py-3 hidden lg:block !h-12"
      />
    </div>
  );
};

export default PaymentDetails;
