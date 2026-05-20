import Course from "@/components/icons/Hero/Course";
import Events from "@/components/icons/Hero/Events";
import instructorHero from "@/components/icons/Hero/InstructorHero";
import UserHero from "@/components/icons/Hero/UserHero";

interface StatisticsData {
  totalUsers: number;
  totalInstructors: number;
  totalCourses: number;
  totalEvents: number;
}

const toPersianNumber = (num: number): string => {
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
  return num
    .toString()
    .split("")
    .map((digit) => persianDigits[parseInt(digit)])
    .join("");
};

const formatNumber = (num: number): string => {
  return `${toPersianNumber(num)}+`;
};

export default function StatisticsSection({
  statistics,
}: {
  statistics: StatisticsData | null;
}) {
  if (!statistics) {
    return null;
  }

  const statsCards = [
    {
      label: "فراگیر",
      value: statistics.totalUsers,
      icon: instructorHero,
    },
    {
      label: "مربی",
      value: statistics.totalInstructors,
      icon: UserHero,
    },
    {
      label: "رویدادهای برگزار شده",
      value: statistics.totalEvents,
      icon: Events,
    },
    {
      label: "دوره",
      value: statistics.totalCourses,
      icon: Course,
    },
  ];

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .stat-icon svg path,
        .stat-icon div svg path {
          stroke: #047A8C !important;
        }
      `,
        }}
      />
      <div className="relative bg-white py-8 lg:py-12 overflow-hidden">
        <div className="relative z-10 lg:max-w-[1440px] lg:mx-auto lg:px-18">
          <div className="px-4 lg:px-0">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {statsCards.map((card, index) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={index}
                    className="relative rounded-2xl lg:rounded-3xl p-4 lg:p-6 flex flex-col justify-betweenoverflow-hidden shadow-lg"
                  >
                    <div className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl lg:rounded-3xl">
                      <svg
                        className="w-full h-full"
                        viewBox="0 0 300 100"
                        preserveAspectRatio="none"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g clipPath={`url(#clip0_17011_2684_${index})`}>
                          <rect
                            width="300"
                            height="100"
                            rx="16"
                            fill="#047A8C"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M177.179 -287.203C218.034 -286.626 260.753 -288.288 294.808 -265.741C329.626 -242.69 350.834 -204.252 362.833 -164.29C374.626 -125.013 378.614 -81.4747 361.296 -44.2964C344.866 -9.02427 305.008 5.49348 273.252 28.0223C241.936 50.2394 215.164 80.6154 177.179 86.3253C135.809 92.5441 93.207 82.2495 57.515 60.4521C19.7836 37.4092 -19.8875 5.70445 -26.3764 -37.9881C-32.7222 -80.7171 11.111 -112.538 25.7892 -153.171C39.7305 -191.765 26.3685 -241.882 57.1092 -269.098C88.1584 -296.587 135.691 -287.789 177.179 -287.203Z"
                            fill={`url(#paint0_linear_17011_2684_${index})`}
                          />
                        </g>
                        <defs>
                          <linearGradient
                            id={`paint0_linear_17011_2684_${index}`}
                            x1="-48"
                            y1="-77"
                            x2="226"
                            y2="20"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop stopColor="#2EB6BF" />
                            <stop offset="1" stopColor="#047A8C" />
                          </linearGradient>
                          <clipPath id={`clip0_17011_2684_${index}`}>
                            <rect
                              width="300"
                              height="100"
                              rx="16"
                              fill="white"
                            />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>

                    <div className="relative z-10 flex items-center  h-full">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-white flex items-center justify-center shadow-md stat-icon [&_svg]:w-6 [&_svg]:h-6 lg:[&_svg]:w-8 lg:[&_svg]:h-8">
                          <IconComponent />
                        </div>
                      </div>

                      <div className="flex flex-col pr-6">
                        <div className="text-xl  text-white mb-2 leading-tight">
                          {formatNumber(card.value)}
                        </div>
                        <div className="text-base font-normal text-white/95">
                          {card.label}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
