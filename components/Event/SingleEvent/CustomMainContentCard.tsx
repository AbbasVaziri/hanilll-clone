interface Props {
  children: React.ReactNode;
  title?: string;
  className?: string;
  contentClassName?: string;
}

const CustomMainContentCard = ({
  children,
  className,
  contentClassName,
}: Props) => {
  return (
    <div className={`w-full rounded-2xl bg-surface-Primary ${className}`}>
      <div className={`divide-y divide-[#dfdfdf] ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
};

export default CustomMainContentCard;
