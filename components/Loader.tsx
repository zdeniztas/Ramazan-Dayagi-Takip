import React from 'react';

const Loader: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-gray-800/50 rounded-lg">
      <div className="w-12 h-12 border-4 border-t-teal-400 border-gray-600 rounded-full animate-spin"></div>
      <p className="mt-4 text-lg text-gray-300 font-semibold">{message}</p>
    </div>
  );
};

export default Loader;
