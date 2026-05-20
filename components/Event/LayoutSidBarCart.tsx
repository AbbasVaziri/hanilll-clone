import React from "react";

interface Props {
  children: React.ReactNode;
  title: string;
  className?: string;
  isShow?: boolean;
}

const LayoutSidBarCart = ({
  children,
  title,
  className,
  isShow = true,
}: Props) => {
  if (!isShow) return null;
  return (
    <div
      className={`w-full rounded-t-4xl lg:rounded-2xl lg:bg-surface-Primary p-4 divide-y ${className}`}
    >
      <div className="text-content-Primary font-medium text-lg pb-3 mb-6">
        {title}
      </div>
      {children}
    </div>
  );
};

export default LayoutSidBarCart;
