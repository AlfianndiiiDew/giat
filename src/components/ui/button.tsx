import React from "react";
import { FiSend } from "react-icons/fi";

// Kita gabungkan props Button standar HTML dengan props custom kita
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  variant?: "primary" | "secondary" | "outline";
  icon?: React.ReactNode;
  href?: string;
  target?: string; 
}

const baseStyle = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ease-in-out active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100";

const variants: Record<string, string> = {
  primary: "bg-red-700 text-white shadow-[5px_5px_15px_rgba(220,38,38,0.4),_-5px_-5px_15px_rgba(255,255,255,0.1)] hover:shadow-[2px_2px_8px_rgba(220,38,38,0.5),_-2px_-2px_8px_rgba(255,255,255,0.2)] hover:brightness-110 border border-transparent",
  secondary: "bg-gray-100 text-gray-600 shadow-[-5px_-5px_10px_rgba(255,255,255,0.8),_5px_5px_10px_rgba(0,0,0,0.05)] hover:shadow-[inset_-2px_-2px_5px_rgba(255,255,255,1),inset_2px_2px_4px_rgba(0,0,0,0.05)] hover:text-red-600 border border-transparent",
  outline: "bg-transparent border-2 border-gray-300 text-gray-500 hover:border-red-500 hover:text-red-500 hover:bg-red-50 shadow-none",
};

const Button: React.FC<ButtonProps> = ({ 
  text, 
  variant = "primary", 
  icon, 
  href, 
  className = "", 
  ...props 
}) => {
  const finalClass = `${baseStyle} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <a 
        href={href} 
        className={finalClass}
        {...(props as any)} 
      >
        {icon ?? <FiSend />}
        <span>{text}</span>
      </a>
    );
  }

  return (
    <button className={finalClass} {...props}>
      {icon ?? <FiSend />}
      <span>{text}</span>
    </button>
  );
};

export default Button;