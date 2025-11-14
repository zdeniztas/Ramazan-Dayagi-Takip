
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-gray-800 border border-gray-700 rounded-2xl shadow-lg p-6 backdrop-blur-sm bg-opacity-70 ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{ title: string; subtitle?: string; icon: React.ReactNode; }> = ({ title, subtitle, icon }) => (
    <div className="flex items-start gap-4 mb-4">
        <div className="bg-gray-700 p-3 rounded-lg text-teal-400">
            {icon}
        </div>
        <div>
            <h2 className="text-2xl font-bold text-white">{title}</h2>
            {subtitle && <p className="text-gray-400">{subtitle}</p>}
        </div>
    </div>
);


export default Card;
