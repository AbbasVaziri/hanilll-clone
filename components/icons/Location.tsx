import React from "react";

const Location = ({
  color = "#141414",
  width = "16",
  height = "16",
  className,
}: {
  color?: string;
  width?: string | number;
  height?: string | number;
  className?: string;
}) => {
  return (
    <svg
      width={width}
      height={height}
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.00053 8.95346C9.14928 8.95346 10.0805 8.02221 10.0805 6.87346C10.0805 5.7247 9.14928 4.79346 8.00053 4.79346C6.85178 4.79346 5.92053 5.7247 5.92053 6.87346C5.92053 8.02221 6.85178 8.95346 8.00053 8.95346Z"
        stroke={color}
      />
      <path
        d="M2.41318 5.66016C3.72651 -0.113169 12.2798 -0.106502 13.5865 5.66683C14.3532 9.0535 12.2465 11.9202 10.3998 13.6935C9.05985 14.9868 6.93985 14.9868 5.59318 13.6935C3.75318 11.9202 1.64651 9.04683 2.41318 5.66016Z"
        stroke={color}
      />
    </svg>
  );
};

export default Location;
