type Props = {
  color?: "blue" | "black";
  size?: 24 | 16;
};

function EmojiHappyIcon({ color = "blue", size = 16 }: Props) {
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
          d="M6.00016 14.6666H10.0002C13.3335 14.6666 14.6668 13.3333 14.6668 9.99998V5.99998C14.6668 2.66665 13.3335 1.33331 10.0002 1.33331H6.00016C2.66683 1.33331 1.3335 2.66665 1.3335 5.99998V9.99998C1.3335 13.3333 2.66683 14.6666 6.00016 14.6666Z"
          stroke="#0FA3B3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.3335 6.5C10.8858 6.5 11.3335 6.05228 11.3335 5.5C11.3335 4.94772 10.8858 4.5 10.3335 4.5C9.78121 4.5 9.3335 4.94772 9.3335 5.5C9.3335 6.05228 9.78121 6.5 10.3335 6.5Z"
          stroke="#0FA3B3"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.6665 6.5C6.21879 6.5 6.6665 6.05228 6.6665 5.5C6.6665 4.94772 6.21879 4.5 5.6665 4.5C5.11422 4.5 4.6665 4.94772 4.6665 5.5C4.6665 6.05228 5.11422 6.5 5.6665 6.5Z"
          stroke="#0FA3B3"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.6 8.86664H10.4C10.7333 8.86664 11 9.1333 11 9.46664C11 11.1266 9.66 12.4666 8 12.4666C6.34 12.4666 5 11.1266 5 9.46664C5 9.1333 5.26667 8.86664 5.6 8.86664Z"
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
        d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 9.75C16.3284 9.75 17 9.07843 17 8.25C17 7.42157 16.3284 6.75 15.5 6.75C14.6716 6.75 14 7.42157 14 8.25C14 9.07843 14.6716 9.75 15.5 9.75Z"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 9.75C9.32843 9.75 10 9.07843 10 8.25C10 7.42157 9.32843 6.75 8.5 6.75C7.67157 6.75 7 7.42157 7 8.25C7 9.07843 7.67157 9.75 8.5 9.75Z"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.4 13.2998H15.6C16.1 13.2998 16.5 13.6998 16.5 14.1998C16.5 16.6898 14.49 18.6998 12 18.6998C9.51 18.6998 7.5 16.6898 7.5 14.1998C7.5 13.6998 7.9 13.2998 8.4 13.2998Z"
        stroke="#121212"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default EmojiHappyIcon;
