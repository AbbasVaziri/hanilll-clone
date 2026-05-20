type Props = {
  color?: "blue" | "black";
  size?: 16 | 24;
};

function DiagramIcon({ color = "blue", size = 16 }: Props) {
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
          d="M1.3335 1.33331V12.6666C1.3335 13.7733 2.22683 14.6666 3.3335 14.6666H14.6668"
          stroke="#0FA3B3"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.3335 11.3334L6.3935 7.76003C6.90016 7.17336 7.80016 7.13335 8.34683 7.68669L8.98016 8.32003C9.52683 8.86669 10.4268 8.83335 10.9335 8.24668L14.0002 4.66669"
          stroke="#0FA3B3"
          strokeMiterlimit="10"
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
        d="M2 2V19C2 20.66 3.34 22 5 22H22"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 17L9.59 11.64C10.35 10.76 11.7 10.7 12.52 11.53L13.47 12.48C14.29 13.3 15.64 13.25 16.4 12.37L21 7"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default DiagramIcon;
