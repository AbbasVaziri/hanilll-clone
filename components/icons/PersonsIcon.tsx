type Props = {
  color?: "#0FA3B3" | "#121212";
};

const PersonsIcon = ({ color = "#121212" }: Props) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.10573 7.24683C6.03906 7.24016 5.95906 7.24016 5.88573 7.24683C4.29906 7.1935 3.03906 5.8935 3.03906 4.2935C3.03906 2.66016 4.35906 1.3335 5.99906 1.3335C7.6324 1.3335 8.95906 2.66016 8.95906 4.2935C8.95239 5.8935 7.6924 7.1935 6.10573 7.24683Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.9408 2.6665C12.2342 2.6665 13.2742 3.71317 13.2742 4.99984C13.2742 6.25984 12.2742 7.2865 11.0275 7.33317C10.9742 7.3265 10.9142 7.3265 10.8542 7.33317"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.7725 9.7065C1.15917 10.7865 1.15917 12.5465 2.7725 13.6198C4.60583 14.8465 7.6125 14.8465 9.44583 13.6198C11.0592 12.5398 11.0592 10.7798 9.44583 9.7065C7.61917 8.4865 4.6125 8.4865 2.7725 9.7065Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.2267 13.3335C12.7067 13.2335 13.16 13.0402 13.5333 12.7535C14.5733 11.9735 14.5733 10.6868 13.5333 9.90683C13.1667 9.62683 12.72 9.44016 12.2467 9.3335"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default PersonsIcon;
