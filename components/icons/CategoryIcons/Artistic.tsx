export default function Artistic({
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
        d="M11.8075 19.0002H13.4875C14.1275 19.0002 14.5409 18.5468 14.4209 17.9935L14.1476 16.7869H11.1476L10.8742 17.9935C10.7542 18.5135 11.2075 19.0002 11.8075 19.0002Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.1471 16.7801L15.3004 15.7534C15.9471 15.1801 15.9737 14.7801 15.4604 14.1334L13.4271 11.5534C13.0004 11.0134 12.3004 11.0134 11.8737 11.5534L9.84039 14.1334C9.32705 14.7801 9.32705 15.2001 10.0004 15.7534L11.1537 16.7801"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.6465 11.4133V13.1"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0734 7.4601L11.5534 6.94008C11.24 6.62674 11.24 6.12011 11.5534 5.80678L12.0734 5.28676C12.3867 4.97342 12.8934 4.97342 13.2067 5.28676L13.7267 5.80678C14.04 6.12011 14.04 6.62674 13.7267 6.94008L13.2067 7.4601C12.8934 7.77343 12.3867 7.77343 12.0734 7.4601Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.6067 10.54H18.34C18.78 10.54 19.14 10.9 19.14 11.34V12.0734C19.14 12.5134 18.78 12.8734 18.34 12.8734H17.6067C17.1667 12.8734 16.8067 12.5134 16.8067 12.0734V11.34C16.8067 10.9 17.1667 10.54 17.6067 10.54Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.67335 10.54H6.94001C6.50001 10.54 6.14001 10.9 6.14001 11.34V12.0734C6.14001 12.5134 6.50001 12.8734 6.94001 12.8734H7.67335C8.11335 12.8734 8.47335 12.5134 8.47335 12.0734V11.34C8.47335 10.9 8.11335 10.54 7.67335 10.54Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 10.7333L13.4667 7.19995"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.28064 10.7333L11.814 7.19995"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
