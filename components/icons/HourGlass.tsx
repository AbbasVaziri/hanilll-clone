function HourGlass({ color }: { color?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.15937 1.3335H2.83937C0.332708 1.3335 0.139374 3.58683 1.49271 4.8135L8.50604 11.1868C9.85937 12.4135 9.66604 14.6668 7.15937 14.6668H2.83937C0.332708 14.6668 0.139374 12.4135 1.49271 11.1868L8.50604 4.8135C9.85937 3.58683 9.66604 1.3335 7.15937 1.3335Z"
        stroke={color || "#FA8C16"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default HourGlass;
