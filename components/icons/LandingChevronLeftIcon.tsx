export default function LandingChevronLeftIcon({
  className = "",
  stroke = "#0FA3B3",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10 13.28L5.65333 8.9333C5.14 8.41997 5.14 7.57997 5.65333 7.06664L10 2.71997"
        stroke={stroke}
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinejoin="round"
      />
    </svg>
  );
}
