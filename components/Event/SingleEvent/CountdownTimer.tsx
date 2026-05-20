"use client";
import { useEffect, useState, useRef } from "react";

interface CountdownTimerProps {
  remainingTime: number;
  className?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = ({
  remainingTime,
  className = "",
}: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const calculateTimeLeft = (seconds: number): TimeLeft => {
      if (seconds <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = Math.floor(seconds / 86400);
      const hours = Math.floor((seconds % 86400) / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;

      return { days, hours, minutes, seconds: secs };
    };

    let currentSeconds = remainingTime;
    setTimeLeft(calculateTimeLeft(currentSeconds));

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      currentSeconds--;

      if (currentSeconds <= 0) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft(calculateTimeLeft(currentSeconds));
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [remainingTime]);

  const TimeBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex items-center gap-[2px]">
      <span className="text-sm text-Primary-6 min-w-[19px]">
        {value.toString().padStart(2, "0")}
      </span>
      <span className="text-xs text-gray-900">{label}</span>
    </div>
  );

  return (
    <div className={className}>
      <div className="bg-white  rounded-lg px-3 py-4 lg:p-3 border-1 border-Primary-6 flex items-center justify-center gap-2 ">
        <span className="text-sm text-gray-900 whitespace-nowrap">
          تا شروع رویداد:
        </span>
        <div className="flex items-center gap-[6px] ">
          <TimeBox value={timeLeft.days} label="روز" />
          <span className="bg-Neutral-5 h-[13px] w-[1px]"></span>
          <TimeBox value={timeLeft.hours} label="ساعت" />
          <span className="bg-Neutral-5 h-[13px] w-[1px]"></span>
          <TimeBox value={timeLeft.minutes} label="دقیقه" />
          <span className="bg-Neutral-5 h-[13px] w-[1px]"></span>
          <div className="">
            <TimeBox value={timeLeft.seconds} label="ثانیه" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
