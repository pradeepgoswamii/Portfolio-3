import React from "react";
import { FileText, Send, MapPin, Clock, Code } from "lucide-react";

import { stats } from "../data/portfolioData";

const Header = ({ theme, darkMode, time, gitValue }) => {
  return (
    <header className="relative mt-14 overflow-hidden rounded-2xl">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/windmill.webp')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div className="relative z-10 space-y-8 p-6">
        <div className="flex items-start justify-between">
        <div className="space-y-8">
          {/* Avatar + Status */}
          <div className="relative inline-block">
            <div
              className={`h-24 w-24 ${darkMode ? "bg-amber-300" : "bg-sky-200"} rounded-full flex items-center justify-center overflow-hidden relative group cursor-pointer`}
            >
              <img
                src="https://res.cloudinary.com/dw87upoot/image/upload/v1763497871/Gemini_Generated_Image_2_Background_Removed_tkozqp.png"
                alt="Pradeep Goswami"
                className="w-24 h-24 object-cover relative z-10"
              />
            </div>
          </div>

          {/* Name and Title */}
          <h1
            className={`text-4xl sm:text-5xl font-bold tracking-tight leading-[1.15]`}
          >
            <span
              className={`block ${darkMode ? "text-white" : "text-neutral-900"}`}
            >
              Hi, I'm Pradeep{" "}
              <span
                className={darkMode ? "text-neutral-500" : "text-neutral-400"}
              >
                —
              </span>
            </span>
            <span
              className={`block ${darkMode ? "text-neutral-500" : "text-neutral-400"}`}
            >
              An Aspiring Full Stack Developer.
            </span>
          </h1>

          <p className={`text-lg ${theme.textMuted} leading-8 sm:leading-relaxed text-gray-400 py-2 px-1`}>
            Aspiring Full Stack Developer and Computer Science Engineering
            undergraduate with knowledge of{" "}
            <span className={`${darkMode ? "bg-white/15 text-white border-white/45" : "bg-black/10 text-black border-black/40"} text-sm font-bold border-2 border-dashed rounded-md px-2 py-1 inline-flex items-center gap-2 mx-1 my-1`}>HTML5</span>,{" "}
            <span className={`${darkMode ? "bg-white/15 text-white border-white/45" : "bg-black/10 text-black border-black/40"} text-sm font-bold border-2 border-dashed rounded-md px-2 py-1 inline-flex items-center gap-2 mx-1 my-1`}>CSS3</span>,{" "}
            <span className={`${darkMode ? "bg-white/15 text-white border-white/45" : "bg-black/10 text-black border-black/40"} text-sm font-bold border-2 border-dashed rounded-md px-2 py-1 inline-flex items-center gap-2 mx-1 my-1`}>JavaScript</span> and{" "}
            <span className={`${darkMode ? "bg-white/15 text-white border-white/45" : "bg-black/10 text-black border-black/40"} text-sm font-bold border-2 border-dashed rounded-md px-2 py-1 inline-flex items-center gap-2 mx-1 my-1`}>React.js</span>.
            Familiar with Data Structures & Algorithms, Object-Oriented
            Programming and Operating Systems. Interested in building
            responsive web applications and solving real-world problems.
          </p>
        </div>
      </div>

      {/* Add buttons below the hero header */}
      <div className="flex gap-4 mt-6">
        <a
          href="/Pradeep_Goswami_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-neutral-900 text-sm text-white hover:bg-neutral-800 transition-all duration-300 border border-neutral-700"
        >
          <FileText size={16} /> Resume / CV
        </a>
        <a
          href="mailto:pradeeppvv09@gmail.com"
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-neutral-100 text-sm text-black hover:bg-neutral-200 transition-all duration-300 border border-neutral-300"
        >
          <Send size={16} /> Get in touch
        </a>
      </div>

      <div className="mt-8 flex gap-2 opacity-60 font-bold">
        

        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary flex items-center gap-2"
          data-state="closed"
          data-slot="tooltip-trigger"
          href="https://www.linkedin.com/in/pradeep-goswami-b54877338/"
        >
          <span className="size-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 256 256"
            >
              <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z"></path>
            </svg>
          </span>
        </a>

        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary flex items-center gap-2"
          data-state="closed"
          data-slot="tooltip-trigger"
          href="https://github.com/pradeepgoswamii"
        >
          <span className="size-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 256 256"
            >
              <path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z"></path>
            </svg>
          </span>
        </a>

        

        

        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary flex items-center gap-2"
          data-state="closed"
          data-slot="tooltip-trigger"
          href="mailto:pradeeppvv09@gmail.com"
        >
          <span className="size-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 256 256"
            >
              <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"></path>
            </svg>
          </span>
        </a>
      </div>

      {/* STATS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat, idx) => {
          const StatIcon = stat.icon;
          const valueToShow =
            stat.label === "GitHub Commits"
              ? (gitValue ?? stat.value)
              : stat.value;
          return (
            <div
              key={stat.label}
              className={`${theme.cardBg} border ${theme.cardBorder} rounded-xl p-4 hover:${theme.cardHoverBg} hover:${theme.cardHoverBorder} transition-all duration-300 group cursor-default`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <StatIcon
                size={18}
                className={`${darkMode ? "text-white/70" : "text-neutral-600"} mb-2 transition-transform duration-300`}
              />
              <div className={`text-2xl font-bold ${theme.textWhite} mb-1`}>
                {valueToShow}
              </div>
              <div className={`text-xs ${theme.textSubtle}`}>{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* STATUS WIDGETS (Bento Row) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Location */}
        <div
          className={`col-span-1 ${theme.bentoBg} border ${theme.cardBorder} rounded-xl p-4 flex flex-col justify-between transition-all duration-300 group`}
        >
          <MapPin
            size={18}
            className={`${theme.textSubtle} transition-colors`}
          />
          <span
            className={`text-sm font-medium ${theme.bentoText} transition-colors`}
          >
            Bhopal, Madhya Pradesh, India
          </span>
        </div>

        {/* Time */}
        <div
          className={`col-span-1 ${theme.bentoBg} border ${theme.cardBorder} rounded-xl p-4 flex flex-col justify-between transition-all duration-300 group`}
        >
          <Clock
            size={18}
            className={`${theme.textSubtle} transition-colors`}
          />
          <span
            className={`text-sm font-medium ${theme.bentoText} transition-colors font-mono`}
          >
            {time.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}{" "}
            IST
          </span>
        </div>

        {/* Status / Activity */}
        <div
          className={`col-span-2 ${theme.bentoBg} border ${theme.cardBorder} rounded-xl p-4 flex items-center justify-between gap-4 transition-all duration-300 group cursor-default`}
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute -inset-1 bg-green-500/20 rounded-full animate-pulse"></div>
              <div className="h-2 w-2 bg-green-500 rounded-full relative z-10 transition-transform"></div>
            </div>
            <div className="flex flex-col">
              <span
                className={`text-xs ${theme.textSubtle} font-medium uppercase tracking-wider`}
              >
                Current Focus
              </span>
              <span
                className={`text-sm font-medium ${theme.textWhite} transition-colors`}
              >
                Bro Said He Knows a Spot
              </span>
            </div>
          </div>
          <Code size={18} className="text-neutral-600 transition-colors" />
        </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
