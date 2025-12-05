import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon' | 'google';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className = '', 
  disabled,
  ...props 
}) => {
  
  const baseStyles = "relative font-bold transition-all duration-200 active:translate-y-[1px] flex items-center justify-center tracking-wide text-sm";
  
  const variants = {
    primary: "bg-[#1a1a1a] text-[#F2F0E9] hover:bg-[#333] shadow-md hover:shadow-lg rounded-sm px-6 py-4 uppercase border border-transparent",
    secondary: "bg-transparent border-2 border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#F2F0E9] rounded-sm px-6 py-3 uppercase",
    ghost: "bg-transparent text-[#1a1a1a]/60 hover:text-[#1a1a1a] hover:bg-[#000]/5 rounded-sm px-4 py-2 uppercase",
    icon: "bg-white hover:bg-[#fafafa] text-[#1a1a1a] border border-[#1a1a1a]/10 rounded-full p-3 shadow-sm",
    google: "bg-white text-[#1a1a1a] border border-[#1a1a1a]/20 hover:bg-gray-50 rounded-sm px-6 py-3 shadow-sm flex gap-3 normal-case font-medium"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className} ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <span className="animate-pulse">_processing...</span>
        </span>
      ) : children}
    </button>
  );
};