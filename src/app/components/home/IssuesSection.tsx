// Content
import { issues } from "@/lib/content/issues";

// Components
import { SectionHeader } from "../shared/SectionHeader";
import { IssueCard } from "./IssueCard";

export const IssuesSection = () => (
  <section id="issues" aria-labelledby="issues-title" className="bg-base-200">
    <div className="site-container py-16">
      <SectionHeader
        eyebrow="Where I stand"
        title="My goals for the State of Texas"
        id="issues-title"
      />
      <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-4">
        {issues.map((issue, index) => (
          <IssueCard key={issue.id} issue={issue} number={index + 1} />
        ))}
      </div>
    </div>
  </section>
);
