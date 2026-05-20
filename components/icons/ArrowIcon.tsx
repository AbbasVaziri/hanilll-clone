interface ArrowIconProps {
  direction?: "default" | "rotated";
  color?: "#434343" | "#0FA3B3" | "#BFBFBF";
}

const ArrowIcon = ({
  direction = "default",
  color = "#434343",
}: ArrowIconProps) => {
  const rotation = direction === "rotated" ? "rotate(180deg)" : "none";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="7"
      height="12"
      viewBox="0 0 7 12"
      fill="none"
      style={{ transform: rotation }}
    >
      <path
        d="M5.99998 11.28L1.65331 6.93333C1.13998 6.42 1.13998 5.58 1.65331 5.06667L5.99998 0.720001"
        stroke={color}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ArrowIcon;
