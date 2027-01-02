import { ARTICLE_SOURCES } from "@/data/article-sources";

interface ArticleSourcesProps {
  slug: string;
}

/** The numbered citations under an article; hidden until it has some. */
const ArticleSources = ({ slug }: ArticleSourcesProps) => {
  const sources = ARTICLE_SOURCES[slug] ?? [];
  if (sources.length === 0) return null;

  return (
    <section aria-labelledby={`sources-${slug}`} className="mt-8">
      <h2 id={`sources-${slug}`} className="font-serif text-xl font-semibold text-primary">
        Sources
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-relaxed text-foreground/75">
        {sources.map(({ citation, url }) => (
          <li key={citation} className="break-words">
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-primary"
              >
                {citation}
              </a>
            ) : (
              citation
            )}
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ArticleSources;
