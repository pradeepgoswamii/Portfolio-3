import { useEffect, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import useGithubCommits from "../hooks/useGithubCommits";

const GitContributionMap = ({ theme, darkMode }) => {
  const { gitValue } = useGithubCommits();
  const [calendarTotal, setCalendarTotal] = useState(null);

  useEffect(() => {
    fetch(
      "https://github-contributions-api.jogruber.de/v4/pradeepgoswamii?y=last",
      { cache: "no-store" }
    )
      .then((response) => response.json())
      .then((data) => {
        if (typeof data?.total?.lastYear === "number") {
          setCalendarTotal(data.total.lastYear);
        } else if (Array.isArray(data?.contributions)) {
          setCalendarTotal(
            data.contributions.reduce((sum, day) => sum + (day?.count || 0), 0)
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section
      className="max-w-7xl mx-auto px-4 py-16"
      aria-labelledby="github-activity-heading"
    >
      <p
        className={`${theme.textSubtle} text-sm font-medium mb-3 ml-1 uppercase tracking-wider`}
        aria-label="Featured Section"
      >
        Featured
      </p>

      <article
        className={`${theme.cardBg} backdrop-blur-md rounded-2xl p-6 md:p-10 ${theme.cardBorder} border shadow-2xl`}
        aria-label="GitHub Activity Card"
      >
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div className="space-y-1">
            <h2
              id="github-activity-heading"
              className={`text-4xl font-bold ${theme.textWhite} tracking-tight`}
            >
              GitHub Activity
            </h2>
            <p className={`${theme.textMuted} text-lg`}>
              Total:{" "}
              <span
                className="text-emerald-400 font-mono font-semibold"
                aria-label="Total GitHub Contributions"
              >
                {gitValue || calendarTotal || "—"}
              </span>{" "}
              contributions
            </p>
          </div>
        </header>

        {/* GitHub Calendar Container */}
        <div className="flex justify-center items-center overflow-hidden w-full pt-4">
          <div className="overflow-x-auto w-full flex justify-center custom-scrollbar">
            <GitHubCalendar
              username="pradeepgoswamii"
              colorScheme={darkMode ? "dark" : "light"}
              blockSize={7}
              blockMargin={4}
              fontSize={14}
              aria-label="GitHub Contribution Calendar"
            />
          </div>
        </div>
      </article>
    </section>
  );
};

export default GitContributionMap;
