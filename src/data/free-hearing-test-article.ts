/**
 * Blog article copy — "Free Hearing Test Northampton: What to Expect | Wootton.docx".
 * Inline links use the form [label](/path) and are rendered by <RichText />.
 */

const bookingHref = "/appointments?service=hearing-test";

export const freeHearingTestArticle = {
  slug: "free-hearing-test-northampton-guide",
  path: "/blog/free-hearing-test-northampton-guide",
  metaTitle: "Free Hearing Test Northampton: What to Expect | Wootton",
  metaDescription:
    "Free hearing test in Northampton for adults 19+. See what happens, how long a screening takes (about 15-20 minutes) and how to book. No obligation to buy.",
  title: "Free Hearing Test in Northampton: What Happens and How Long It Takes",
  breadcrumb: "Free Hearing Test in Northampton",
  author: "Wootton Opticians & Hearing Care",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  keywords: [
    "free hearing test northampton",
    "hearing screening",
    "hearing check near me",
    "hearing test for over 50s",
  ],
  schemaAbout: { "@type": "MedicalTest", name: "Hearing screening and hearing consultation" },
  heroImage: {
    src: "/img-1.jpg",
    alt: "A clinician talking through results with an older patient",
  },
  bookingHref,

  intro: [
    "If you think your hearing has changed, a free hearing test in Northampton is a simple first step. At Wootton Hearing Care, adults aged 19 and over can have a free hearing screening or a free initial hearing consultation, with no obligation to buy hearing aids. This guide explains what happens at each appointment, how long it takes, and how to book.",
    `You can [book a free hearing test online](${bookingHref}) or call us on 01604 875111. Full service details are on our [free hearing test Northampton page](/free-hearing-test-northampton).`,
  ],

  compare: {
    heading: "Hearing screening vs hearing consultation: what is the difference?",
    columns: ["", "Free hearing screening", "Free hearing consultation"],
    rows: [
      [
        "What it is",
        "A quick, no-obligation check of your hearing",
        "A fuller assessment with full audiometry, a lifestyle discussion and advice",
      ],
      [
        "Who it is for",
        "Adults 19+ who suspect their hearing has changed or want peace of mind",
        "Adults 19+ with confirmed or suspected hearing loss who want expert, independent advice",
      ],
      ["How long", "About 15 to 20 minutes", "Not stated on our website. Please ask when you book"],
      ["Cost", "Free", "Free initial consultation"],
      [
        "What happens next",
        "If a full assessment is recommended, you are referred to a full consultation",
        "Personalised recommendations based on your lifestyle",
      ],
    ],
  },

  who: {
    heading: "Who can have a free hearing test?",
    intro: "Our hearing tests are for adults aged 19 and over. A free hearing test is a good idea if you:",
    items: [
      "Suspect your hearing has changed",
      "Struggle to follow conversations in background noise",
      "Turn the television louder than other people",
      "Find phone calls harder than they used to be",
      "Are over 50 and want peace of mind",
      "Are worried about a family member's hearing",
    ],
    note: "Children: we do not test children under 19. If you are worried about a child's hearing, speak to your GP or an NHS paediatric audiology service.",
  },

  expect: {
    heading: "What happens at your free hearing test?",
    screening: {
      heading: "Free hearing screening",
      steps: [
        { title: "Book.", text: `[Book online](${bookingHref}) or call 01604 875111.` },
        {
          title: "Quick check.",
          text: "Your hearing is checked in a short, no-obligation appointment. This takes approximately 15 to 20 minutes.",
        },
        { title: "Results explained.", text: "Your results are explained clearly on the day." },
        {
          title: "Next step.",
          text: "If a full assessment is recommended, you are referred to a full consultation.",
        },
      ],
    },
    consultation: {
      heading: "Free hearing consultation",
      steps: [
        { title: "Full hearing assessment.", text: "This includes full audiometry." },
        {
          title: "Lifestyle discussion.",
          text: "You talk through your day-to-day life and where you find hearing difficult.",
        },
        { title: "Unhurried time.", text: "You spend time with a qualified audiologist." },
        {
          title: "Honest advice.",
          text: "You receive transparent advice with no sales pressure. You decide whether hearing aids or any further care are right for you.",
        },
      ],
    },
    image: {
      src: "/hearing-1.webp",
      alt: "A clinician checking a patient's ear during a hearing appointment",
    },
  },

  buying: {
    heading: "Do I have to buy hearing aids?",
    text: "No. The initial consultation is free and there is no obligation to buy hearing aids. If you do decide on hearing aids, we supply, fit, programme and maintain them. Our website states a 60-day money-back guarantee, except on custom-made hearing aids, so please ask us about the details before you decide.",
  },

  over50: {
    heading: "Free hearing test for over 50s",
    text: "Hearing changes are something many adults notice as they get older, and our website recommends a screening for adults, especially over 50, who want peace of mind. You do not need to wait until hearing is a serious problem. A short screening can tell you whether a full assessment is worth having.",
  },

  prepare: {
    heading: "How to get ready for your appointment",
    intro: "General suggestions, not set rules from our clinic:",
    items: [
      "Think about when you struggle to hear, for example in restaurants, on the phone or with the television.",
      "Bring any hearing aids you currently use.",
      "If your ears feel blocked or muffled, ear wax can sometimes be the cause. Read our guide to [ear wax removal in Northampton](/blog/microsuction-vs-irrigation-ear-wax-removal-northampton) or see [what ear wax removal costs](/blog/ear-wax-removal-cost-northampton). Ear wax removal is £35 per ear or £70 for both ears.",
    ],
  },

  hearingAids: {
    heading: "Already wear hearing aids?",
    text: "If your hearing aids need cleaning, batteries, repairs or reprogramming, see our [hearing aid repairs service](/hearing-aid-repairs-northampton). Our website says we help whether your aids were fitted with us or elsewhere. You can read about all of our [hearing care services](/hearing) too.",
    image: {
      src: "/hearing-3.avif",
      alt: "A man wearing a hearing aid talking with a hearing care professional",
    },
  },

  book: {
    heading: "Book your free hearing test in Northampton",
    text: "Wootton Opticians & Hearing Care is an independent, family-run practice at 9 Tudor Court, Wootton Hope Drive, Northampton, NN4 6FF. We welcome patients from Wootton, Wootton Fields, Hardingstone, Collingtree and the wider Northampton area.",
    hoursHeading: "Opening hours",
    hours: [
      "Monday, Tuesday, Thursday, Friday: 9:00 AM to 5:30 PM",
      "Wednesday and Saturday: 9:00 AM to 12:00 PM",
      "Sunday: closed",
      "Closed for lunch 1:00 PM to 2:00 PM",
    ],
    cta: `[Book your free hearing test](${bookingHref}), call 01604 875111, or [contact the clinic](/contact). Learn more [about us](/about).`,
  },

  faqsHeading: "Frequently asked questions",
  faqs: [
    {
      question: "How much does a hearing test cost in Northampton?",
      answer:
        "At Wootton Opticians & Hearing Care, the hearing screening and the initial hearing consultation are free for adults aged 19 and over, with no obligation to buy hearing aids.",
    },
    {
      question: "How long does a free hearing test take?",
      answer:
        "A hearing screening takes approximately 15 to 20 minutes. The length of the full consultation is not stated on our website, so please ask when you book.",
    },
    {
      question: "Is a hearing screening the same as a full hearing test?",
      answer:
        "No. A screening is a quick check to see whether a full assessment is recommended. A full consultation includes full audiometry, a lifestyle discussion and detailed recommendations.",
    },
    {
      question: "Do you test children under 19?",
      answer:
        "No. We test adults aged 19 and over. For a child's hearing, speak to your GP or an NHS paediatric audiology service.",
    },
    {
      question: "Do I have to buy hearing aids after my test?",
      answer: "No. There is no obligation to buy hearing aids.",
    },
    {
      question: "How do I book a free hearing test?",
      answer: "Book online, call 01604 875111, or email Admin@woottonopticianshearingcare.co.uk.",
    },
  ],
};
