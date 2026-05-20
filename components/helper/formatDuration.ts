const formatDuration = (seconds?: number): string => {
  if (!seconds || isNaN(seconds)) return "";
  if (seconds < 60) {
    return `${Math.floor(seconds)} ثانیه`;
  } else if (seconds < 3600) {
    return `${Math.round(seconds / 60)} دقیقه`;
  } else {
    const hours = Math.floor(seconds / 3600);
    const remainingMinutes = Math.round((seconds % 3600) / 60);
    return remainingMinutes > 0
      ? `${hours} ساعت و ${remainingMinutes} دقیقه`
      : `${hours} ساعت`;
  }
};

export default formatDuration;
