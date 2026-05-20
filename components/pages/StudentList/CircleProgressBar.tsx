const CircleProgressBar = ({ percentage }: { percentage: number }) => {
  const strokeDashoffset = 100 - percentage;

  return (
    <div className="flex items-center gap-2 flex-row-reverse">
      <div className="w-5 h-5">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 36 36"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background Circle */}
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            className="stroke-current text-gray-200"
            strokeWidth="3"
          ></circle>

          {/* Progress Circle */}
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            className="stroke-current text-green-500"
            strokeWidth="3"
            strokeDasharray="100"
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          ></circle>
        </svg>
      </div>

      {/* Percentage Text */}
      <div className="">
        <span className="text-center text-xs font-bold text-green-600">
          {percentage}%
        </span>
      </div>
    </div>
  );
};

export default CircleProgressBar;
