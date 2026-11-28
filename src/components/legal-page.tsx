import type { ReactNode } from "react";

export function LegalPage({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: ReactNode;
}) {
  return (
    // The same container as articles and hubs, so the text starts on the same
    // left edge as every other page instead of in a centred column.
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="max-w-2xl font-heading text-3xl font-bold uppercase leading-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 font-mono text-sm text-muted-foreground">Last updated {updatedAt}</p>
      <div className="prose-content mt-8 max-w-measure space-y-5 text-lg leading-8 text-foreground/90 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:uppercase [&_h2]:text-foreground [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2">
        {children}
      </div>
    </article>
  );
}
