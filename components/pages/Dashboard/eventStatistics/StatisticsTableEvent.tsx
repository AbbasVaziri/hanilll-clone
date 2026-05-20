import separator from "@/components/Utils/separator";
import { EventItem } from "@/types/EventStatistic";
import React from "react";

type StatisticsTableEventProps = {
  events: EventItem[];
};

const StatisticsTableEvent: React.FC<StatisticsTableEventProps> = ({
  events,
}) => {
  if (!events || events.length === 0) {
    return null;
  }

  return (
    <>
      {events.map((item) => (
        <tr key={item.itemId} className="border-b border-border-Secondary">
          <td className="py-4 p-2 lg:px-6 whitespace-nowrap text-center font-normal max-w-5 sm:max-w-10 truncate">
            {item.title}
          </td>
          <td className="py-4 p-2 lg:px-6 whitespace-nowrap text-center font-normal max-w-5 sm:max-w-10 truncate">
            {item.numberOfParticipants}
          </td>
          <td className="py-4 p-2 lg:px-6 whitespace-nowrap text-center font-normal max-w-20 truncate">
            {item.totalSalesAmount}
          </td>
          <td className="py-4 p-2 lg:px-6 whitespace-nowrap text-center font-normal max-w-20 truncate">
            {separator(item.instructorShare)} تومان
          </td>
        </tr>
      ))}
    </>
  );
};

export default StatisticsTableEvent;
