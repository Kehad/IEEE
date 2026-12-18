import { InnerPage } from "../components/InnerPage";

export function AboutPage() {
  return (
    <InnerPage title="Who We Are">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr]">
        <article>
          <p className="max-w-[820px] text-[17px] leading-[1.65] text-[#526975] sm:text-[20px]">
            IEEE OAU Student Branch is the official student representation of
            IEEE at Obafemi Awolowo University. We operate as a structured
            student-led organization aligned with IEEE’s global mission of
            advancing technology for humanity.
          </p>
          <h2>Mission</h2>
          <p>
            To foster technical excellence, innovation, and leadership among
            students through structured hands-on learning, industry
            collaboration, and impactful STEM outreach initiatives.
          </p>
          <h2>Vision</h2>
          <p>
            To become a leading student technical community in Africa producing
            globally competitive engineers, researchers, and technology leaders.
          </p>
        </article>
        <aside className="border-t-4 border-[#00a0d2] bg-[#f3f7f9] p-[30px]">
          <h2>How We Operate</h2>
          <p>IEEE OAU operates through:</p>
          <ul>
            <li>An elected Executive Committee</li>
            <li>Society leadership teams</li>
            <li>Structured program planning</li>
            <li>Coordinated event implementation</li>
          </ul>
        </aside>
      </div>
    </InnerPage>
  );
}

export function HonoursPage() {
  return (
    <InnerPage title="Honours & Achievements">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <article>
          <h2>Honours &amp; Achievements</h2>
          <ul className="check-list">
            <li>Participation in IEEE regional activities</li>
            <li>Technical project showcases</li>
            <li>Recognition in inter-university competitions</li>
            <li>IEEE Xtreme Hackathon</li>
          </ul>
        </article>
        <article className="border-t-4 border-[#00a0d2] bg-[#f3f7f9] p-[30px]">
          <h2>Global Engagement</h2>
          <p>
            IEEE OAU members participate in international IEEE initiatives
            including:
          </p>
          <ul>
            <li>IEEE Xtreme Programming Competition</li>
            <li>Engineering design challenges</li>
            <li>Technical paper presentations</li>
          </ul>
          <p>
            These platforms expose students to global standards of engineering
            excellence.
          </p>
        </article>
      </div>
    </InnerPage>
  );
}

export function GetInvolvedPage() {
  return (
    <InnerPage title="Get Involved">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr]">
        <article>
          <h2>How to Join</h2>
          <p>
            Becoming a member of IEEE OAU is simple. Follow the steps below to
            get started:
          </p>
          <ol className="mt-6 list-none p-0">
            <li>
              <span>01</span>
              <div>
                <h3>Register on IEEE</h3>
                <p>
                  Create or update your membership on the IEEE global platform.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Connect with IEEEOAU</h3>
                <p>
                  Follow our community channels and attend a general meeting.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Participate</h3>
                <p>
                  Join society activities, workshops, and technical programs.
                </p>
              </div>
            </li>
          </ol>
        </article>
        <aside className="h-fit border-t-4 border-[#00a0d2] bg-[#f3f7f9] p-[30px]">
          <p>Ready to build, lead, and innovate?</p>
          <a
            className="inline-flex min-h-[42px] items-center justify-center rounded-[3px] bg-[#00629b] px-[18px] py-[10px] text-[14px] font-bold text-white hover:bg-[#004d79]"
            href="https://docs.google.com/forms/d/e/1FAIpQLScAEJCQQYTxoD_iG_ZgigFTrZETGMRxR-tLVFBDB7QGqgWszw/viewform"
            target="_blank"
            rel="noreferrer"
          >
            Join IEEEOAU
          </a>
        </aside>
      </div>
    </InnerPage>
  );
}
