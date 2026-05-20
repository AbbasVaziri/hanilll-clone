"use client";
import { NextPage } from "next";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ChevronLeft } from "lucide-react";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Props {
  routes: {
    title: string;
    link: string;
  }[];
  className?: string;
}

const BreadcrumbCustom: NextPage<Props> = ({ routes, className }) => {
  const router = useRouter();
  return (
    <Breadcrumb>
      <BreadcrumbList className={className}>
        {routes?.map((route, index) => (
          <React.Fragment key={index}>
            <BreadcrumbItem
              key={index}
              className={`${routes?.length > index + 1 && "text-Generic-Black"} text-xs`}
            >
              {/* <BreadcrumbLink
                onClick={() => router.push(route.link)}
                className="cursor-pointer"
              ></BreadcrumbLink> */}
              <Link href={route.link}>{route?.title}</Link>
            </BreadcrumbItem>
            {routes?.length > index + 1 && (
              <BreadcrumbSeparator key={index + 1}>
                <ChevronLeft className="h-4 w-4" color="#141414" />
              </BreadcrumbSeparator>
            )}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default BreadcrumbCustom;
