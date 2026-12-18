import { Link } from "react-router-dom";

const distinctions = [
  {
    title: "Technical Training & Workshops",
    items: [
      "Embedded systems training",
      "Robotics and automation workshops",
      "Circuit design sessions",
      "Programming bootcamps",
      "Industry-relevant masterclasses",
    ],
    closing: "All sessions are designed to be practical and project-based.",
  },
  {
    title: "Hackathons & Engineering Competitions",
    items: [
      "Embedded Systems Hackathon (SPAC)",
      "Hardware-based innovation challenges",
      "Technical problem-solving competitions",
    ],
    closing:
      "Participants build working prototypes under time and performance constraints.",
  },
  {
    title: "STEM Outreach & Community Impact",
    items: [
      "Secondary schools",
      "Underserved student communities",
      "Pre-university science students",
    ],
    closing:
      "We are committed to increasing early interest in engineering and technology.",
  },
];

export function HomePage() {
  return (
    <main>
      <section
        className="bg-[linear-gradient(90deg,rgba(0,43,73,.96)_0%,rgba(0,43,73,.86)_58%,rgba(0,98,155,.55)_100%),repeating-linear-gradient(135deg,#0b3a5a_0_18px,#0f4c70_18px_36px)] text-white"
        id="about"
      >
        <div className="mx-auto flex min-h-[440px] max-w-[1120px] flex-col justify-center px-6 py-12 sm:min-h-[510px] sm:w-[calc(100%-48px)] sm:px-0 sm:py-[72px]">
          <h1 className="mb-5 max-w-[820px] text-[34px] leading-[1.12] font-bold text-white sm:text-[52px] sm:leading-[1.08]">
            Engineering Excellence Through Structured Student Leadership
          </h1>
          <h2 className="mb-4 max-w-[780px] text-[18px] leading-[1.35] font-bold text-[#d9edf7] sm:text-[23px]">
            IEEE OAU Student Branch is the official IEEE student community at
            Obafemi Awolowo University.
          </h2>
          <p className="max-w-[760px] text-[15px] leading-[1.65] text-[#eef7fb] sm:text-[17px]">
            We provide structured technical engagement through specialized
            societies, professional development programs, engineering
            competitions, and STEM outreach initiatives that extend beyond
            classroom learning.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              className="inline-flex min-h-[42px] w-full items-center justify-center rounded-[3px] bg-[#00629b] px-[18px] py-[10px] text-[14px] font-bold text-white transition-colors hover:bg-[#004d79] sm:w-auto"
              to="/get-involved"
            >
              Join IEEEOAU
            </Link>
            <Link
              className="inline-flex min-h-[42px] w-full items-center justify-center rounded-[3px] bg-white px-[18px] py-[10px] text-[14px] font-bold text-[#00629b] sm:w-auto"
              to="/events"
            >
              Explore Our Programs
            </Link>
          </div>
        <img src="../assets/leaders/aa.jpeg" alt="Executive Committee" />

        </div>
      </section>
      <section className="bg-[#f3f7f9] px-0 py-14 sm:py-[82px]" id="programs">
        <div className="mx-auto w-[calc(100%-28px)] max-w-[1120px] sm:w-[calc(100%-32px)]">
          <h2 className="mb-4 text-[32px] leading-[1.15] font-bold tracking-tight text-[#002b49] sm:text-[42px]">
            What Makes IEEE OAU Distinct
          </h2>
          <p className="mb-9 max-w-[850px] text-[18px] leading-[1.45] text-[#36515f] sm:text-[22px]">
            At IEEE OAU, technical development is intentionally structured to
            complement academic engineering education.
          </p>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {distinctions.map((item, index) => (
              <article
                className="border-t-4 border-[#00a0d2] bg-white p-7 shadow-[0_4px_18px_rgba(0,43,73,.08)]"
                key={item.title}
              >
                <span className="mb-4 block text-[13px] font-extrabold tracking-[1px] text-[#00a0d2]">
                  0{index + 1}
                </span>
                <h3 className="mb-[18px] min-h-0 text-[21px] leading-[1.25] text-[#002b49] lg:min-h-[54px]">
                  {item.title}
                </h3>
                <ul className="mb-[18px] list-disc pl-[18px] leading-[1.65] text-[#526975]">
                  {item.items.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <p className="leading-[1.55] text-[#526975]">{item.closing}</p>
              </article>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <article>
              <span className="mb-4 block text-[13px] font-extrabold tracking-[1px] text-[#00a0d2]">
                04
              </span>
              <h3>Industry &amp; Corporate Engagement</h3>
              <p>
                We partner with engineering firms, tech startups, research
                institutions, and corporate sponsors through internship
                pipelines, industry-led sessions, and technical sponsorships.
              </p>
            </article>
            <article>
              <span className="mb-4 block text-[13px] font-extrabold tracking-[1px] text-[#00a0d2]">
                05
              </span>
              <h3>Societies Overview</h3>
              <p>
                IEEE OAU’s technical activities are driven by four specialized
                societies:
              </p>
              <ul>
                <li>Robotics and Automation Society (RAS)</li>
                <li>Circuits and Systems Society (CAS)</li>
                <li>IEEE Computer Society</li>
                <li>Industry Applications Society (IAS)</li>
              </ul>
            </article>
          </div>
          <Link
            className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-[3px] bg-[#00629b] px-[18px] py-[10px] text-[14px] font-bold text-white hover:bg-[#004d79]"
            to="/societies"
          >
            Explore Societies
          </Link>
        </div>
      </section>
    </main>
  );
}
