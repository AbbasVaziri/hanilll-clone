type Props = {
  color?: "#0FA3B3" | "#121212";
};
const StatisticIcon = ({ color = "#121212" }: Props) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.00001 14.6668H10C13.3333 14.6668 14.6667 13.3335 14.6667 10.0002V6.00016C14.6667 2.66683 13.3333 1.3335 10 1.3335H6.00001C2.66668 1.3335 1.33334 2.66683 1.33334 6.00016V10.0002C1.33334 13.3335 2.66668 14.6668 6.00001 14.6668Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.3333 12.3332C11.0667 12.3332 11.6667 11.7332 11.6667 10.9998V4.99984C11.6667 4.2665 11.0667 3.6665 10.3333 3.6665C9.6 3.6665 9 4.2665 9 4.99984V10.9998C9 11.7332 9.59333 12.3332 10.3333 12.3332Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.66668 12.3335C6.40001 12.3335 7.00001 11.7335 7.00001 11.0002V8.66683C7.00001 7.9335 6.40001 7.3335 5.66668 7.3335C4.93334 7.3335 4.33334 7.9335 4.33334 8.66683V11.0002C4.33334 11.7335 4.92668 12.3335 5.66668 12.3335Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default StatisticIcon;
