import { useState, useMemo, type CSSProperties } from "react";
import { InnerPage } from "../components/InnerPage";
import { leaders } from "../data/leaders";

type FilterCategory =
  | "All Executives"
  | "Executive Committee"
  | "Society Chairs"
  | "Specialized Leads";

const CATEGORIES: FilterCategory[] = [
  "All Executives",
  "Executive Committee",
  "Society Chairs",
  "Specialized Leads",
];

function getLeaderCategory(
  role: string,
): Exclude<FilterCategory, "All Executives"> {
  const normalized = role.toLowerCase();
  if (
    normalized.includes("student branch") ||
    normalized.includes("secretary") ||
    normalized.includes("treasurer") ||
    normalized.includes("membership")
  ) {
    return "Executive Committee";
  }
  if (
    normalized.includes("cas ") ||
    normalized.includes("comsoc") ||
    normalized.includes("cis ") ||
    normalized.includes("computer society") ||
    normalized.includes("ias ") ||
    normalized.includes("ras ") ||
    normalized.includes("wie ")
  ) {
    return "Society Chairs";
  }
  return "Specialized Leads";
}

export function LeadershipPage() {
  const [activeTab, setActiveTab] = useState<FilterCategory>("All Executives");

  const filteredLeaders = useMemo(() => {
    if (activeTab === "All Executives") return leaders;
    return leaders.filter(
      (leader) => getLeaderCategory(leader.role) === activeTab,
    );
  }, [activeTab]);

  return (
    <InnerPage title="Leadership">
      {/* Centered Header Section */}
      <div className="mx-auto mb-8 max-w-[760px] text-center">
        <span className="mb-3 inline-block rounded-full bg-[#e6f2f8] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[1.2px] text-[#00629b]">
          Our Leadership
        </span>
        <h2 className="mb-3 text-[26px] font-extrabold tracking-tight text-[#002b49] sm:text-[34px]">
          Meet the Executive Committee
        </h2>
        <p className="text-[15px] leading-[1.65] text-[#526975] sm:text-[17px]">
          IEEE OAU is guided by an elected Executive Committee and society
          leadership teams responsible for programs, operations, and community
          engagement.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div
        className="mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        role="tablist"
        aria-label="Filter leadership by role category"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeTab === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(category)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[12px] font-semibold transition-all duration-200 sm:px-5 sm:text-[13px] ${
                isActive
                  ? "bg-[#00629b] text-white shadow-[0_6px_16px_rgba(0,98,155,0.28)]"
                  : "border border-slate-200 bg-white text-[#526975] hover:border-[#00629b]/40 hover:text-[#002b49]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Leaders Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {filteredLeaders.map((leader, idx) => (
          <div
            key={`${leader.name}-${leader.index}`}
            className="leader-card group relative flex flex-col items-center rounded-2xl border border-slate-200/80 border-b-[3px] border-b-[#00629b] bg-white px-5 py-10 text-center shadow-[0_10px_30px_rgba(0,43,73,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-b-[#00a0d2] hover:shadow-[0_18px_40px_rgba(0,43,73,0.14)]"
            style={
              {
                opacity: 1,
                animation:
                  "leaderReveal 600ms cubic-bezier(.22,1,.36,1) forwards",
                animationDelay: `${idx * 50}ms`,
              } as CSSProperties
            }
          >
            {/* Circular Portrait + Verified Badge */}
            <div className="relative mb-5">
              <div className="h-[132px] w-[132px] overflow-hidden rounded-full border-[3px] border-[#00629b] bg-slate-100 p-1 shadow-[0_6px_18px_rgba(0,98,155,0.16)] transition-colors duration-300 group-hover:border-[#00a0d2]">
                <img
                  src={leader.image}
                  alt={leader.name}
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Verified Check Badge */}
              <span
                className="absolute right-1 bottom-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#00629b] text-white shadow-sm transition-colors duration-300 group-hover:bg-[#00a0d2]"
                aria-hidden="true"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 5.29a1 1 0 010 1.42l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.42l2.543 2.544 6.543-6.544a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </div>

            {/* Role Pill */}
            <span className="mb-2 inline-block rounded-full bg-[#e6f2f8] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.7px] text-[#00629b] transition-colors duration-300 group-hover:bg-[#00629b] group-hover:text-white">
              {leader.role}
            </span>

            {/* Leader Name */}
            <h3 className="mb-4 text-[16px] font-bold leading-[1.3] text-[#002b49] sm:text-[17px]">
              {leader.name}
            </h3>

            {/* Social / Contact Icons */}
            <div className="mt-auto flex items-center justify-center gap-3 text-[#475569]">
              <a
                href={leader.socials?.linkedin || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name} LinkedIn`}
                className="flex h-7 w-7 items-center justify-center rounded bg-slate-100 text-[#002b49] transition-colors duration-200 hover:bg-[#00629b] hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
              </a>
              <a
                href={
                  leader.socials?.email
                    ? `mailto:${leader.socials?.email}`
                    : "#"
                }
                aria-label={`Email ${leader.name}`}
                className="flex h-7 w-7 items-center justify-center rounded bg-slate-100 text-[#002b49] transition-colors duration-200 hover:bg-[#00629b] hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4M20 8L12 13L4 8V6L12 11L20 6V8Z" />
                </svg>
              </a>
              <a
                href={leader.socials?.x || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name} X`}
                className="flex h-7 w-7 items-center justify-center rounded bg-slate-100 text-[#002b49] transition-colors duration-200 hover:bg-[#00629b] hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </InnerPage>
  );
}
