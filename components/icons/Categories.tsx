import React from "react";

function Categories({
  color = "#121212",
  width = "16",
  height = "16",
  className,
}: {
  color?: string;
  width?: string;
  height?: string;
  className?: string;
}) {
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
        d="M14.6667 5.67998V2.65331C14.6667 1.71331 14.24 1.33331 13.18 1.33331H10.4867C9.42667 1.33331 9 1.71331 9 2.65331V5.67331C9 6.61998 9.42667 6.99331 10.4867 6.99331H13.18C14.24 6.99998 14.6667 6.61998 14.6667 5.67998Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.6667 13.18V10.4867C14.6667 9.42667 14.24 9 13.18 9H10.4867C9.42667 9 9 9.42667 9 10.4867V13.18C9 14.24 9.42667 14.6667 10.4867 14.6667H13.18C14.24 14.6667 14.6667 14.24 14.6667 13.18Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.99992 5.67998V2.65331C6.99992 1.71331 6.57325 1.33331 5.51325 1.33331H2.81992C1.75992 1.33331 1.33325 1.71331 1.33325 2.65331V5.67331C1.33325 6.61998 1.75992 6.99331 2.81992 6.99331H5.51325C6.57325 6.99998 6.99992 6.61998 6.99992 5.67998Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.99992 13.18V10.4867C6.99992 9.42667 6.57325 9 5.51325 9H2.81992C1.75992 9 1.33325 9.42667 1.33325 10.4867V13.18C1.33325 14.24 1.75992 14.6667 2.81992 14.6667H5.51325C6.57325 14.6667 6.99992 14.24 6.99992 13.18Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default Categories;
