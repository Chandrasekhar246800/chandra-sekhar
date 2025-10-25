import * as React from "react";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export const Card: React.FC<CardProps> = ({ children, className = "", ...props }) => (
  <div
    {...props}
    className={`p-6 rounded-xl shadow-lg bg-gradient-to-br from-slate-900/80 to-purple-900/40 border border-purple-500/30 backdrop-blur-md text-white ${className}`}
  >
    {children}
  </div>
);
