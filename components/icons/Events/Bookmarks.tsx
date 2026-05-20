import React from "react";

interface BookmarksProps {
  color?: string;
}

function Bookmarks({ color = "white" }: BookmarksProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.7085 7.54169C9.19183 8.08335 10.8085 8.08335 12.2918 7.54169"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14.0166 1.66669L5.98327 1.66669C4.20827 1.66669 2.7666 3.11669 2.7666 4.88335L2.7666 16.625C2.7666 18.125 3.8416 18.7584 5.15827 18.0334L9.22493 15.775C9.65827 15.5334 10.3583 15.5334 10.7833 15.775L14.8499 18.0334C16.1666 18.7667 17.2416 18.1334 17.2416 16.625V4.88335C17.2333 3.11669 15.7916 1.66669 14.0166 1.66669Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14.0166 1.66669L5.98327 1.66669C4.20827 1.66669 2.7666 3.11669 2.7666 4.88335L2.7666 16.625C2.7666 18.125 3.8416 18.7584 5.15827 18.0334L9.22493 15.775C9.65827 15.5334 10.3583 15.5334 10.7833 15.775L14.8499 18.0334C16.1666 18.7667 17.2416 18.1334 17.2416 16.625V4.88335C17.2333 3.11669 15.7916 1.66669 14.0166 1.66669Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default Bookmarks;
