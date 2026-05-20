import React from "react";

type RateStarProps = {
  filled?: boolean;
  onClick?: () => void; // Add onClick prop for interactivity
};

function RateStar({ filled = false, onClick }: RateStarProps) {
  const fillColor = filled ? "#FADB14" : "none";
  const strokeColor = "#FADB14";

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onClick} // Attach the onClick handler
      style={{ cursor: onClick ? 'pointer' : 'default' }} // Add cursor style if clickable
    >
      <path
        d="M10.2691 3.50989L8.50911 7.02989C8.26911 7.51989 7.62911 7.98989 7.08911 8.07989L3.89911 8.60989C1.85911 8.94989 1.37912 10.4299 2.84912 11.8899L5.32911 14.3699C5.74911 14.7899 5.97911 15.5999 5.84912 16.1799L5.13911 19.2499C4.57911 21.6799 5.86911 22.6199 8.01911 21.3499L11.0091 19.5799C11.5491 19.2599 12.4391 19.2599 12.9891 19.5799L15.9791 21.3499C18.1191 22.6199 19.4191 21.6699 18.8591 19.2499L18.1491 16.1799C18.0191 15.5999 18.2491 14.7899 18.6691 14.3699L21.1491 11.8899C22.6091 10.4299 22.1391 8.94989 20.0991 8.60989L16.9091 8.07989C16.3791 7.98989 15.7391 7.51989 15.4991 7.02989L13.7391 3.50989C12.7791 1.59989 11.2191 1.59989 10.2691 3.50989Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth="1.5" // Added strokeWidth for consistency if needed
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default RateStar;