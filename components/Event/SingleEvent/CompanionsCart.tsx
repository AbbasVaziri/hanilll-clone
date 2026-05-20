import { useToast } from "@/components/hooks/useToast";
import ApiClient from "@/service/ApiService";
import { AxiosResponse } from "axios";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import LayoutSidBarCart from "../LayoutSidBarCart";
import Link from "next/link";

interface Props {
  eventID: string;
  onVisibilityChange?: (isVisible: boolean) => void;
}

const apiClient = new ApiClient();

const CompanionsCart = ({ eventID, onVisibilityChange }: Props) => {
  const [companions, setCompanions] = useState<any[]>([]);
  const { error: errorToast } = useToast();
  const visibilityCallbackRef = useRef(onVisibilityChange);
  const errorToastRef = useRef(errorToast);

  useEffect(() => {
    visibilityCallbackRef.current = onVisibilityChange;
  }, [onVisibilityChange]);

  useEffect(() => {
    errorToastRef.current = errorToast;
  }, [errorToast]);

  useEffect(() => {
    visibilityCallbackRef.current?.(false);
  }, [eventID]);

  useEffect(() => {
    (async () => {
      try {
        const companionRes = await apiClient.get<AxiosResponse>(
          `companions?eventID=${eventID}`,
          {},
          {},
          false,
        );
        const fetchedCompanions = companionRes?.data?.data?.companions ?? [];
        setCompanions(fetchedCompanions);
        visibilityCallbackRef.current?.(fetchedCompanions.length > 0);
      } catch (error: any) {
        errorToastRef.current?.(error.message);
        visibilityCallbackRef.current?.(false);
      }
    })();
  }, [eventID]);

  return (
    <>
      <LayoutSidBarCart title="همراهان" isShow={companions.length > 0}>
        <div className="flex flex-col gap-3">
          {companions.map((item, index) => (
            <Link
              href={item?.link ?? "#"}
              className="flex items-center gap-2 border rounded-lg border-border-Primary p-2"
              key={index}
            >
              <div className="rounded-2xl w-[56px] h-[56px]">
                <Image
                  src={item?.image ?? item?.logo ?? ""}
                  alt={item?.name ?? "companion"}
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="font-normal text-[16px]">{item?.name}</div>
            </Link>
          ))}
        </div>
      </LayoutSidBarCart>
    </>
  );
};

export default CompanionsCart;
