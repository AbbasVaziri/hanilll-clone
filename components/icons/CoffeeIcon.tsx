type Props = {
  color?: "blue" | "black";
  size?: 16 | 24;
};

function CoffeeIcon({ color = "blue", size = 16 }: Props) {
  if (color === "blue") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M11.8602 6.98001V11.86C11.8602 13.4133 10.6002 14.6667 9.0535 14.6667H4.14016C2.5935 14.6667 1.3335 13.4067 1.3335 11.86V6.98001C1.3335 5.42667 2.5935 4.17334 4.14016 4.17334H9.0535C10.6002 4.17334 11.8602 5.43334 11.8602 6.98001Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.6665 2.66667V1.5"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.3335 2.66667V1.5"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 2.66667V1.5"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.6665 8.77334C14.6665 10.32 13.4065 11.58 11.8599 11.58V5.96667C13.4065 5.96667 14.6665 7.22001 14.6665 8.77334Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1.3335 8H11.6735"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M17.79 10.4698V17.7898C17.79 20.1198 15.9 21.9998 13.58 21.9998H6.21C3.89 21.9998 2 20.1098 2 17.7898V10.4698C2 8.13977 3.89 6.25977 6.21 6.25977H13.58C15.9 6.25977 17.79 8.14977 17.79 10.4698Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 4V2.25"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 4V2.25"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 4V2.25"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 13.1602C22 15.4802 20.11 17.3702 17.79 17.3702V8.9502C20.11 8.9502 22 10.8302 22 13.1602Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 12H17.51"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default CoffeeIcon;
