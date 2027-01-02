import HeroSection from "@/components/HeroSection";
import ReflectionSection from "@/components/ReflectionSection";
import AssessmentTools from "@/components/AssessmentTools";
import GalleryPreview from "@/components/GalleryPreview";
import LatestArticles from "@/components/LatestArticles";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen pt-20 lg:pt-24">
      <main>
        <HeroSection />
        <ReflectionSection />
        <AssessmentTools />
        <GalleryPreview />
        <LatestArticles />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
