import type { ReactNode } from "react";
import { Container, Tag } from "@/components/ui";
import { SplitWords } from "@/components/split-words";

/** The opening of every tool page. */
export function ToolHero({ kicker, title, lead, meta }: { kicker: string; title: string; lead: ReactNode; meta?: string[] }) {
  return (
    <Container className="pb-12 pt-36 md:pb-16 md:pt-44">
      <div data-reveal="up">
        <Tag marker>{kicker}</Tag>
      </div>
      <h1 data-reveal="rise" className="mt-7 max-w-5xl text-balance font-display text-display-l">
        <SplitWords text={title} />
      </h1>
      <p data-reveal="up" style={{ "--i": 3 } as React.CSSProperties} className="mt-7 max-w-2xl text-lead text-ink-muted">
        {lead}
      </p>
      {meta && (
        <ul data-reveal="up" style={{ "--i": 4 } as React.CSSProperties} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-ink-muted">
          {meta.map((m) => (
            <li key={m} className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 rounded-full bg-amber" />
              {m}
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
