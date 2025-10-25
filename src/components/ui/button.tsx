import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "default";
}

export const Button: React.FC<ButtonProps> = ({ children, variant = "default", className = "", ...props }) => {
  const base = "px-4 py-2 rounded transition-colors";
  const outline = "border border-purple-500/50 text-purple-300 bg-transparent hover:bg-purple-500/20 hover:border-purple-400";
  const defaultStyle = "bg-blue-600 text-white hover:bg-blue-700";
  const style = variant === "outline" ? outline : defaultStyle;
  return (
    <button {...props} className={`${base} ${style} ${className}`}>
      {children}
    </button>
  );
};
