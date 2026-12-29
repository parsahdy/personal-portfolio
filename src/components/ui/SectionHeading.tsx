import { ArrowDownRight } from "lucide-react";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  titleId: string;
  description?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  titleId,
  description,
}: SectionHeadingProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-6 border-b border-line pb-4">
        <p className="label flex items-center gap-2 text-muted">
          <span className="text-accent">{index}</span>
          <span aria-hidden="true">/</span>
          <span>{eyebrow}</span>
        </p>
        <ArrowDownRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:gap-16">
        <h2 id={titleId} className="display-lg">
          {title}
        </h2>
        {description ? (
          <p className="max-w-sm text-sm leading-relaxed text-muted lg:justify-self-end lg:text-right">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
