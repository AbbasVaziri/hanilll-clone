import Link from "next/link";
import AddSquere from "../icons/AddSquere";
import Image from "next/image";

export default function NoCourses() {
  return (
    <div className="flex justify-center items-center h-[calc(100vh-275px)]">
      <div className="flex flex-col justify-center items-center h-full">
        <Image
          src="/images/NoItemsCart.png"
          alt="no-courses"
          width={225}
          height={180}
        />
        <p className="text-black text-center text-lg font-medium mt-5">
          هنوز دوره‌ای ایجاد نکرده‌اید.
        </p>
        <Link href="/course/createcourse" className="mt-8">
          <button className="bg-Primary-6 text-white font-medium  rounded-xl flex justify-center items-center gap-1.5 h-12 w-[200px] pl-1 cursor-pointer">
            <AddSquere />
            <p>ایجاد دوره</p>
          </button>
        </Link>
      </div>
    </div>
  );
}
