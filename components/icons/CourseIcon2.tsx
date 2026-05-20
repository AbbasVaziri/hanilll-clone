import React from "react";
interface Props {
  color?: string;
}

const CourseIcon2 = ({ color = "#722ED1" }: Props) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.3334 9.90817V10.6498C18.3334 13.6165 17.5917 14.3498 14.6334 14.3498H5.36669C2.40835 14.3498 1.66669 13.6082 1.66669 10.6498V5.3665C1.66669 2.40817 2.40835 1.6665 5.36669 1.6665H6.66669"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 14.3501V18.3334"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.66669 10.8335H18.3334"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.25 18.3335H13.75"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.8848 7.80814H10.9181C9.7681 7.80814 9.38477 7.04147 9.38477 6.2748V3.34147C9.38477 2.4248 10.1348 1.6748 11.0514 1.6748H14.8848C15.7348 1.6748 16.4181 2.35814 16.4181 3.20814V6.2748C16.4181 7.1248 15.7348 7.80814 14.8848 7.80814Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.4243 6.5999L16.416 5.89156V3.59156L17.4243 2.88323C17.9243 2.54156 18.3327 2.7499 18.3327 3.35823V6.13323C18.3327 6.74156 17.9243 6.9499 17.4243 6.5999Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CourseIcon2;
