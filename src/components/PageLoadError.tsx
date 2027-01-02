import PageLayout from "@/components/PageLayout";

/**
 * Shown when a page's code cannot be downloaded: the connection dropped, or the
 * site was updated while it was open. Reloading fixes both.
 */
const PageLoadError = () => (
  <PageLayout>
    <section className="section-padding">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="glass-panel mx-auto max-w-xl p-8 text-center sm:p-10">
          <h1 className="mb-4 font-serif text-3xl font-bold text-primary">
            This page didn't load
          </h1>
          <p className="mb-8 text-foreground/80">
            Please check your connection, then try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-berry"
          >
            Try again
          </button>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default PageLoadError;
