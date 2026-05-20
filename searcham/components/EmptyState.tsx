import React from "react";

interface EmptyStateProps {
  message: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message }) => {
  return (
    <div className="col-span-full text-center py-12">
      <p className="text-gray-500">{message}</p>
    </div>
  );
};

export default EmptyState;
