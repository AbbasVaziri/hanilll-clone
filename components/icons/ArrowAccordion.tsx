import React from "react";

interface props {
  color?: string;
  className?: string;
}

const ArrowAccordion = ({ color, className }: props) => {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.03996 4.47518L5.29996 7.73518C5.68496 8.12018 6.31496 8.12018 6.69996 7.73518L9.95996 4.47518"
        stroke={color ?? "#141414"}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ArrowAccordion;
