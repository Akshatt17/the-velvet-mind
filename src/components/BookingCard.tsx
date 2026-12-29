import { Button } from "@/components/ui/button";

interface BookingCardProps {
  href: string;
}

/** Opens the external consultation platform in a new tab. */
const BookingCard = ({ href }: BookingCardProps) => (
  <div className="glass-panel p-8 text-center">
    <h2 className="font-serif text-2xl font-bold text-primary mb-4">Online Consultation</h2>
    <p className="text-foreground/80 mb-6">
      Book a time with Dr. Niharika. Booking opens on her consultation platform, which has its
      own privacy policy.
    </p>
    <Button asChild variant="hero" size="lg">
      <a href={href} target="_blank" rel="noopener noreferrer">Book an Appointment</a>
    </Button>
  </div>
);

export default BookingCard;
