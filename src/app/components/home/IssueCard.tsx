// Types
import type { IssueT } from "@/lib/types/content";

type IssueCardProps = {
  issue: IssueT;
  number: number;
};

export const IssueCard = ({ issue, number }: IssueCardProps) => (
  <article className="border-primary border-t-4 px-4 pt-6">
    <h3 className="text-primary text-lg font-bold tracking-wide uppercase">
      {number}. {issue.title}
    </h3>
    {issue.paragraphs.map((paragraph) => (
      <p
        key={paragraph.slice(0, 32)}
        className="text-base-content/80 mt-3 text-sm leading-relaxed"
      >
        {paragraph}
      </p>
    ))}
  </article>
);
