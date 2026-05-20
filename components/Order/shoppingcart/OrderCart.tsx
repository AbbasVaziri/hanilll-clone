import TrashIcon4 from "@/components/icons/TrashIcon4";
import TrashIconLg from "@/components/icons/TrashIconLg";
import ButtonForm from "@/components/reusableComponents/Button";
import Modal from "@/components/reusableComponents/Modal";
import { Cart, Item } from "@/types/Shopping";
import React from "react";

const OrderCart = ({
  item,
  idx,
  orders,
  handleOpenModal,
}: {
  item: Item;
  idx: number;
  orders: Cart | undefined;
  handleOpenModal: (product: {
    productID: string;
    productTitle: string;
  }) => void;
}) => {
  if (!orders?.items) return null;
  return (
    <>
      <div
        key={item.productID}
        className={
          idx !== orders?.items?.length - 1
            ? "border-b border-dashed pb-3 lg:pb-4"
            : ""
        }
      >
        <div className="flex justify-between border-b items-center pb-3 lg:pb-4">
          <div className="flex items-start gap-2">
            <p className="text-[15px]">{idx + 1}.</p>
            <div className="flex flex-col items-start gap-1 lg:gap-2">
              <span className="text-sm">{item?.title}</span>
              <span className="text-xs">{item?.instructor ?? ""}</span>
            </div>
          </div>
          <button
            className="text-red-500 w-6 h-6 cursor-pointer"
            onClick={() => {
              //   setProductID(item.productID);
              //   setIsModalRemoveOrder(true);
              //   setProductTitle(item.title);
              handleOpenModal({
                productID: item.productID,
                productTitle: item.title,
              });
            }}
          >
            <TrashIconLg />
          </button>
        </div>
        <div className="flex flex-col gap-[18px] text-sm pt-3 lg:pt-4">
          <div className="flex items-center justify-between">
            <span className="text-base">قیمت دوره:</span>{" "}
            <span className="text-sm">
              {item?.original?.toLocaleString()} تومان
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-base">تخفیف:</span>{" "}
            <span className="text-sm">
              {(item?.original - (item?.final ?? 0))?.toLocaleString()} تومان
            </span>
          </div>
          <div className=" text-primary flex items-center justify-between mb-8">
            <span className="text-base">قابل پرداخت:</span>{" "}
            <span>
              <span className="text-Primary-6 text=sm">
                {item?.final?.toLocaleString()} تومان
              </span>
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderCart;
