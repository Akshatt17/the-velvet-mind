export interface ArticleSource {
  /** The citation as it should read, e.g. author, title, publisher, year. */
  citation: string;
  /** Where to read it, if it is online. */
  url?: string;
}

/**
 * Sources for each article, by slug, in the order they should be numbered.
 * An article with no entry shows no Sources section.
 */
export const ARTICLE_SOURCES: Readonly<Record<string, readonly ArticleSource[]>> = {};
