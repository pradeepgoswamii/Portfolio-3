import React from "react";
import {
  ArrowUpRight,
  Coffee,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

const AVATAR =
  "https://res.cloudinary.com/dw87upoot/image/upload/v1763497871/Gemini_Generated_Image_2_Background_Removed_tkozqp.png";

const socials = [
  {
    name: "LinkedIn",
    handle: "pradeep-goswami",
    desc: "B.Tech CSE student · Aspiring Full Stack Developer",
    stat: "Connect",
    href: "https://www.linkedin.com/in/pradeep-goswami-b54877338/",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    handle: "@pradeepgoswamii",
    desc: "Projects, experiments and open-source work",
    stat: "Follow",
    href: "https://github.com/pradeepgoswamii",
    icon: Github,
  },
  {
    name: "Email",
    handle: "pradeeppvv09@gmail.com",
    desc: "Open to conversations about building things",
    stat: "Say hi",
    href: "mailto:pradeeppvv09@gmail.com",
    icon: Mail,
  },
];

const indexLinks = [
  ["Index", "#hero"],
  ["Hero", "#hero"],
  ["Skills", "#skills"],
  ["Experience", "#work"],
  ["Projects", "#projects"],
  ["Open Source", "#open-source"],
  ["Highlights", "#highlights"],
];

const Badge = ({ children, theme, darkMode }) => (
  <span
    className={`${
      darkMode
        ? "bg-white/10 text-white border-white/20"
        : "bg-black/5 text-black border-black/10"
    } text-sm font-bold border border-dashed rounded-md px-2 py-1 inline-flex items-center mx-1 my-1`}
  >
    {children}
  </span>
);

export const SideIndex = ({ theme }) => (
  <nav
    className="pointer-events-none fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 min-[1440px]:block"
    aria-label="Page sections"
  >
    <div className="pointer-events-auto flex flex-col gap-2">
      {indexLinks.map(([label, href], i) => (
        <a
          key={`${label}-${i}`}
          href={href}
          className={`text-xs ${theme.textSubtle} hover:${theme.textWhite} transition-colors`}
        >
          {label}
        </a>
      ))}
    </div>
  </nav>
);

export const HeroSection = ({ theme, darkMode }) => (
  <section id="hero" className="mx-auto w-full max-w-3xl px-4 md:px-0">
    <div className="relative overflow-hidden rounded-2xl border border-neutral-800">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/windmill.webp')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/65" aria-hidden="true" />

      <div className="relative z-10 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-400">
          <span className="rounded-full border border-neutral-700 bg-black/40 px-3 py-1">
            psst, click me!
          </span>
          <span className="rounded-full border border-neutral-700 bg-black/40 px-3 py-1">
            Offline
          </span>
          <span className="rounded-full border border-neutral-700 bg-black/40 px-3 py-1">
            0h 0m coded today
          </span>
        </div>

        <h1 className="pt-8 text-3xl leading-[1.15] font-bold tracking-tight sm:text-4xl md:text-5xl text-white">
          <span className="block">
            Hi, I'm <span className="underline decoration-2 underline-offset-4">Pradeep</span>
          </span>
          <span className="block text-neutral-400">
            An Aspiring Full Stack Developer.
          </span>
        </h1>

        <p className="text-base leading-8 text-neutral-300 py-4 max-w-2xl">
          I build responsive web applications that solve real problems.
          Knowledge of{" "}
          <Badge theme={theme} darkMode={darkMode}>HTML5</Badge>
          <Badge theme={theme} darkMode={darkMode}>CSS3</Badge>
          <Badge theme={theme} darkMode={darkMode}>JavaScript</Badge> and{" "}
          <Badge theme={theme} darkMode={darkMode}>React.js</Badge>, with a
          foundation in Data Structures & Algorithms, Object-Oriented
          Programming and Operating Systems.
        </p>

        <div className="flex flex-wrap gap-3 mt-4">
          <a
            href="/Pradeep_Goswami_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-neutral-900 text-sm text-white hover:bg-neutral-800 transition-colors border border-neutral-700"
          >
            <FileText size={16} /> Resume / CV
          </a>
          <a
            href="mailto:pradeeppvv09@gmail.com"
            className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-neutral-100 text-sm text-black hover:bg-neutral-200 transition-colors"
          >
            <Send size={16} /> Get in touch
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.name}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-xl border border-neutral-800 bg-black/40 p-4 hover:border-neutral-600 transition-colors"
              >
                <span className="mt-0.5 text-neutral-300 group-hover:text-white">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-white">
                    {s.handle}
                  </span>
                  <span className="block text-xs text-neutral-400 leading-snug mt-1">
                    {s.desc}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-neutral-500 group-hover:text-neutral-300">
                    {s.stat} <ArrowUpRight size={10} />
                  </span>
                </span>
              </a>
            );
          })}
        </div>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-black/40 px-3 py-1.5 text-xs text-neutral-400">
          <Sparkles size={12} className="text-emerald-400" />
          <span className="font-semibold text-neutral-300">Current Focus</span>
          <span className="text-neutral-500">·</span>
          <span>Bro Said He Knows a Spot</span>
        </div>
      </div>

      <img
        src={AVATAR}
        alt="Pradeep Goswami"
        className="absolute -bottom-8 left-6 z-20 h-20 w-20 rounded-full border-4 border-[#100e0e] object-cover"
      />
    </div>
  </section>
);

export const QuoteSection = ({ theme }) => (
  <section id="quotes" className="flex flex-col items-center justify-center py-10">
    <h2 className="text-center text-md font-mono font-medium tracking-tighter italic text-neutral-400 max-w-2xl">
      "If you never want to be criticized, don't do anything new."
    </h2>
    <p className="mt-2 text-xs text-neutral-600">~ Jeff Bezos</p>
  </section>
);

export const HighlightsSection = ({ theme }) => (
  <section id="highlights" className="mx-auto mt-15 w-full max-w-3xl px-4 md:px-0">
    <p className={`text-sm ${theme.textSubtle} mb-1`}>Highlights</p>
    <h2 className={`text-3xl font-bold ${theme.textWhite} mb-6`}>Shenanigans</h2>
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-400">
            Academic Journey
          </p>
          <h3 className="mt-1 text-xl font-bold text-white">
            B.Tech · Computer Science Engineering
          </h3>
          <p className="mt-1 text-sm text-neutral-400">
            Oriental Institute of Science & Technology
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-400">
          5th Semester · 2028
        </span>
      </div>
      <p className="mt-5 text-sm text-neutral-400 border-l border-neutral-700 pl-4">
        CGPA 7.5 · Data Structures & Algorithms · Object-Oriented Programming ·
        Operating Systems
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500">
        <a
          href="mailto:pradeeppvv09@gmail.com"
          className="inline-flex items-center gap-2 hover:text-neutral-300"
        >
          <Mail size={12} /> Get in touch
        </a>
        <a
          href="tel:+919752075124"
          className="inline-flex items-center gap-2 hover:text-neutral-300"
        >
          <Phone size={12} /> +91 9752075124
        </a>
        <a
          href="https://github.com/pradeepgoswamii"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:text-neutral-300"
        >
          <Github size={12} /> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/pradeep-goswami-b54877338/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:text-neutral-300"
        >
          <Linkedin size={12} /> LinkedIn
        </a>
      </div>
    </div>
  </section>
);

export const GuestbookSection = ({ theme }) => (
  <section id="comments" className="mt-15 mx-auto w-full max-w-3xl scroll-mt-24 px-4 md:px-0">
    <p className={`text-sm ${theme.textSubtle} mb-1`}>Guestbook</p>
    <h2 className={`text-3xl font-bold ${theme.textWhite} mb-6`}>
      Leave a message
    </h2>
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-8 text-center">
      <p className="text-sm text-neutral-400">
        Sign in to leave a comment on my guestbook!
      </p>
      <button
        type="button"
        className="mt-5 inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-100 px-4 py-2 text-sm font-medium text-black"
      >
        <span className="font-bold">G</span> Sign in with Google
      </button>
    </div>
  </section>
);

export const BottomBar = ({ theme }) => (
  <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-4 border-t border-neutral-800 pt-8 text-xs text-neutral-500 px-4 md:px-0">
    <a href="mailto:pradeeppvv09@gmail.com" className="hover:text-neutral-300">
      Book a call
    </a>
    <span>·</span>
    <span>some cool friends i am lucky to know</span>
    <span>·</span>
    <a href="/Pradeep_Goswami_Resume.pdf" className="hover:text-neutral-300">
      Resume
    </a>
    <span>·</span>
    <span className="inline-flex items-center gap-1">
      <Coffee size={12} /> Buy me a coffee
    </span>
  </div>
);
