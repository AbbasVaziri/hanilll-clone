type Props = {
  color?: "#121212" | "#047A8C";
  size?: "16" | "24";
};

const VideoSquare = ({ color = "#121212", size = "16" }: Props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M6.00004 14.6663H10C13.3334 14.6663 14.6667 13.333 14.6667 9.99967V5.99967C14.6667 2.66634 13.3334 1.33301 10 1.33301H6.00004C2.66671 1.33301 1.33337 2.66634 1.33337 5.99967V9.99967C1.33337 13.333 2.66671 14.6663 6.00004 14.6663Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.06641 7.99999V7.01333C6.06641 5.73999 6.96641 5.22666 8.06641 5.85999L8.91974 6.35333L9.77307 6.84666C10.8731 7.47999 10.8731 8.51999 9.77307 9.15333L8.91974 9.64666L8.06641 10.14C6.96641 10.7733 6.06641 10.2533 6.06641 8.98666V7.99999Z"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default VideoSquare;
