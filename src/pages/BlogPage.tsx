import { InnerPage } from "../components/InnerPage";

export function BlogPage() {
  return (
    <InnerPage title="Blog">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article>
          <p className="eyebrow">Technology</p>
          <h2>Building Future-Ready Engineers</h2>
          <p>
            How technical societies turn classroom concepts into practical
            capability through workshops and project work.
          </p>
        </article>
        <article>
          <p className="eyebrow">Community</p>
          <h2>Engineering for Community Impact</h2>
          <p>
            IEEE OAU outreach initiatives introduce robotics, electronics, and
            engineering careers to younger students.
          </p>
        </article>
        <article>
          <p className="eyebrow">Events</p>
          <h2>The SPAC Hackathon Experience</h2>
          <p>
            A closer look at collaboration, rapid prototyping, and professional
            development at the Student Professional Awareness Conference.
          </p>
        </article>
      </div>
    </InnerPage>
  );
}
