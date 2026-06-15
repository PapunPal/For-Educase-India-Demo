import React from "react";

interface InputFieldProps {
  label: string;
  required?: boolean;
  type?: string;
  value: string;
  placeholder?: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputField = ({
  label,
  required = false,
  type = "text",
  value,
  placeholder,
  error,
  onChange,
}: InputFieldProps) => {
  return (
    <div className="w-full">
      <div className="relative">
        <label
          className="
            absolute
            -top-2.5
            left-3.5
            bg-[#F7F8F9]
            px-1.5
            text-xs
            text-[#6C25FF]
            font-medium
            pointer-events-none
            z-10
          "
        >
          {label}
          {required && <span className="text-[#FF5A5A] ml-0.5">*</span>}
        </label>

        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          className="
            w-full
            h-[54px]
            px-4
            bg-transparent
            border
            border-[#CBCBCB]
            focus:border-[#6C25FF]
            rounded-md
            outline-none
            text-sm
            text-[#1D2226]
            transition-colors
            placeholder-[#74777B]/50
          "
        />
      </div>

      {error && (
        <p className="text-red-500 text-xs mt-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default InputField;