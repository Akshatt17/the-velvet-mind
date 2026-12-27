import { MotionConfig } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AssessmentTools from "@/components/AssessmentTools";
import LatestArticles from "@/components/LatestArticles";
import GalleryPreview from "@/components/GalleryPreview";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";
import ReflectionScene from "@/components/scene/ReflectionScene";
import DepthSection from "@/components/landing/DepthSection";
import LandingHero from "@/components/landing/LandingHero";
import QuoteOfWeek from "@/components/landing/QuoteOfWeek";
import AboutFounder from "@/components/landing/AboutFounder";

const Index = () => {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <ReflectionScene variant="descent">
        <div className="relative z-10 min-h-screen">
          <Header />
          <main>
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
          </main>
          <Footer />
        </div>
        </ReflectionScene>
      </SmoothScrollProvider>
    </MotionConfig>
  );
};

export default Index;
