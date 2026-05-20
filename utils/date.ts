import moment from "jalali-moment";

export const calculateAge = (dateOfBirth: number): number => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export const convertToShamsi = (
  unixTimestamp: number | undefined | null,
): string => {
  if (!unixTimestamp) return "تاریخ نامشخص";

  try {
    const date = new Date(unixTimestamp);
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return "تاریخ نامشخص";
    }
    const shamsiDate = moment.unix(unixTimestamp).format("jYYYY/jMM/jDD");
    // Convert to Shamsi (Persian) date
    // const shamsiDate = new Intl.DateTimeFormat("fa-IR", {
    //   year: "numeric",
    //   month: "2-digit",
    //   day: "2-digit",
    // })?.format(date);

    return shamsiDate || "تاریخ نامشخص";
  } catch (error) {
    return "تاریخ نامشخص";
  }
};

export function convertTimestamp(timestamp: number | undefined | null): string {
  if (!timestamp || timestamp <= 0) return "تاریخ نامعتبر";

  let timestampMs: number;
  if (timestamp.toString().length === 10) {
    timestampMs = timestamp * 1000;
  } else {
    timestampMs = timestamp;
  }

  // Validate timestamp is reasonable (between 1970 and 2100)
  const minTimestamp = 0; // Jan 1, 1970
  const maxTimestamp = 4102444800000; // Jan 1, 2100
  if (timestampMs < minTimestamp || timestampMs > maxTimestamp) {
    return "تاریخ نامعتبر";
  }

  try {
    const convertedDateAndTime = moment(timestampMs)
      .locale("fa")
      .format("dddd D MMMM YYYY ساعت HH:mm");
    return convertedDateAndTime;
  } catch (error) {
    console.error("Error converting timestamp:", error, timestamp);
    return "تاریخ نامعتبر";
  }
}
