import { InnerPage } from "../components/InnerPage";

export function GalleryPage() {
  return (
    <InnerPage title="Gallery">
      <p className="mb-9 max-w-[820px] text-[17px] leading-[1.65] text-[#526975] sm:text-[20px]">
        A visual record of workshops, outreach activities, technical
        competitions, and student leadership at IEEE OAU.
      </p>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          "Technical Workshops",
          "STEM Outreach",
          "SPAC Conference",
          "Society Sessions",
          "Engineering Projects",
          "Community Programs",
        ].map((label, index) => (
          <article
            key={label}
            className={`flex min-h-[220px] items-end p-[18px] ${index % 3 === 0 ? "bg-[linear-gradient(145deg,#004d79,#00a0d2)]" : index % 3 === 1 ? "bg-[linear-gradient(145deg,#002b49,#5aa6c8)]" : "bg-[linear-gradient(145deg,#287f77,#6ebec2)]"}`}
          >
            <span className="font-extrabold text-white">{label}</span>
          </article>
        ))}
      </div>
    </InnerPage>
  );
}
