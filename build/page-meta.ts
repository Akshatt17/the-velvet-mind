import articles from "../src/data/articles.json";
import media from "../src/data/media.json";
import toolsData from "../src/data/tools.json";

const SITE_NAME = "The Velvet Mind";

export interface PageMeta {
  /** Route path without a trailing slash, e.g. "/about". */
  path: string;
  title: string;
  description: string;
  /** False keeps the page out of search results and the sitemap. */
  indexed: boolean;
  /** Set on articles only. */
  article?: { slug: string; headline: string; author: string; publishedDate: string };
}

const page = (
  path: string,
  name: string,
  description: string,
  indexed = true,
): PageMeta => ({ path, title: `${name} | ${SITE_NAME}`, description, indexed });

const HOME: PageMeta = {
  path: "/",
  title: `${SITE_NAME} | Healing, Reflection & Growth`,
  description:
    "A calm space from psychiatrist Dr. Niharika Bhaskar to understand your mind: articles, self-assessment tools and mental health resources.",
  indexed: true,
};

const articlePages = articles.map((article): PageMeta => ({
  ...page(`/articles/${article.slug}`, article.title, article.excerpt),
  article: {
    slug: article.slug,
    headline: article.title,
    author: article.author.name,
    publishedDate: article.publishedDate,
  },
}));

const toolPages = toolsData.tools.map((tool) =>
  page(`/tools/${tool.id}`, tool.title, tool.description),
);

// Videos still waiting for a YouTube id are hidden on the site (src/lib/videos.ts).
const videoPages = media.video
  .filter((video) => video.youtubeId !== "REPLACE_WITH_YOUTUBE_ID")
  .map((video) => page(`/gallery/video/${video.slug}`, video.title, video.description));

/** Every page that gets its own HTML file. Add new routes here as well as in App.tsx. */
export const PAGES: readonly PageMeta[] = [
  HOME,
  page("/about", "About", "Meet Dr. Niharika Bhaskar, the psychiatrist behind The Velvet Mind, and the thinking that guides this space."),
  page("/articles", "Articles", "Long-form writing by psychiatrist Dr. Niharika Bhaskar on emotions, relationships, burnout, stigma and self-worth."),
  ...articlePages,
  page("/tools", "Self-Assessment Tools", "Private self-assessment questionnaires for mood, anxiety, stress, sleep and more. For self-reflection only, not a diagnosis."),
  ...toolPages,
  page("/gallery", "Gallery", "Short, illustrated explanations of common mental health conditions, from anxiety and insomnia to OCD and PTSD."),
  ...videoPages,
  page("/resources", "Resources", "Trusted mental health organisations and reading to support you beyond this site."),
  page("/contact", "Contact", "How to get in touch with The Velvet Mind."),
  page("/crisis", "Crisis Resources", "If you are in crisis, help is available now. In India, call Tele MANAS on 14416 (free, 24/7), or 112 in an emergency."),
  page("/privacy", "Privacy Policy", "How The Velvet Mind handles your information."),
  page("/disclaimer", "Disclaimer", "What this website can and cannot offer, and why it does not replace professional mental health care."),
  page("/booking", "Book an Appointment", "Book a consultation with Dr. Niharika Bhaskar.", false),
];

/** Served for any address that has no page of its own. */
export const NOT_FOUND: PageMeta = page(
  "/404",
  "Page not found",
  "This page could not be found.",
  false,
);
