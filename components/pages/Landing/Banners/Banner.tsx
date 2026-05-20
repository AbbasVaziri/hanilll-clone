import Image from "next/image";
import Link from "next/link";

export default function Banner({ src, href }: { src: string; href: string }) {
  return (
    <Link href={href} className="w-full h-full block">
      <Image
        src={src}
        alt="banner"
        width={1600}
        height={900}
        // sizes="(max-width: 1024px) 167px, 94px"
        sizes="(max-width: 1024px) 100vw, (min-width: 1025px) 80vw"
        className="rounded-2xl aspect-[167/94] lg:aspect-[636/360] object-cover w-full h-full cursor-pointer"
      />
    </Link>
  );
}
