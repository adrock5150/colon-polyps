import { HUBS } from "@/lib/hubs";
import { arrangeArticles, listArticles } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, articleUrl } from "@/lib/seo";

// `/llms.txt` is a plain-text index of the site for AI assistants, in the
// format described at llmstxt.org: a title, a one-line summary, then a list
// of links per section. It is written from the same article files as the
// pages, so it never needs editing by hand.

// Built once with the site, like the sitemap. Without this line a route
// handler runs again on every request.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "Every article ends with the list of sources it draws on, such as the National Cancer Institute, the American Cancer Society and the U.S. Preventive Services Task Force. The site is published without named authors or a clinical reviewer. It is general information, not medical advice. The product pages compare products from their labels and published research; none of the products were tested.",
  ];

  for (const hub of HUBS) {
    const { startHere, rest } = arrangeArticles(hub, listArticles(hub.slug));

    lines.push("", `## ${hub.title}`, "", `${hub.dek} Hub page: ${SITE_URL}/${hub.slug}`, "");
    for (const article of [...startHere, ...rest]) {
      const { title, dek } = article.frontmatter;
      lines.push(`- [${title}](${articleUrl(article)}): ${dek}`);
    }
  }

  // "Optional" is the format's name for links a reader can skip.
  lines.push(
    "",
    "## Optional",
    "",
    `- [About](${SITE_URL}/about): Who publishes the site and how articles are written and sourced.`,
    `- [Sources](${SITE_URL}/sources): Every source the articles cite, A to Z, with the articles that cite each one.`,
    `- [Medical Disclaimer](${SITE_URL}/medical-disclaimer): The site is educational and does not replace a doctor's advice.`,
    `- [Affiliate Disclosure](${SITE_URL}/affiliate-disclosure): How product links and advertising pay for the site.`,
    `- [Privacy Policy](${SITE_URL}/privacy-policy): What the site collects and how cookies are used.`,
    `- [Terms of Use](${SITE_URL}/terms): The terms for using the site.`,
    ""
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
