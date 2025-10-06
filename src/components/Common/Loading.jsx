import React from 'react';

const Loading = ({ size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  return (
    <div className={`flex justify-center items-center ${className}`}>
  <div className={`animate-spin rounded-full border-2 border-border border-t-primary ${sizeClasses[size]}`}></div>
    </div>
  );
};

export default Loading;