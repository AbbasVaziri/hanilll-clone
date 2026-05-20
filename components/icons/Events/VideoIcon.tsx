import React from "react";

interface VideoIconProps {
  size?: number;
  className?: string;
}

function VideoIcon({ size = 20, className }: VideoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M9.97493 18.3334C14.5773 18.3334 18.3083 14.6024 18.3083 10C18.3083 5.39765 14.5773 1.66669 9.97493 1.66669C5.37256 1.66669 1.6416 5.39765 1.6416 10C1.6416 14.6024 5.37256 18.3334 9.97493 18.3334Z"
        stroke="#0FA3B3"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M7.2832 10.1917V8.80002C7.2832 7.06669 8.5082 6.35836 10.0082 7.22502L11.2165 7.92502L12.4249 8.62502C13.9249 9.49169 13.9249 10.9084 12.4249 11.775L11.2165 12.475L10.0082 13.175C8.5082 14.0417 7.2832 13.3334 7.2832 11.6L7.2832 10.1917Z"
        stroke="#0FA3B3"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default VideoIcon;
