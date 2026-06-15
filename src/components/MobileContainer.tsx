import React from "react";

interface Props {
  children: React.ReactNode;
}

const MobileContainer = ({ children }: Props) => {
  return (
    <div
      className="
        min-h-screen
        bg-[#111827]
        sm:bg-radial
        sm:from-[#1F2937]
        sm:to-[#111827]
        flex
        justify-center
        items-center
        p-0
        sm:p-6
      "
    >
      <div
        className="
          w-full
          max-w-[375px]
          min-h-screen
          sm:min-h-[812px]
          sm:max-h-[812px]
          bg-[#F7F8F9]
          sm:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]
          sm:rounded-[40px]
          sm:border-[10px]
          sm:border-[#1E293B]
          flex
          flex-col
          overflow-y-auto
          scrollbar-thin
          relative
        "
      >
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-h-0">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MobileContainer;