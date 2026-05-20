interface CheckIconProps {
  color?: "primary" | "secondary";
}

const CheckIcon = ({ color = "primary" }: CheckIconProps) => {
  return (
    <svg
      width="11"
      height="9"
      viewBox="0 0 11 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 5.5L3.5 8L10.5 1"
        stroke={color === "primary" ? "#047A8C" : "#237804"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CheckIcon;
