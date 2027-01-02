import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import PageStage from "./components/PageStage";
import PageTitle from "./components/PageTitle";
import ReflectionScene from "./components/scene/ReflectionScene";
import { afterLoad, lazyPage } from "./lib/lazy-page";
import SmoothScrollProvider from "./providers/SmoothScrollProvider";
import Index from "./pages/Index";
import About from "./pages/About";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import Tools from "./pages/Tools";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import Crisis from "./pages/Crisis";

// Pages people open straight from a link ship in the main bundle, and so does
// Crisis, which must open even if the connection drops. The heavy or rarely
// opened ones download once the first page is up.
const ToolAssessment = lazyPage(() => import("./pages/ToolAssessment"));
const Gallery = lazyPage(() => import("./pages/Gallery"));
const VideoDetail = lazyPage(() => import("./pages/VideoDetail"));
const Privacy = lazyPage(() => import("./pages/Privacy"));
const Disclaimer = lazyPage(() => import("./pages/Disclaimer"));
const Booking = lazyPage(() => import("./pages/Booking"));
const NotFound = lazyPage(() => import("./pages/NotFound"));
// Audio pieces are temporarily removed from the site (kept for later):
// const AudioDetail = lazyPage(() => import("./pages/AudioDetail"));
const IndexOld = lazyPage(() => import("./pages/IndexOld"));

/** Everything a visitor can reach by link; the old landing page is not. */
const PRELOADED_PAGES = [
  ToolAssessment,
  Gallery,
  VideoDetail,
  Privacy,
  Disclaimer,
  Booking,
  NotFound,
];

const PRELOAD_DELAY_MS = 2000;

const preloadPages = (): void =>
  // A failed preload is harmless: the page is requested again when opened.
  PRELOADED_PAGES.forEach((page) => page.preload().catch(() => undefined));

const PageRoutes = ({ path }: { path: string }) => (
  <Routes location={path}>
    <Route path="/" element={<Index />} />
    <Route path="/new-landing" element={<Index />} />
    <Route path="/old-landing" element={<IndexOld />} />
    <Route path="/about" element={<About />} />
    <Route path="/articles" element={<Articles />} />
    <Route path="/articles/:slug" element={<ArticleDetail />} />
    <Route path="/tools" element={<Tools />} />
    <Route path="/tools/:toolId" element={<ToolAssessment />} />
    <Route path="/gallery" element={<Gallery />} />
    {/* Audio pieces are temporarily removed from the site (kept for later):
    <Route path="/gallery/audio/:slug" element={<AudioDetail />} /> */}
    <Route path="/gallery/video/:slug" element={<VideoDetail />} />
    <Route path="/resources" element={<Resources />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/disclaimer" element={<Disclaimer />} />
    <Route path="/crisis" element={<Crisis />} />
    <Route path="/booking" element={<Booking />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const LANDING_PATHS: readonly string[] = ["/", "/new-landing"];

/**
 * One scene and one nav bar for the whole site. They stay mounted while
 * PageStage moves the page content over them, so the background never reloads.
 */
const Site = () => {
  useEffect(() => afterLoad(preloadPages, PRELOAD_DELAY_MS), []);
  const landing = LANDING_PATHS.includes(useLocation().pathname);

  return (
    <MotionConfig reducedMotion="user">
      <PageTitle />
      <SmoothScrollProvider enabled={landing}>
        <ReflectionScene variant={landing ? "descent" : "ambient"}>
          <Header />
          <PageStage page={PageRoutes} />
        </ReflectionScene>
      </SmoothScrollProvider>
    </MotionConfig>
  );
};

// Page changes render at once rather than as React transitions, so PageStage
// starts each slide right away even while the scene is busy.
const App = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL} useTransitions={false}>
    <Site />
  </BrowserRouter>
);

export default App;
