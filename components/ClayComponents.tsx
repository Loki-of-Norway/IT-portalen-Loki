import React from 'react';
import { SHADOWS } from '../constants';

interface ClayCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const ClayCard: React.FC<ClayCardProps> = ({ children, className = '', style = {} }) => {
  return (
    <div
      className={`relative overflow-hidden rounded-[32px] bg-white/60 backdrop-blur-xl p-6 sm:p-8 text-[#332F3A] transition-all duration-500 hover:-translate-y-2 ${className}`}
      style={{
        boxShadow: SHADOWS.clayCard,
        ...style
      }}
    >
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
};

interface ClayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'icon';
}

export const ClayButton: React.FC<ClayButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  style = {}, 
  ...props 
}) => {
  let baseStyles = "inline-flex items-center justify-center font-bold tracking-wide transition-all duration-200 active:scale-[0.92] cursor-pointer ";
  let variantStyles = "";
  let shadowStyle = {};

  if (variant === 'primary') {
    baseStyles += "rounded-[20px] h-14 px-8 text-white ";
    variantStyles = "bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] hover:shadow-[0_20px_40px_-15px_rgba(124,58,237,0.5)]";
    shadowStyle = { boxShadow: SHADOWS.clayButton };
  } else if (variant === 'secondary') {
    baseStyles += "rounded-[20px] h-14 px-8 text-[#332F3A] bg-white ";
    variantStyles = "hover:bg-gray-50";
    shadowStyle = { boxShadow: SHADOWS.clayButton };
  } else if (variant === 'icon') {
    baseStyles += "rounded-full h-12 w-12 text-[#7C3AED] bg-white ";
    variantStyles = "hover:text-[#DB2777]";
    shadowStyle = { boxShadow: SHADOWS.clayButton };
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${className}`}
      style={{ ...shadowStyle, ...style }}
      {...props}
    >
      {children}
    </button>
  );
};

interface ClayInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const ClayInput: React.FC<ClayInputProps> = ({ className = '', style = {}, ...props }) => {
  return (
    <input
      className={`flex w-full rounded-2xl h-14 border-0 bg-[#EFEBF5] px-6 text-[#332F3A] text-lg placeholder-[#635F69] focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/20 focus:bg-white transition-all duration-200 ${className}`}
      style={{
        boxShadow: SHADOWS.clayPressed,
        ...style
      }}
      {...props}
    />
  );
};