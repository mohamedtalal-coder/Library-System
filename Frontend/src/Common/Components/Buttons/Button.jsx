import React, { useEffect, useMemo, useState } from "react";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  onClick,
  ...props
}) => {
  const [isBursting, setIsBursting] = useState(false);
  const baseStyles =
    "btn-animated inline-flex items-center cursor-pointer justify-center font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary: "bg-primary text-on-primary hover:opacity-90 shadow-sm",
    secondary:
      "bg-white border border-outline-variant text-secondary hover:bg-surface-container",
    ghost:
      "bg-transparent border border-outline-variant text-secondary hover:bg-surface-container p-2",
    link: "text-primary hover:underline p-0 h-auto",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
    icon: "rounded-lg", // For the square bookmark buttons
  };
  useEffect(() => {
    if (!isBursting) return;
    const timer = setTimeout(() => setIsBursting(false), 520);
    return () => clearTimeout(timer);
  }, [isBursting]);

  const handleClick = (event) => {
    setIsBursting(true);
    if (onClick) onClick(event);
  };

  const burstClass = useMemo(() => (isBursting ? "btn-burst" : ""), [isBursting]);

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${burstClass} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {icon && (
        <span className="material-symbols-outlined mr-2 text-[20px]">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
};

export default Button;
