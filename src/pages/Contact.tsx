import PageLayout from "@/components/PageLayout";
import BookingCard from "@/components/BookingCard";
import ContactForm from "@/components/ContactForm";
import CrisisBox from "@/components/CrisisBox";
import logo from "@/assets/logo/velvet-mind-logo.webp";
import { SITE_LINKS } from "@/data/site-links";
import { CONTACT_ENDPOINT } from "@/lib/contact";

const Contact = () => {
  return (
    <PageLayout>
      <section className="py-16">
        <div className="container-custom px-4 sm:px-6 lg:px-8 text-center">
          <div className="radial-tint mx-auto max-w-2xl py-6">
            <img src={logo} alt="The Velvet Mind" width={710} height={630} className="mx-auto mb-8 h-auto w-52 sm:w-60" />
            <h1 className="font-serif text-[2.625rem] leading-tight lg:text-[3.5rem] font-bold text-primary mb-4">Contact Us</h1>
            <p className="text-lg text-foreground/80">We'd love to hear from you.</p>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto">
            {SITE_LINKS.booking && (
              <div className="mb-10"><BookingCard href={SITE_LINKS.booking} /></div>
            )}
            {CONTACT_ENDPOINT ? (
              <ContactForm endpoint={CONTACT_ENDPOINT} />
            ) : (
              <div className="glass-panel p-8 text-center">
                <h2 className="font-serif text-2xl font-bold text-primary mb-4">Messages Open Soon</h2>
                <p className="text-foreground/80 mb-4">
                  We're setting up a private way for you to write to us. Until it's ready, this page can't receive messages.
                </p>
                <p className="text-foreground/80">
                  If you sent a message here earlier, it did not reach us. We're sorry, and we hope you'll write again once this page opens.
                </p>
              </div>
            )}
            <div className="mt-10"><CrisisBox /></div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};
export default Contact;
