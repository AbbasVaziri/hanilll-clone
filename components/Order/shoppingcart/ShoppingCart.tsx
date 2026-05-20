"use client";
import InfoIcon from "@/components/icons/InfoIcon";
import ZarinPalIcon from "@/components/icons/zarinpalIcon";
import ButtonForm from "@/components/reusableComponents/Button";
import { Switch } from "@/components/ui/switch";
import ApiClient from "@/service/ApiService";
import {
  Cart,
  CheckoutOrdersT,
  ShoppingData,
  ShoppingValidate,
} from "@/types/Shopping";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { setCartCount } from "@/store/cartCount";
import { NextPage } from "next";
import React, { useEffect, useState } from "react";
import Checkedicon from "@/components/icons/Checkedicon";
import Modal from "@/components/reusableComponents/Modal";
import TrashIconLg from "@/components/icons/TrashIconLg";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/hooks/useToast";
import TrashIcon4 from "@/components/icons/TrashIcon4";
import Stepper from "./Stepper";
import PaymentMethod from "./PaymentMethod";
import OrderCart from "./OrderCart";
import DiscountCode from "./DiscountCode";
import PaymentDetails from "./PaymentDetails";

const apiClient = new ApiClient();

const ShoppingCartPage: NextPage = () => {
  const [discountInput, setDiscountInput] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<string | null>(null);
  const [orders, setOrders] = useState<Cart>();
  const [discountError, setDiscountError] = useState<string | null>(null);
  const [isModalRemoveOrder, setIsModalRemoveOrder] = useState(false);
  const [productID, setProductID] = useState<string>("");
  const [PurchasedProducts, setPurchasedProducts] = useState<CheckoutOrdersT>();
  const [productTitle, setProductTitle] = useState<string>("");
  // const [initialOrders, setInitialOrders] = useState<Cart>();
  const { error: errorToast } = useToast();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await apiClient.get<ShoppingData>(
          `shopping/cart`,
          {},
          {},
          false,
        );
        dispatch(setCartCount(result?.data?.data?.cart?.items?.length));
        setOrders(result?.data?.data?.cart);
        // setInitialOrders(result?.data?.data?.cart);
        if (result?.data?.data?.cart?.appliedDiscount) {
          setAppliedDiscount(result?.data?.data?.cart?.appliedDiscount?.code);
        }
      } catch (error) {
        errorToast(error instanceof Error ? error.message : String(error));
      }
    };

    if (!orders) {
      fetchData();
    }
  }, []);

  const handelModalRemoveOrder = () => {
    setIsModalRemoveOrder(!isModalRemoveOrder);
  };

  const handleRemove = async () => {
    if (isModalRemoveOrder && !!productID) {
      try {
        await apiClient.delete(`shopping/cart/course/${productID}`);
        const result = await apiClient.get<ShoppingData>(`shopping/cart`);
        setOrders(result?.data?.data?.cart);
        dispatch(setCartCount(result?.data?.data?.cart?.items?.length));
        setIsModalRemoveOrder(false);
        setProductID("");
      } catch (error) {
        console.error("Error removing item from cart:", error);
      }
    }
  };

  const handelRemoveDiscount = async () => {
    if (!!appliedDiscount) {
      try {
        await apiClient.delete(`shopping/cart/discount`);
        const result = await apiClient.get<ShoppingData>(`shopping/cart`);
        setOrders(result?.data?.data?.cart);
        setAppliedDiscount(null);
        setDiscountInput("");
      } catch (error) {
        console.error("Error removing item from cart:", error);
      }
    }
  };

  const handelCheckout = async () => {
    try {
      const data: { code?: string; callbackUrl: string } = {
        callbackUrl: `${window.location.origin}/order/payment`,
      };
      if (appliedDiscount) {
        data.code = appliedDiscount;
      }

      const result = await apiClient.post<
        CheckoutOrdersT,
        { code?: string; callbackUrl: string }
      >(`shopping/checkout`, data);
      setPurchasedProducts(result?.data);
      if (result?.data?.data?.paymentUrl) {
        router.push(result?.data?.data?.paymentUrl);
      }
      const total = Number(orders?.totalAmount ?? 0);

      if (total === 0) {
        dispatch(setCartCount(0));
      }
    } catch (error) {
      errorToast(error instanceof Error ? error.message : String(error));
      console.error("Error fetching course:", error);
    }
  };

  const validateDiscount = async (code: string) => {
    try {
      const response = await apiClient.post<ShoppingValidate, { code: string }>(
        "discounts/validate",
        { code },
      );
      setAppliedDiscount(code);
      setDiscountError(null);
      setOrders(response?.data?.data?.cart);
    } catch (error: any) {
      setDiscountError(error?.message || "کد تخفیف وارد شده معتبر نمی‌باشد.");
      setAppliedDiscount(null);
    }
  };

  const handleOpenModal = (product: {
    productID: string;
    productTitle: string;
  }) => {
    setProductID(product.productID);
    setProductTitle(product.productTitle);
    setIsModalRemoveOrder(true);
  };

  return (
    <>
      <div className="bg-background min-h-screen p-0 lg:p-6">
        {/* Stepper */}
        <Stepper orders={orders} />
        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 max-w-full lg:max-w-6xl mx-auto mb-34 lg:mb-0">
          {/* Left Column */}
          <div className="w-full lg:w-8/12 flex flex-col gap-4 lg:gap-6">
            {/* Payment Method */}
            <PaymentMethod />
            {/* Cart Items */}
            <div className="bg-white rounded-2xl p-4 lg:p-6">
              <div className="text-base lg:text-base font-medium lg:font-semibold mb-8 lg:mb-6">
                دوره‌ها ({orders?.items.length ?? 0})
              </div>
              {orders?.items && orders.items.length > 0 ? (
                <div className="flex flex-col gap-4 lg:gap-6">
                  {orders?.items?.map((item, idx) => (
                    <OrderCart
                      key={item.productID}
                      item={item}
                      idx={idx}
                      orders={orders}
                      handleOpenModal={handleOpenModal}
                    />
                  ))}
                </div>
              ) : (
                <div>سبد خرید شما خالی است.</div>
              )}
            </div>
            {/* Discount Code - show below courses on mobile only */}
            <div className="lg:hidden black">
              <DiscountCode
                appliedDiscount={appliedDiscount}
                discountInput={discountInput}
                setDiscountInput={setDiscountInput}
                discountError={discountError}
                setDiscountError={setDiscountError}
                validateDiscount={validateDiscount}
                handelRemoveDiscount={handelRemoveDiscount}
              />
            </div>
          </div>
          {/* Right Column */}
          <div className="w-full lg:w-4/12 flex flex-col gap-4 lg:gap-6">
            {/* Purchase Summary */}
            <PaymentDetails orders={orders} handelCheckout={handelCheckout} />
            {/* Discount Code - only show on desktop */}
            <DiscountCode
              appliedDiscount={appliedDiscount}
              discountInput={discountInput}
              setDiscountInput={setDiscountInput}
              discountError={discountError}
              setDiscountError={setDiscountError}
              validateDiscount={validateDiscount}
              handelRemoveDiscount={handelRemoveDiscount}
            />
          </div>
        </div>
      </div>
      <div className="fixed flex gap-4 bottom-[60px] left-0 right-0 bg-white px-4 py-2 lg:hidden z-50 border-t border-border-grayTransparent">
        <div className="w-9/12">
          <ButtonForm
            onClick={handelCheckout}
            disabled={orders?.items?.length === 0 ? true : false}
            type="primary"
            text="پرداخت آنلاین"
            className="w-full text-[15px] lg:text-base py-2 lg:py-3 !h-12"
          />
        </div>
        <div className="flex justify-between items-center w-3/12">
          <div className="flex flex-col gap-2">
            <span className="text-sm">پرداخت نهایی:</span>
            <span className="text-sm text-Primary-6 ">
              {orders?.totalAmount?.toLocaleString()}{" "}
              <span className="text-xs">تومان</span>
            </span>
          </div>
        </div>
      </div>
      <Modal
        open={isModalRemoveOrder}
        onOpenChange={handelModalRemoveOrder}
        title="حذف از سبد خرید"
        width="xs"
        dialogHeaderClass="justify-center"
        dialogTitleClass="font-normal leading-relaxed"
        className="rounded-2xl"
      >
        <div className="flex flex-col gap-4">
          <div className="text-sm text-Neutral-11 text-center leading-relaxed">
            مطمئنی میخوای دوره &nbsp;
            <span className="underline underline-offset-4">{productTitle}</span>
            &nbsp; را از سبد خریدت حذف کنی؟
          </div>
          <div className="flex gap-4">
            <ButtonForm
              type="primary"
              text="حذف"
              className="w-1/2 flex justify-center items-center gap-2"
              onClick={handleRemove}
              icon={<TrashIcon4 />}
            />
            <ButtonForm
              type="border"
              text="انصراف"
              className="w-1/2 flex justify-center items-center"
              onClick={() => setIsModalRemoveOrder(false)}
            />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ShoppingCartPage;
