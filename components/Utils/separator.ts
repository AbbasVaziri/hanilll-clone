export default function separator(number?: number | null): string {
  if (number === null || number === undefined) return "---";
  const numStr = number.toString();
  return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
