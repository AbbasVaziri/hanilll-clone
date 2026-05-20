import React from "react";

function ChevronRight() {
  return (
    <div>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="white" />
        <rect
          x="0.5"
          y="0.5"
          width="31"
          height="31"
          rx="7.5"
          stroke="#BFBFBF"
        />
        <path
          d="M18.0002 21.2797L13.6536 16.9331C13.1402 16.4197 13.1402 15.5797 13.6536 15.0664L18.0002 10.7197"
          stroke="#121212"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default ChevronRight;
