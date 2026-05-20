import React from "react";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  className,
}) => {
  return (
    <section
      className={`max-w-[1440px] mx-auto px-4 mt-[2px] lg:px-18 ${className || ""}`}
    >
      {children}
    </section>
  );
};

export default SectionWrapper;
