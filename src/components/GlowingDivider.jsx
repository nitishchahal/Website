import React from "react";

const GlowingDivider = () => {
  return (
    <div className="relative w-full h-[6px] overflow-hidden">
      
      {/* Base line */}
      <div className="absolute inset-0 bg-[#6b31ef]/40"></div>

      {/* Glow layer */}
      <div className="absolute inset-0 bg-[#6b31ef]/40 blur-md"></div>

    </div>
  );
};

export default GlowingDivider;