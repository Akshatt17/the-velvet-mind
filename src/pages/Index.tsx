import PageLayout from "@/components/PageLayout";
import AssessmentTools from "@/components/AssessmentTools";
import LatestArticles from "@/components/LatestArticles";
import GalleryPreview from "@/components/GalleryPreview";
import DepthSection from "@/components/landing/DepthSection";
import LandingHero from "@/components/landing/LandingHero";
import QuoteOfWeek from "@/components/landing/QuoteOfWeek";
import AboutFounder from "@/components/landing/AboutFounder";

const Index = () => {
  return (
    <PageLayout>
      <LandingHero />

      <DepthSection ariaLabel="Quote of the week">
        <QuoteOfWeek />
      </DepthSection>

      <DepthSection ariaLabel="About The Velvet Mind">
        <AboutFounder />
      </DepthSection>

      <DepthSection ariaLabel="Self-assessment tools">
        <AssessmentTools />
      </DepthSection>

      <DepthSection ariaLabel="Latest articles">
        <LatestArticles />
      </DepthSection>

      <DepthSection ariaLabel="Gallery">
        <GalleryPreview />
      </DepthSection>

      {/* Newsletter is hidden until a mailing service is connected. */}
    </PageLayout>
  );
};

export default Index;
