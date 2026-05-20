import Image from "next/image";
import Link from "next/link";
import React from "react";

interface Props {
  imageUrl?: string;
  title: string;
  link?: string;
}

const ContentsCart = ({ imageUrl, title, link }: Props) => {
  const card = (
    <div className="flex items-center gap-2 border rounded-2xl p-2">
      <Image
        src={imageUrl ?? "/images/Rectangle 1742.png"}
        alt={title}
        width={79}
        height={72}
        className="object-cover w-[79px] h-[72px] rounded-2xl"
      />
      <div className="font-medium text-[14px]">{title}</div>
    </div>
  );

  if (!link) {
    return card;
  }

  return (
    <Link href={`${link}`} className="block">
      {card}
    </Link>
  );
};

export default ContentsCart;
