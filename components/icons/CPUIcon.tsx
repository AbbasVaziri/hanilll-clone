type Props = {
  color?: "blue" | "black";
  size?: 16 | 24;
};

const CPUIcon = ({ color = "blue", size = 16 }: Props) => {
  if (color === "blue") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
      >
        {/* آیکون آبی */}
        <path
          d="M6.39984 13.3333H9.59984C12.2665 13.3333 13.3332 12.2667 13.3332 9.59999V6.39999C13.3332 3.73332 12.2665 2.66666 9.59984 2.66666H6.39984C3.73317 2.66666 2.6665 3.73332 2.6665 6.39999V9.59999C2.6665 12.2667 3.73317 13.3333 6.39984 13.3333Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.99984 11.3333H8.99984C10.6665 11.3333 11.3332 10.6667 11.3332 8.99999V6.99999C11.3332 5.33332 10.6665 4.66666 8.99984 4.66666H6.99984C5.33317 4.66666 4.6665 5.33332 4.6665 6.99999V8.99999C4.6665 10.6667 5.33317 11.3333 6.99984 11.3333Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.33984 2.66668V1.33334"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 2.66668V1.33334"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.6665 2.66668V1.33334"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3335 5.33334H14.6668"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3335 8H14.6668"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.3335 10.6667H14.6668"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.6665 13.3333V14.6667"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.00684 13.3333V14.6667"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.33984 13.3333V14.6667"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1.3335 5.33334H2.66683"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1.3335 8H2.66683"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1.3335 10.6667H2.66683"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // رنگ secondary (مشکی)
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M9.6 20H14.4C18.4 20 20 18.4 20 14.4V9.6C20 5.6 18.4 4 14.4 4H9.6C5.6 4 4 5.6 4 9.6V14.4C4 18.4 5.6 20 9.6 20Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 17H13.5C16 17 17 16 17 13.5V10.5C17 8 16 7 13.5 7H10.5C8 7 7 8 7 10.5V13.5C7 16 8 17 10.5 17Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.00977 4V2"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 4V2"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 4V2"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 8H22"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 12H22"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 16H22"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 20V22"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0098 20V22"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.00977 20V22"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 8H4"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 12H4"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 16H4"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CPUIcon;
