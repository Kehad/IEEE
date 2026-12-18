import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { InnerPage } from "../components/InnerPage";

const events = [
  {
    id: "ias-academia-industry",
    title: "Why IEEE IAS Matters: Bridging the Gap Between Academia and Industry",
    description:
      "Explore how classroom knowledge translates into real-world engineering practice, and learn what to expect as you prepare for a career in the power industry.",
    startsAt: "2027-12-12T10:00:00+01:00",
    speaker: "Lawrence Ekeng",
    speakerTitle: "Power System Professional",
    host: "Shakirat Ogundimu",
    format: "Online",
    registrationUrl: "https://calendar.app.google/RwDT8C9FEh9oUzrx5",
  },
];

function formatEventDate(date: Date) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(date);
}

function Countdown({ startsAt, now }: { startsAt: string; now: number }) {
  const remaining = Math.max(0, new Date(startsAt).getTime() - now);
  const seconds = Math.floor(remaining / 1000);
  const units = [
    { label: "Days", value: Math.floor(seconds / 86400) },
    { label: "Hours", value: Math.floor((seconds % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((seconds % 3600) / 60) },
    { label: "Seconds", value: seconds % 60 },
  ];

  return (
    <div
      aria-label={
        remaining > 0
          ? `Event starts in ${units.map(({ value, label }) => `${value} ${label.toLowerCase()}`).join(", ")}`
          : "Event has started"
      }
      aria-live="off"
      className="grid grid-cols-4 gap-2"
    >
      {units.map(({ label, value }) => (
        <div
          className="min-w-0 bg-white px-2 py-3 text-center sm:px-3"
          key={label}
        >
          <span className="block text-xl font-extrabold tabular-nums text-[#002b49] sm:text-2xl">
            {String(value).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-wide text-[#526975] sm:text-xs">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SocietiesPage() {
  const societies = [
    [
      "RAS",
      "Robotics and Automation Society",
      "Advancing the design and application of robotic and automated systems through practical projects and technical workshops.",
    ],
    [
      "CAS",
      "Circuits and Systems Society",
      "Exploring circuit theory, embedded electronics, microcontrollers, and systems design through hands-on sessions.",
    ],
    [
      "CS",
      "IEEE Computer Society",
      "Developing software engineering, computing, research, and emerging technology skills through bootcamps and projects.",
    ],
    [
      "IAS",
      "Industry Applications Society",
      "Connecting students with industrial technology, power systems, automation, and real-world engineering applications.",
    ],
  ];
  return (
    <InnerPage title="Societies">
      <p className="mb-9 max-w-[820px] text-[17px] leading-[1.65] text-[#526975] sm:text-[20px]">
        IEEE OAU’s technical activities are organized through specialized
        societies that provide focused learning, peer support, and project
        experience.
      </p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {societies.map(([code, title, copy]) => (
          <article
            className="border border-[#dbe5ea] border-t-4 border-t-[#00a0d2] p-7"
            key={code}
          >
            <span>{code}</span>
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </InnerPage>
  );
}

export function EventsPage() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const upcomingEvents = events.filter(
    (event) => new Date(event.startsAt).getTime() > now,
  );
  const pastEvents = events.filter(
    (event) => new Date(event.startsAt).getTime() <= now,
  );

  return (
    <InnerPage title="Events and Programs">
      <section aria-labelledby="upcoming-events-heading">
        <div className="mb-6">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.08em] text-[#00629b]">
            Stay in the loop
          </p>
          <h2
            className="m-0 text-2xl font-bold text-[#002b49] sm:text-3xl"
            id="upcoming-events-heading"
          >
            Upcoming Events
          </h2>
          <p className="mt-2 text-[#526975]">
            Find your next opportunity to learn, connect, and build with IEEE
            OAU.
          </p>
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="grid gap-5">
            {upcomingEvents.map((event) => (
              <article
                className="overflow-hidden border border-[#dbe5ea] border-t-4 border-t-[#00a0d2] bg-white shadow-[0_14px_40px_rgba(0,43,73,.06)]"
                key={event.id}
              >
                <div className="grid lg:grid-cols-[1.4fr_.8fr]">
                  <div className="p-5 sm:p-8">
                    <p className="mb-3 inline-flex rounded-full bg-[#eaf4f8] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#00629b]">
                      Online event
                    </p>
                    <h3 className="m-0 text-xl font-bold leading-snug text-[#002b49] sm:text-2xl">
                      {event.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-[#526975]">
                      {event.description}
                    </p>
                    <dl className="mt-6 grid gap-4 border-t border-[#e5ecef] pt-5 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-extrabold uppercase tracking-wide text-[#00629b]">
                          Speaker
                        </dt>
                        <dd className="mt-1 font-bold text-[#002b49]">
                          {event.speaker}
                        </dd>
                        <dd className="text-sm text-[#526975]">
                          {event.speakerTitle}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-extrabold uppercase tracking-wide text-[#00629b]">
                          Host
                        </dt>
                        <dd className="mt-1 font-bold text-[#002b49]">
                          {event.host}
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <div className="flex flex-col justify-center bg-[#f3f7f9] p-5 sm:p-8">
                    <p className="mb-1 text-sm font-bold text-[#002b49]">
                      {formatEventDate(new Date(event.startsAt))} WAT
                    </p>
                    <p className="mb-4 text-sm text-[#526975]">
                      Set your reminder and join us {event.format.toLowerCase()}.
                    </p>
                    <Countdown startsAt={event.startsAt} now={now} />
                    <a
                      className="mt-5 inline-flex min-h-12 items-center justify-center rounded-[3px] bg-[#00629b] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#004d79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00629b]"
                      href={event.registrationUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      RSVP / Add to calendar
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p
            className="border-l-4 border-[#00a0d2] bg-[#f3f7f9] px-5 py-4 text-[#526975]"
            role="status"
          >
            No upcoming events are scheduled right now. Check back soon for the
            next IEEE OAU event.
          </p>
        )}
      </section>

      {pastEvents.length > 0 && (
        <section aria-labelledby="past-events-heading" className="mt-12">
          <h2
            className="mb-4 text-xl font-bold text-[#002b49]"
            id="past-events-heading"
          >
            Past Events
          </h2>
          {pastEvents.map((event) => (
            <article
              className="border border-[#dbe5ea] bg-[#f8fafb] p-5 sm:p-6"
              key={event.id}
            >
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#526975]">
                Event concluded
              </p>
              <h3 className="mt-2 font-bold text-[#002b49]">{event.title}</h3>
              <p className="mt-2 text-sm text-[#526975]">
                {formatEventDate(new Date(event.startsAt))} WAT · Speaker:{" "}
                {event.speaker}
              </p>
            </article>
          ))}
        </section>
      )}

      <section aria-labelledby="flagship-program-heading" className="mt-14">
        <h2
          className="mb-5 text-2xl font-bold text-[#002b49]"
          id="flagship-program-heading"
        >
          Flagship Program
        </h2>
        <article className="flex flex-col items-stretch justify-between gap-8 border-l-[5px] border-l-[#00a0d2] bg-[#f3f7f9] p-6 sm:flex-row sm:items-end sm:p-[34px]">
          <div>
            <p className="eyebrow">Student Professional Awareness Conference</p>
            <h3 className="text-xl font-bold text-[#002b49]">
              SPAC – Student Professional Awareness Conference
            </h3>
            <p className="text-[#526975]">
              SPAC is IEEE OAU’s flagship professional development program. It
              brings together students and industry professionals for
              structured technical discussions and career-focused sessions.
            </p>
            <p className="text-[#526975]">
              This year’s edition introduces a Hackathon segment where
              participants design and prototype innovative engineering
              solutions under defined constraints.
            </p>
          </div>
          <Link
            className="inline-flex min-h-[42px] w-full items-center justify-center rounded-[3px] bg-[#00629b] px-[18px] py-[10px] text-[14px] font-bold text-white sm:w-auto"
            to="/events/spac"
          >
            Learn about SPAC
          </Link>
        </article>
      </section>

      <h2 className="subheading">Other Programs</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {[
          "Society-led workshops",
          "Technical webinars",
          "Leadership development summits",
          "Community STEM outreach visits",
          "SPAW",
        ].map((program) => (
          <article
            className="flex min-h-[110px] items-end bg-[#002b49] p-[18px] font-bold text-white"
            key={program}
          >
            {program}
          </article>
        ))}
      </div>
    </InnerPage>
  );
}

export function SpacPage() {
  return (
    <InnerPage title="SPAC Hackathon">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr]">
        <article>
          <p className="mb-9 max-w-[820px] text-[17px] leading-[1.65] text-[#526975] sm:text-[20px]">
            The Student Professional Awareness Conference brings professional
            insight, engineering competition, and project-based learning into
            one program.
          </p>
          <h2>Program Highlights</h2>
          <ul className="check-list">
            <li>Technical sessions and industry panels</li>
            <li>Embedded systems and hardware challenges</li>
            <li>Team-based prototype development</li>
            <li>Judging, networking, and career conversations</li>
          </ul>
        </article>
        <aside className="h-fit border-t-4 border-[#00a0d2] bg-[#f3f7f9] p-[30px]">
          <p>Design a solution. Build a prototype. Present your work.</p>
          <a
            className="inline-flex min-h-[42px] items-center justify-center rounded-[3px] bg-[#00629b] px-[18px] py-[10px] text-[14px] font-bold text-white"
            href="https://edu.ieee.org/ng-oau/events/spac/"
            target="_blank"
            rel="noreferrer"
          >
            Open Official Registration
          </a>
        </aside>
      </div>
    </InnerPage>
  );
}
