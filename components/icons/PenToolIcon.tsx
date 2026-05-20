type Props = {
  color?: "blue" | "black";
  size?: 16 | 24;
};

function PenToolIcon({ color = "blue", size = 16 }: Props) {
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
          d="M7.16656 15H8.84656C9.48656 15 9.89989 14.5467 9.77989 13.9934L9.50656 12.7867H6.50656L6.23322 13.9934C6.11322 14.5134 6.56656 15 7.16656 15Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5067 12.7801L10.66 11.7534C11.3067 11.18 11.3334 10.78 10.82 10.1333L8.7867 7.55338C8.36003 7.01338 7.66003 7.01338 7.23337 7.55338L5.20004 10.1333C4.6867 10.78 4.6867 11.2 5.36004 11.7534L6.51337 12.7801"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.00684 7.41333V9.10002"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.43322 3.46004L6.91322 2.94002C6.59989 2.62668 6.59989 2.12005 6.91322 1.80672L7.43322 1.2867C7.74655 0.973363 8.25322 0.973363 8.56655 1.2867L9.08655 1.80672C9.39989 2.12005 9.39989 2.62668 9.08655 2.94002L8.56655 3.46004C8.25322 3.77337 7.74655 3.77337 7.43322 3.46004Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.9665 6.53998H13.6998C14.1398 6.53998 14.4998 6.89999 14.4998 7.33999V8.0733C14.4998 8.5133 14.1398 8.87335 13.6998 8.87335H12.9665C12.5265 8.87335 12.1665 8.5133 12.1665 8.0733V7.33999C12.1665 6.89999 12.5265 6.53998 12.9665 6.53998Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.03334 6.53998H2.3C1.86 6.53998 1.5 6.89999 1.5 7.33999V8.0733C1.5 8.5133 1.86 8.87335 2.3 8.87335H3.03334C3.47334 8.87335 3.83333 8.5133 3.83333 8.0733V7.33999C3.83333 6.89999 3.47334 6.53998 3.03334 6.53998Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.36 6.73334L8.82666 3.20001"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.64014 6.73334L7.17347 3.20001"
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
        d="M10.7493 22.4996H13.2693C14.2293 22.4996 14.8493 21.8196 14.6693 20.9896L14.2594 19.1797H9.75935L9.34935 20.9896C9.16935 21.7696 9.84935 22.4996 10.7493 22.4996Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.2596 19.1702L15.9896 17.6301C16.9596 16.7701 16.9996 16.1701 16.2296 15.2001L13.1796 11.3302C12.5396 10.5202 11.4896 10.5202 10.8496 11.3302L7.79957 15.2001C7.02957 16.1701 7.02957 16.8001 8.03957 17.6301L9.76956 19.1702"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0098 11.1201V13.6501"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.1501 5.18966L10.3701 4.40963C9.90008 3.93963 9.90008 3.17968 10.3701 2.70968L11.1501 1.92965C11.6201 1.45965 12.3801 1.45965 12.8501 1.92965L13.6301 2.70968C14.1001 3.17968 14.1001 3.93963 13.6301 4.40963L12.8501 5.18966C12.3801 5.65966 11.6201 5.65966 11.1501 5.18966Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.45 9.80957H20.55C21.21 9.80957 21.75 10.3496 21.75 11.0096V12.1096C21.75 12.7696 21.21 13.3096 20.55 13.3096H19.45C18.79 13.3096 18.25 12.7696 18.25 12.1096V11.0096C18.25 10.3496 18.79 9.80957 19.45 9.80957Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.55 9.80957H3.45C2.79 9.80957 2.25 10.3496 2.25 11.0096V12.1096C2.25 12.7696 2.79 13.3096 3.45 13.3096H4.55C5.21 13.3096 5.75 12.7696 5.75 12.1096V11.0096C5.75 10.3496 5.21 9.80957 4.55 9.80957Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5402 10.0998L13.2402 4.7998"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.45996 10.0998L10.76 4.7998"
        stroke="#292D32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default PenToolIcon;
