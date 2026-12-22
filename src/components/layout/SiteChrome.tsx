import type { ReactNode } from "react";
import { BookingProvider } from "@/components/booking/BookingProvider";
import TopStrip from "./TopStrip";
import Header from "./Header";
import Footer from "./Footer";
import MobileBookingBar from "./MobileBookingBar";
import ClickTracker from "./ClickTracker";
import ScrollReveal from "@/components/motion/ScrollReveal";
import MotionInteractions from "@/components/motion/MotionInteractions";

/** Public-site frame: booking modal provider, header, footer. Used by the (site) layout and the 404 page. */
export default function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      {/* clip (not hidden) so entrance slides and decorative glows can't make the page drag sideways, while the sticky header keeps working */}
      <div style={{ position: "relative", overflowX: "clip" }}>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <TopStrip />
        <Header />
        <main id="main-content" tabIndex={-1}>
          {/* every page gets the home page's scroll reveals (styles/home-motion.css) */}
          <ScrollReveal>{children}</ScrollReveal>
        </main>
        <MotionInteractions />
        <Footer />
        <MobileBookingBar />
        <ClickTracker />
      </div>
    </BookingProvider>
  );
}
