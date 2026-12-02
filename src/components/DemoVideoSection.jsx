import React from "react";

const DemoVideoSection = ({ theme }) => {
  return (
    <section className="space-y-6">
      <div>
        <p className={`text-sm ${theme.textSubtle} mb-1`}>Showcase</p>
        <h2 className={`text-3xl font-bold ${theme.textWhite}`}>Demo</h2>
      </div>

      <div
        className={`overflow-hidden rounded-2xl border ${theme.cardBorder} ${theme.cardBg}`}
      >
        <video
          className="w-full aspect-video object-cover bg-black"
          controls
          playsInline
          preload="auto"
          poster="/demo-poster.png"
        >
          <source src="/demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <p className={`text-xs ${theme.textSubtle}`}>
        A short screen recording of the portfolio experience.
      </p>
    </section>
  );
};

export default DemoVideoSection;
