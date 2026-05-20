import Banner from "./Banner";

export default function BannersSection() {
  return (
    <div className="bg-white">
      <div className="rounded-t-4xl bg-white">
        <div className="flex gap-2 max-w-[1440px] mx-auto px-4 py-10 lg:py-16 lg:px-[72px] lg:gap-6">
          <Banner
            src="https://picsum.photos/seed/banner1/1440/1300"
            href="/course"
          />
          <Banner
            src="https://picsum.photos/seed/banner22211/1440/1300"
            href="/course"
          />
        </div>
      </div>
    </div>
  );
}
