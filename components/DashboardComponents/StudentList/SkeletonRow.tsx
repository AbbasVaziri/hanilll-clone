const SkeletonRow = () => (
  <div className="flex items-center p-4 border-b border-border-Secondary last:border-b-0 animate-pulse">
    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-300" />
    <div className="ml-4 flex-grow">
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2" />
      <div className="h-3 bg-gray-200 rounded w-1/2" />
    </div>
  </div>
);

export default SkeletonRow;
