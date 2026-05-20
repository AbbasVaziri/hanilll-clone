export default function LifeStyleIcon({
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
        d="M16.58 10.98V15.86C16.58 17.4133 15.32 18.6667 13.7733 18.6667H8.86001C7.31334 18.6667 6.05334 17.4067 6.05334 15.86V10.98C6.05334 9.42667 7.31334 8.17334 8.86001 8.17334H13.7733C15.32 8.17334 16.58 9.43334 16.58 10.98Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.3866 6.66667V5.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.0533 6.66667V5.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.72 6.66667V5.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.386 12.7733C19.386 14.32 18.126 15.58 16.5793 15.58V9.96667C18.126 9.96667 19.386 11.22 19.386 12.7733Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.05334 12H16.3933"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
