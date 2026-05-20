type Props = {
  color?: "#0FA3B3" | "#121212";
};

const CreatedCourse = ({ color = "#121212" }: Props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M14.6667 7.92683V8.52016C14.6667 10.8935 14.0733 11.4802 11.7067 11.4802H4.29334C1.92668 11.4802 1.33334 10.8868 1.33334 8.52016V4.2935C1.33334 1.92683 1.92668 1.3335 4.29334 1.3335H5.33334"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 11.48V14.6666"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.33334 8.6665H14.6667"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 14.6665H11"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.9078 6.24651H8.73448C7.81448 6.24651 7.50781 5.63318 7.50781 5.01984V2.67318C7.50781 1.93984 8.10781 1.33984 8.84115 1.33984H11.9078C12.5878 1.33984 13.1345 1.88651 13.1345 2.56651V5.01984C13.1345 5.69984 12.5878 6.24651 11.9078 6.24651Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.9395 5.27982L13.1328 4.71315V2.87315L13.9395 2.30649C14.3395 2.03315 14.6661 2.19982 14.6661 2.68649V4.90649C14.6661 5.39315 14.3395 5.55982 13.9395 5.27982Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CreatedCourse;
