type Props = {
  size?: "16" | "24";
};

const EpisodeCalendar = ({ size = "16" }: Props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M5.33337 1.33301V3.33301"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.6666 1.33301V3.33301"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.33337 6.05957H13.6667"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 5.66634V11.333C14 13.333 13 14.6663 10.6667 14.6663H5.33333C3 14.6663 2 13.333 2 11.333V5.66634C2 3.66634 3 2.33301 5.33333 2.33301H10.6667C13 2.33301 14 3.66634 14 5.66634Z"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.4625 9.13314H10.4685"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.4625 11.1331H10.4685"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.9963 9.13314H8.00229"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.9963 11.1331H8.00229"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.53023 9.13314H5.53622"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.53023 11.1331H5.53622"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default EpisodeCalendar;
