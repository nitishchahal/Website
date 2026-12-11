import React from "react";

const MapSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Map Container */}
        <div className="w-full h-[450px] rounded-2xl overflow-hidden shadow-xl">

          <iframe
            title="Swap Infotech Location"
            src="https://www.google.com/maps?q=Atulya+IT+Park+Indore+MP+452014&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
          />

        </div>

      </div>
    </section>
  );
};

export default MapSection;
