interface Props {
  color?: string;
}
const VideoIcon = ({color}: Props) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.00004 14.6666H10C13.3334 14.6666 14.6667 13.3333 14.6667 9.99992V5.99992C14.6667 2.66659 13.3334 1.33325 10 1.33325H6.00004C2.66671 1.33325 1.33337 2.66659 1.33337 5.99992V9.99992C1.33337 13.3333 2.66671 14.6666 6.00004 14.6666Z"
        stroke={color ?? "#121212"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.06641 7.99999V7.01333C6.06641 5.73999 6.96641 5.22666 8.06641 5.85999L8.91974 6.35333L9.77307 6.84666C10.8731 7.47999 10.8731 8.51999 9.77307 9.15333L8.91974 9.64666L8.06641 10.14C6.96641 10.7733 6.06641 10.2533 6.06641 8.98666V7.99999Z"
        stroke={color ?? "#121212"}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default VideoIcon;
