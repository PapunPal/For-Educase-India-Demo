import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        w-full
        h-[48px]
        rounded-md
        font-medium
        text-[15px]
        transition-all
        cursor-pointer
        ${
          disabled
            ? "bg-[#CBCBCB] text-white cursor-not-allowed"
            : variant === "primary"
            ? "bg-[#6C25FF] text-white active:bg-[#5b1ee0] cursor-pointer"
            : "bg-[#ECE8FD] text-[#1D2226] active:bg-[#e0d9fc] cursor-pointer"
        }
      `}
    >
      {children}
    </button>
  );
};

export default Button;