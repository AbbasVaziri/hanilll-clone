type Props = {
  color?: "blue" | "black";
  size?: 16 | 24;
};

function StatusUpIcon({ color = "blue", size = 16 }: Props) {
  if (color === "blue") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
      >
        <path d="M4.58643 12.1V10.72" stroke="#0FA3B3" strokeLinecap="round" />
        <path d="M8 12.1V9.34003" stroke="#0FA3B3" strokeLinecap="round" />
        <path
          d="M11.4136 12.1V7.95331"
          stroke="#0FA3B3"
          strokeLinecap="round"
        />
        <path
          d="M11.4131 3.90002L11.1064 4.26002C9.40643 6.24669 7.12643 7.65336 4.58643 8.28669"
          stroke="#0FA3B3"
          strokeLinecap="round"
        />
        <path
          d="M9.45996 3.90002H11.4133V5.84669"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.00016 14.6666H10.0002C13.3335 14.6666 14.6668 13.3333 14.6668 9.99998V5.99998C14.6668 2.66665 13.3335 1.33331 10.0002 1.33331H6.00016C2.66683 1.33331 1.3335 2.66665 1.3335 5.99998V9.99998C1.3335 13.3333 2.66683 14.6666 6.00016 14.6666Z"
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
        d="M6.87988 18.1501V16.0801"
        stroke="#121212"
        strokeLinecap="round"
      />
      <path d="M12 18.1498V14.0098" stroke="#121212" strokeLinecap="round" />
      <path
        d="M17.1201 18.1497V11.9297"
        stroke="#121212"
        strokeLinecap="round"
      />
      <path
        d="M17.1199 5.84961L16.6599 6.38961C14.1099 9.36961 10.6899 11.4796 6.87988 12.4296"
        stroke="#121212"
        strokeLinecap="round"
      />
      <path
        d="M14.1904 5.84961H17.1204V8.76961"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default StatusUpIcon;
