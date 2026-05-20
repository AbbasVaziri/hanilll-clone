import Image from "next/image";
import React from "react";

interface Props {
  imageUrl: string;
  title: string;
}

const CompanionCart = ({ imageUrl, title }: Props) => {
  return (
    <div className="flex items-center gap-2 border border-border-Primary rounded-lg p-2">
      <div className="rounded-2xl w-[56px] h-[56px]">
        <Image
          src={imageUrl ?? ""}
          alt={title}
          width={56}
          height={56}
          className="object-cover"
        />
      </div>
      <div className="font-normal text-[16px]">{title}</div>
    </div>
  );
};

export default CompanionCart;
