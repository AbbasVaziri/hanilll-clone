import React from "react";

interface ButtonCenterProps {
  className?: string;
  style?: React.CSSProperties;
}

const ButtonCenter: React.FC<ButtonCenterProps> = ({ className, style }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="12"
      viewBox="0 0 18 12"
      fill="none"
      className={className}
      style={style}
    >
      <path
        d="M2.33947 11.4671C0.557662 11.4671 -0.334675 9.31281 0.925252 8.05288L7.58577 1.39234C8.36681 0.611291 9.63314 0.61129 10.4142 1.39234L17.0747 8.05287C18.3346 9.31279 17.4423 11.4671 15.6605 11.4671L2.33947 11.4671Z"
        fill="white"
      />
    </svg>
  );
};

export default ButtonCenter;
