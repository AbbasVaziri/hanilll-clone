export default function ContentCreatorIcon({
  color = "#F5F5F5",
  width = 24,
  height = 24,
}: {
  color?: string;
  width?: number;
  height?: number;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.2534 5.33325H10.92C7.58669 5.33325 6.25336 6.66659 6.25336 9.99992V13.9999C6.25336 17.3333 7.58669 18.6666 10.92 18.6666H14.92C18.2534 18.6666 19.5867 17.3333 19.5867 13.9999V12.6666"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.6134 6.01326L10.36 11.2666C10.16 11.4666 9.96002 11.8599 9.92002 12.1466L9.63336 14.1533C9.52669 14.8799 10.04 15.3866 10.7667 15.2866L12.7734 14.9999C13.0534 14.9599 13.4467 14.7599 13.6534 14.5599L18.9067 9.30659C19.8134 8.39992 20.24 7.34659 18.9067 6.01326C17.5734 4.67992 16.52 5.10659 15.6134 6.01326Z"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.86 6.7666C15.3067 8.35993 16.5534 9.6066 18.1534 10.0599"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
