"use client";
import OrderResult from "@/components/Order/shoppingcart/OrderResult";
import LoadingComponents from "@/components/Utils/Loading";
import ApiClient from "@/service/ApiService";
import { AppDispatch } from "@/store/store";
import { OrderUser, UserOrders } from "@/types/Shopping";
import { NextPage } from "next";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setCartCount } from "@/store/cartCount";

const apiClient = new ApiClient();
const Payments: NextPage = () => {
  const [orders, setOrders] = useState<OrderUser>();
  const params = useSearchParams();
  const authority = params.get("Authority");
  const status = params.get("Status");
  const [isPayment, setIsPayment] = useState<boolean | null>(null);
  const dispatch = useDispatch<AppDispatch>();

  const fetchOrder = async () => {
    try {
      const result = await apiClient.get<UserOrders>(`orders/user`);
      setOrders(result?.data?.data?.order);
      if (status !== "NOK") {
        setIsPayment(true);
      }
    } catch (error) {
      setIsPayment(false);
      return error;
    }
  };
  useEffect(() => {
    const fetchVerifyOrder = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}payments/verify?status=${status}&authority=${authority}`,
        { method: "GET" },
      );
      if (!response.ok) {
        setIsPayment(false);
      } else {
        setIsPayment(true);
        dispatch(setCartCount(0));
      }
      fetchOrder();
    };
    if (!!status && !!authority) {
      fetchVerifyOrder();
    } else {
      fetchOrder();
    }
  }, [status, authority]);
  return (
    <Suspense fallback={<LoadingComponents />}>
      <div className="bg-background lg:py-8 min-h-[90vh]">
        {isPayment !== null && (
          <OrderResult
            isSuccess={!!isPayment}
            items={orders ? orders.items : []}
          />
        )}
      </div>
    </Suspense>
  );
};

export default Payments;
