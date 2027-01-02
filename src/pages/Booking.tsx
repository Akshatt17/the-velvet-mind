import PageLayout from "@/components/PageLayout";
import BookingCard from "@/components/BookingCard";
import { SITE_LINKS } from "@/data/site-links";
import { Calendar } from "lucide-react";

const Booking = () => (
  <PageLayout>
    {SITE_LINKS.booking ? (
      <section className="section-padding min-h-[60vh] flex items-center">
        <div className="container-custom max-w-xl px-4"><h1 className="sr-only">Book an Appointment</h1><BookingCard href={SITE_LINKS.booking} /></div>
      </section>
    ) : (
    <section className="section-padding min-h-[60vh] flex items-center">
      <div className="container-custom radial-tint px-4 py-6 sm:px-6 lg:px-8 text-center">
        <div className="w-20 h-20 bg-sage/25 rounded-full flex items-center justify-center mx-auto mb-6">
          <Calendar className="w-10 h-10 text-forest" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-primary mb-4">Booking Coming Soon</h1>
        <p className="text-lg text-foreground/80 max-w-xl mx-auto mb-8">
          We're working on bringing you a seamless teleconsultation booking experience. 
          Check back soon for updates.
        </p>
        {/* TODO: Implement booking calendar and payment integration */}
        <div className="glass-panel p-8 max-w-md mx-auto">
          <p className="text-sm text-foreground/75">Until then, you can explore the articles and self-assessment tools.</p>
        </div>
      </div>
    </section>
    )}
  </PageLayout>
);
export default Booking;
