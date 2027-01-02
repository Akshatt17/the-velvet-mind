import { ReactNode } from "react";
import Footer from "@/components/Footer";

interface PageLayoutProps {
  children: ReactNode;
}

/**
 * Shared layout for every page: content then footer, with room at the top for
 * the floating nav bar. The scene and the nav bar are mounted once in App, so
 * pages must not render their own. Sections that want the scene to show through
 * should use translucent glass panes instead of opaque backgrounds (see
 * docs/design/theme.md).
 */
const PageLayout = ({ children }: PageLayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col pt-20 lg:pt-24">
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default PageLayout;
