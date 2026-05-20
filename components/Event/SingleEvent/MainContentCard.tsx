interface Props {
  children: React.ReactNode;
  title: string;
  className?: string;
  contentClassName?: string;
}

const MainContentCard = ({
  children,
  title,
  className,
  contentClassName,
}: Props) => {
  return (
    <div className={`w-full rounded-2xl bg-surface-Primary ${className}`}>
      <div className="text-content-Primary  text-lg pb-3 border-b border-[#dfdfdf] ">
        {title}
      </div>
      <div className={`divide-y divide-[#dfdfdf] ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
};

export default MainContentCard;
