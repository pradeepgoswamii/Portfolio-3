import React from "react";

const skills = [
  { name: "C++", icon: "cpp" },
  { name: "HTML5", icon: "html" },
  { name: "CSS3", icon: "css" },
  { name: "JavaScript", icon: "js" },
  { name: "React.js", icon: "react" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
];

const AboutSection = ({ theme, darkMode }) => {
  return (
    <section className="max-w-3xl mx-auto px-0 pt-2 pb-10">
      <h2 className={`text-lg ${theme.textMuted} font-semibold mb-2`}>
        About
      </h2>
      <h2 className={`text-3xl ${theme.textWhite} font-bold  mb-2`}>Me</h2>
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8  rounded-2xl p-6">
        <div className="shrink-0">
          <div
            className={`w-55 h-55 rounded-2xl overflow-hidden  ${
              darkMode ? "bg-amber-300" : "bg-sky-200"
            } flex items-center justify-center`}
          >
            <img
              src="https://res.cloudinary.com/dw87upoot/image/upload/v1763497871/Gemini_Generated_Image_2_Background_Removed_tkozqp.png"
              alt="Pradeep Goswami"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h1
            className={`text-3xl md:text-4xl font-bold ${theme.textWhite} mb-2`}
          >
            Pradeep Goswami
          </h1>
          <p className={`${theme.textMuted} text-base mb-4`}>
            Aspiring Full Stack Developer and Computer Science Engineering
            undergraduate. Knowledge of HTML, CSS, JavaScript, React.js and
            C++, with a focus on building responsive web applications, solving
            real-world problems and developing software solutions.
          </p>
          <p className={`${theme.textSubtle} text-sm mb-4`}>
            Bhopal, Madhya Pradesh, India ·{" "}
            <a
              href="tel:+919752075124"
              className={`hover:${theme.textWhite} transition-colors`}
            >
              +91 9752075124
            </a>
          </p>
          <div>
            <span className={`${theme.textMuted} text-sm font-semibold`}>
              Skills
            </span>
            <div className="flex flex-wrap gap-2 mt-2">
              {skills.map((skill) => (
                <img
                  key={skill.name}
                  src={`https://skillicons.dev/icons?i=${skill.icon}`}
                  alt={skill.name}
                  title={skill.name}
                  className={`w-7 h-7 rounded p-1 ${
                    darkMode ? "bg-neutral-800" : "bg-neutral-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
