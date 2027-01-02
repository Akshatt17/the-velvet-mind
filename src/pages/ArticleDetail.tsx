import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import ArticleCard from "@/components/ArticleCard";
import ArticleSources from "@/components/ArticleSources";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import articlesData from "@/data/articles.json";
import { resolveArticleImage, resolveAuthorAvatar } from "@/lib/article-images";

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return (
      <PageLayout>
        <div className="section-padding text-center">
          <h1 className="font-serif text-3xl font-bold text-primary mb-4">
            Article Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The article you're looking for doesn't exist.
          </p>
          <Link to="/articles">
            <Button variant="hero">Back to Articles</Button>
          </Link>
        </div>
      </PageLayout>
    );
  }

  const relatedArticles = articlesData
    .filter((a) => a.slug !== slug && a.category === article.category)
    .slice(0, 3);

  return (
    <PageLayout>
      {/* Hero Image */}
      <section>
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Articles
          </Link>
          <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-elevated">
            <img
              {...resolveArticleImage(article.heroImage)}
              sizes="(min-width: 1400px) 1400px, 100vw"
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="glass-panel max-w-3xl mx-auto p-6 sm:p-10">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-base text-foreground/70">
              <span className="text-sm font-semibold tracking-wider text-forest uppercase">
                {article.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(article.publishedDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-8 leading-tight">
              {article.title}
            </h1>

            {/* Content */}
            <div
              className="space-y-6 text-lg leading-relaxed text-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Tags */}
            {article.tags && (
              <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-border">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-card/50 rounded-full text-base text-foreground/70"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <ArticleSources slug={article.slug} />

            {/* Author Box */}
            <div className="mt-10 bg-card/50 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                <img
                  {...resolveAuthorAvatar(article.author.avatar)}
                  sizes="64px"
                  loading="lazy"
                  alt={article.author.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="font-semibold text-foreground">{article.author.name}</span>
                </div>
                <p className="text-base text-foreground/75">{article.author.bio}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="section-padding">
          <div className="container-custom px-4 sm:px-6 lg:px-8">
            <h2 className="radial-tint font-serif text-2xl font-bold text-primary mb-8 py-3 text-center">
              Related Articles
            </h2>
            <div className="flex flex-wrap justify-center gap-8 [&>*]:w-full md:[&>*]:w-[calc((100%-4rem)/3)]">
              {relatedArticles.map((a) => (
                <ArticleCard
                  key={a.id}
                  slug={a.slug}
                  title={a.title}
                  category={a.category}
                  excerpt={a.excerpt}
                  heroImage={a.heroImage}
                  readTime={a.readTime}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Soft Call-to-Action */}
      <section className="section-padding">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="radial-tint max-w-2xl mx-auto text-center py-6">
            <h2 className="font-serif text-2xl font-bold text-primary mb-4">
              Ready to Explore Yourself Further?
            </h2>
            <p className="text-foreground/80 mb-6">
              Our self-assessment tools can help you gain deeper insights into your emotional patterns and well-being.
            </p>
            <Link to="/tools">
              <Button variant="hero" size="lg">
                Try a Self-Assessment
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ArticleDetail;
