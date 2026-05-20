import React from "react";

export default function Business({
  color = "#F5F5F5",
  width = 24,
  height = 24,
}: {
  color?: string;
  width?: number;
  height?: number;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.61334 5.33325V16.6666C5.61334 17.7733 6.50668 18.6666 7.61334 18.6666H18.9467"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.61334 15.3334L10.6733 11.7601C11.18 11.1734 12.08 11.1334 12.6267 11.6867L13.26 12.3201C13.8067 12.8668 14.7067 12.8334 15.2133 12.2467L18.28 8.66675"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
