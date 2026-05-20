export default function InfoCard({
  description,
  icon,
  count,
  color,
}: {
  description: string;
  icon: React.ReactNode;
  count: number;
  color: string;
}) {
  const formattedCount = `${count.toLocaleString()}+`;

  return (
    <div className={`flex gap-6 w-full rounded-2xl p-6 ${color}`}>
      <div className="flex items-center justify-center w-[52px] h-[52px] rounded-full bg-white">
        {icon}
      </div>
      <div className="flex flex-col gap-2">
        <p className="font-semibold">{formattedCount}</p>
        <p className="text-xs font-normal">{description}</p>
      </div>
    </div>
  );
}
