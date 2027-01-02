import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import GlassPanel from "@/components/landing/GlassPanel";
import { drNiharika } from "@/lib/founder-image";
import { fadeInUp } from "@/lib/motion-variants";

/** Compact founder pane, kept left so the scene stays open on the right. */
const AboutFounder = () => (
  <div className="px-4 py-16 sm:px-6 lg:px-16 lg:py-24">
    <GlassPanel className="max-w-xl p-8 sm:p-10 md:ml-[4%]">
      <motion.p
        variants={fadeInUp}
        className="mb-6 text-[11px] uppercase tracking-[0.32em] text-primary"
      >
        About The Velvet Mind
      </motion.p>

      <motion.p
        variants={fadeInUp}
        className="font-serif text-xl leading-snug text-foreground sm:text-2xl"
      >
        Not every struggle is "just a bad phase", and not every question about
        your mind should be a guessing game.
      </motion.p>

      <motion.div
        variants={fadeInUp}
        className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center"
      >
        <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-full ring-2 ring-card/80">
          <img
            {...drNiharika}
            sizes="96px"
            loading="lazy"
            alt="Dr. Niharika Bhaskar"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-primary sm:text-3xl">
            Dr. Niharika Bhaskar
          </h2>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-accent-foreground">
            Practicing Psychiatrist · Founder, The Velvet Mind
          </p>
        </div>
      </motion.div>

      <motion.div variants={fadeInUp} className="mt-6 space-y-4">
        <p className="text-sm leading-relaxed text-foreground/85 sm:text-base">
          The Velvet Mind is here to make psychiatry and mental health disorders
          easier to understand, and less scary to talk about. Whether you are
          curious about how the brain works, trying to make sense of a diagnosis,
          or just wondering if what you are feeling is normal, this is a grounded,
          evidence-based, everyday place to understand your mind a little better.
        </p>
      </motion.div>

      <motion.div variants={fadeInUp} className="mt-8">
        <Link
          to="/about"
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-primary transition-colors hover:text-berry"
        >
          Read her story <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </GlassPanel>
  </div>
);

export default AboutFounder;
