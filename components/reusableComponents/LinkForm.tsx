import Link from "next/link";
import React from "react";

type LinkType =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "border"
  | "neutral";

interface LinkFormProps {
  type?: LinkType;
  linkType?: "button" | "submit" | "reset";
  href: string;
  children?: React.ReactNode;
  text?: string;
  className?: string;
  icon?: React.ReactNode;
}

const LinkForm: React.FC<LinkFormProps> = ({
  type = "primary",
  linkType = "button",
  href,
  children,
  className = "",
  text,
  icon,
}) => {
  return (
    <Link
      type={linkType}
      href={href}
      className={`button button-${type} ${className}`}
    >
      {!!icon ? (
        <>
          <span>{icon}</span>
          <span>{text ? text : children}</span>
        </>
      ) : text ? (
        text
      ) : (
        children
      )}
    </Link>
  );
};

export default LinkForm;
