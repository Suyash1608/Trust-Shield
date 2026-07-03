import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  glass = false,
  hover = false,
  className = '',
  onClick,
}) => {
  const baseClasses = 'rounded-2xl border transition-all duration-300 overflow-hidden';
  
  const glassClasses = glass 
    ? 'bg-white/70 backdrop-blur-md border-white/50 shadow-glass' 
    : 'bg-white border-gray-100 shadow-soft';

  const hoverClasses = hover 
    ? 'hover:-translate-y-1 hover:shadow-lg cursor-pointer' 
    : '';

  const Component = onClick ? motion.div : 'div';
  const motionProps = onClick ? { whileTap: { scale: 0.98 } } : {};

  return (
    <Component
      onClick={onClick}
      className={`${baseClasses} ${glassClasses} ${hoverClasses} ${className}`}
      {...motionProps}
    >
      {children}
    </Component>
  );
};

export const CardHeader = ({ title, subtitle, action, className = '' }) => (
  <div className={`px-6 py-5 border-b border-gray-100/50 flex justify-between items-center ${className}`}>
    <div>
      {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
      {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

export const CardBody = ({ children, className = '' }) => (
  <div className={`px-6 py-5 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`px-6 py-4 bg-gray-50/50 border-t border-gray-100/50 ${className}`}>
    {children}
  </div>
);
