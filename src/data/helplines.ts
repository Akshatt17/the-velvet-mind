/** Crisis contacts shared by every page. India first; most visitors are there. */
export const EMERGENCY = { label: "Call 112", href: "tel:112" } as const;

export const TELE_MANAS = {
  name: "Tele MANAS",
  label: "Tele MANAS: call 14416",
  href: "tel:14416",
} as const;

interface HelplineDirectory {
  title: string;
  description: string;
  url: string;
}

/** Helpline sites chosen by Dr. Niharika, India first. */
export const HELPLINE_DIRECTORIES: readonly HelplineDirectory[] = [
  {
    title: "Tele MANAS",
    description: "The Government of India's mental health helpline service.",
    url: "https://telemanas.mohfw.gov.in/home",
  },
  {
    title: "The Live Love Laugh Foundation",
    description: "Mental health helplines across India, with their hours.",
    url: "https://www.thelivelovelaughfoundation.org/find-help/helplines",
  },
  {
    title: "Government of India Helplines",
    description: "Mental health, disability, women's, child and elder helplines.",
    url: "https://depwd.gov.in/en/others-helplines/",
  },
  {
    title: "HelpGuide",
    description: "Helplines in the US, UK, Canada, Australia and other countries.",
    url: "https://www.helpguide.org/find-help",
  },
];
