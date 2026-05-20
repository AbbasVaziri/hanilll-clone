export default function PersonalImprovment({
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
      <path d="M8.78601 16.1V14.72" stroke={color} strokeLinecap="round" />
      <path d="M12.2001 16.1001V13.3401" stroke={color} strokeLinecap="round" />
      <path d="M15.6141 16.1V11.9534" stroke={color} strokeLinecap="round" />
      <path
        d="M15.6127 7.8999L15.306 8.2599C13.606 10.2466 11.326 11.6532 8.78601 12.2866"
        stroke={color}
        strokeLinecap="round"
      />
      <path
        d="M13.661 7.8999H15.6143V9.84657"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2001 18.6666H14.2001C17.5334 18.6666 18.8668 17.3333 18.8668 13.9999V9.99992C18.8668 6.66659 17.5334 5.33325 14.2001 5.33325H10.2001C6.86678 5.33325 5.53345 6.66659 5.53345 9.99992V13.9999C5.53345 17.3333 6.86678 18.6666 10.2001 18.6666Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
