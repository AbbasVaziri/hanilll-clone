import React from "react";

type ButtonType =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "border"
  | "neutral";

interface ButtonProps {
  type?: ButtonType;
  buttonType?: "button" | "submit" | "reset";
  onClick?: () => void;
  children?: React.ReactNode;
  text?: string;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
  form?: string;
}

const ButtonForm: React.FC<ButtonProps> = ({
  type = "primary",
  buttonType = "button",
  onClick,
  children,
  disabled = false,
  className = "",
  text,
  icon,
  form,
}) => {
  return (
    <button
      type={buttonType}
      className={`button button-${type}  ${className}`}
      onClick={onClick}
      disabled={disabled}
      form={form}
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
    </button>
  );
};

export default ButtonForm;
