type Props = {
  size?: "16" | "24";
};

const ClockIcon = ({ size = "16" }: Props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M14.6667 7.99967C14.6667 11.6797 11.68 14.6663 8.00004 14.6663C4.32004 14.6663 1.33337 11.6797 1.33337 7.99967C1.33337 4.31967 4.32004 1.33301 8.00004 1.33301C11.68 1.33301 14.6667 4.31967 14.6667 7.99967Z"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.4739 10.1202L8.40724 8.88684C8.04724 8.6735 7.75391 8.16017 7.75391 7.74017V5.00684"
        stroke="#121212"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ClockIcon;
