export default function AiIcon({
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
        d="M10.08 18.6667H14.08C17.4133 18.6667 18.7467 17.3334 18.7467 14V10C18.7467 6.66671 17.4133 5.33337 14.08 5.33337H10.08C6.74666 5.33337 5.41333 6.66671 5.41333 10V14C5.41333 17.3334 6.74666 18.6667 10.08 18.6667Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.4133 10.5C14.9656 10.5 15.4133 10.0523 15.4133 9.5C15.4133 8.94772 14.9656 8.5 14.4133 8.5C13.861 8.5 13.4133 8.94772 13.4133 9.5C13.4133 10.0523 13.861 10.5 14.4133 10.5Z"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.7467 10.5C10.299 10.5 10.7467 10.0523 10.7467 9.5C10.7467 8.94772 10.299 8.5 9.7467 8.5C9.19442 8.5 8.7467 8.94772 8.7467 9.5C8.7467 10.0523 9.19442 10.5 9.7467 10.5Z"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.68002 12.8667H14.48C14.8134 12.8667 15.08 13.1334 15.08 13.4667C15.08 15.1267 13.74 16.4667 12.08 16.4667C10.42 16.4667 9.08002 15.1267 9.08002 13.4667C9.08002 13.1334 9.34668 12.8667 9.68002 12.8667Z"
        stroke={color}
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
