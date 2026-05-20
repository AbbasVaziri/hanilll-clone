export default function MediaIcon({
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
        d="M12.3601 18.6667C16.042 18.6667 19.0268 15.6819 19.0268 12C19.0268 8.31814 16.042 5.33337 12.3601 5.33337C8.67825 5.33337 5.69348 8.31814 5.69348 12C5.69348 15.6819 8.67825 18.6667 12.3601 18.6667Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.69322 6H10.3599C9.05989 9.89333 9.05989 14.1067 10.3599 18H9.69322"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.3601 6C15.6601 9.89333 15.6601 14.1067 14.3601 18"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.36011 14.6667V14C10.2534 15.3 14.4668 15.3 18.3601 14V14.6667"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.36011 10C10.2534 8.70002 14.4668 8.70002 18.3601 10"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
