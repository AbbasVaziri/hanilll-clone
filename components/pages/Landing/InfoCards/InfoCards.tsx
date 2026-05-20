import InfoCard from "./InfoCard";
import GraduatedIcon from "@/components/icons/GraduatedIcon";

export default function InfoCards() {
  return (
    <div className="bg-white">
      <div className="bg-white rounded-t-4xl lg:rounded-t-none lg:py-[108px] py-8 ">
        <div className="lg:max-w-[1440px] lg:mx-auto lg:px-18 px-4">
          <div className="flex flex-col lg:flex-row lg:gap-8 gap-4">
            <InfoCard
              description="فراگیر"
              icon={<GraduatedIcon />}
              count={360000}
              color="bg-content-OnAccentSecondary"
            />
            <InfoCard
              description="فراگیر"
              icon={<GraduatedIcon />}
              count={21000}
              color="bg-content-softPink"
            />
            <InfoCard
              description="فراگیر"
              icon={<GraduatedIcon />}
              count={1340}
              color="bg-content-yellowSoft"
            />
            <InfoCard
              description="فراگیر"
              icon={<GraduatedIcon />}
              count={12000}
              color="bg-content-OnPositiveSecondary"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
