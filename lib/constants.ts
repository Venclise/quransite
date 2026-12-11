
export const nav = [
  {
    id: 1,
    title: "Home",
    link: "/",
  },
  {
    id: 2,
    title: "courses",
    link: "/course",
  },
  {
    id: 3,
    title: "Blogs",
    link: "/blog",
  },

  {
    id: 5,
    title: "FAQ's",
    link: "#faqs",
  },
];

export const courses = [
  {
    id: 1,
    title: "Quran Foundation Course",
    img: "/quran.jpg",
  },
  {
    id: 2,
    title: "Quran Reading with Tajweed",
    img: "/quran.jpg",
  },
  {
    id: 3,
    title: "Quran Memorization (Hifz)",
    img: "/quran.jpg",
  },
  {
    id: 4,
    title: "Tafseer-ul-Quran",
    img: "/quran.jpg",
  },
  {
    id: 5,
    title: "Learn Arabic",
    img: "/quran.jpg",
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const FAQS: FAQItem[] = [
  // --- General & Setup ---
  {
    id: "faq-1",
    category: "General",
    question: "How do online Quran classes work?",
    answer:
      "Our online Quran classes are conducted through live video sessions with certified Quran tutors. Students choose their preferred schedule, join one-to-one interactive classes, and receive personalised guidance based on their level and learning goals.",
  },
  {
    id: "faq-2",
    category: "General",
    question: "How long is the free trial class?",
    answer:
      "Our free trial class is typically 30 minutes long and allows students and parents to experience our teaching style before registration. No payment or commitment is required.",
  },
  {
    id: "faq-3",
    category: "General",
    question: "What age groups do you teach?",
    answer:
      "We provide online Quran classes for students of all age groups, including children, teenagers, and adults. Our tutors adapt their teaching methods according to each student's age, level, and learning pace.",
  },
  {
    id: "faq-4",
    category: "General",
    question: "Are classes conducted 1-on-1 or in groups?",
    answer:
      "We primarily offer 1-on-1 private classes to ensure personalized attention and tailored lesson pacing for every student. Group sessions are also available upon request.",
  },

  // --- Classes & Curriculum ---
  {
    id: "faq-5",
    category: "Classes & Curriculum",
    question: "What courses do you offer?",
    answer:
      "We offer courses in Qaida for beginners (basic reading), Quran Recitation with Tajweed, Quran Memorization (Hifz), Quran Translation & Tafseer, and Basic Islamic Studies.",
  },
  {
    id: "faq-6",
    category: "Classes & Curriculum",
    question: "How long does each class session last?",
    answer:
      "Standard sessions typically last 30 to 45 minutes per class. However, duration can be customized depending on the student's age and course requirements.",
  },
  {
    id: "faq-7",
    category: "Classes & Curriculum",
    question: "How long will it take to complete the Quran?",
    answer:
      "Learning pace varies from student to student depending on their age, dedication, attendance, and starting level. Our tutors provide regular progress reports to track development.",
  },

  // --- Tutors ---
  {
    id: "faq-8",
    category: "Tutors",
    question: "Do you have female Quran teachers?",
    answer:
      "Yes, we have experienced and certified female Quran teachers available for sisters and children who prefer female instructors.",
  },
  {
    id: "faq-9",
    category: "Tutors",
    question: "Are your Quran tutors qualified and certified?",
    answer:
      "Yes, all our instructors are qualified Islamic scholars, Hafiz-e-Quran, and experts in Tajweed with years of online teaching experience. They undergo thorough background checks and training before teaching.",
  },

  // --- Scheduling & Tech ---
  {
    id: "faq-10",
    category: "Scheduling & Tech",
    question: "Can I reschedule or cancel a class?",
    answer:
      "Yes, classes can be rescheduled or cancelled with prior notice. We offer flexible scheduling to accommodate different time zones and family routines.",
  },
  {
    id: "faq-11",
    category: "Scheduling & Tech",
    question: "How do flexible class schedules work?",
    answer:
      "You can choose class days and times that best fit your routine and time zone. We offer round-the-clock scheduling options.",
  },
  {
    id: "faq-12",
    category: "Scheduling & Tech",
    question: "What software or tools do I need to attend classes?",
    answer:
      "All you need is a stable internet connection, a computer, tablet, or smartphone, and a video conferencing app like Zoom or Google Meet.",
  },
];

export interface CourseLink {
  id: string;
  title: string;
  link: string;
}

export const COURSE_LINKS: CourseLink[] = [
  {
    id: "qaida-noorania",
    title: "Qaida Noorania",
    link: "#",
  },
  {
    id: "quran-reading-tajweed",
    title: "Quran Reading with Tajweed",
    link: "#",
  },
  {
    id: "quran-memorization-hifz",
    title: "Quran Memorization (Hifz)",
    link: "#",
  },
  {
    id: "tafseer-ul-quran",
    title: "Tafseer-ul-Quran",
    link: "#",
  },
  {
    id: "advanced-tajweed",
    title: "Advanced Tajweed",
    link: "#",
  },
  {
    id: "arabic-language",
    title: "Arabic Language",
    link: "#",
  },
  {
    id: "learn-arabic-online",
    title: "Learn Arabic Online",
    link: "#",
  },
];

export const CurrencyPairs = [
  {
    id: 1,
    title: "USD",
    symbol: "$",
  },
  {
    id: 2,
    title: "GBP",
    symbol: "£",
  },
  {
    id: 3,
    title: "CAD",
    symbol: "C$",
  },
  {
    id: 4,
    title: "AUD",
    symbol: "A$",
  },
];

export const REVIEWS_DATA = [
  // Original Reviews
  {
    id: 1,
    name: "Aisha M.",
    country: "United Kingdom",
    review:
      "The teachers are exceptionally patient and knowledgeable. My children look forward to their Tajweed classes every single week. Highly recommended for busy families!",
  },
  {
    id: 2,
    name: "Ibrahim K.",
    country: "United States",
    review:
      "Finding a flexible schedule that fits around university and work was tough until I joined this academy. My tutor explains concepts very clearly. Excellent experience!",
  },
  {
    id: 3,
    name: "Fatima Z.",
    country: "Canada",
    review:
      "I started learning Quran reading from absolute scratch as an adult. The instructor made me feel so comfortable and never judged my mistakes. Truly a blessing.",
  },
  {
    id: 4,
    name: "Yusuf A.",
    country: "Australia",
    review:
      "The interactive digital tools and screen-sharing make online learning feel just like a physical classroom. Very professional administration and great communication.",
  },
  {
    id: 5,
    name: "Maryam H.",
    country: "South Africa",
    review:
      "Amazing Hifz program! The revision structure and regular progress tracking have helped my son memorize much faster and with proper pronunciation.",
  },
  // Added Reviews (8 more)
  {
    id: 6,
    name: "Zainab B.",
    country: "United Arab Emirates",
    review:
      "The female tutors are wonderful with young girls. My daughter has learned so much adab along with her recitation. Very grateful for this platform.",
  },
  {
    id: 7,
    name: "Tariq S.",
    country: "Germany",
    review:
      "Living in Europe, it's hard to find qualified native Arabic-speaking teachers who speak fluent English. This academy bridges that gap seamlessly.",
  },
  {
    id: 8,
    name: "Amina L.",
    country: "Singapore",
    review:
      "Super smooth booking system and easy-to-use virtual classroom. My teacher customizes the pace according to my learning speed.",
  },
  {
    id: 9,
    name: "Bilal R.",
    country: "France",
    review:
      "The pricing is very reasonable for the high quality of education provided. My recitation has drastically improved over the last three months.",
  },
  {
    id: 10,
    name: "Khadija T.",
    country: "New Zealand",
    review:
      "Flexible weekend slots have made it so much easier for our family to stay consistent with Quran learning. Outstanding customer support too!",
  },
  {
    id: 11,
    name: "Omar D.",
    country: "Qatar",
    review:
      "Very professional structure. They send monthly progress reports which help me keep track of where my kids are struggling and improving.",
  },
  {
    id: 12,
    name: "Safiyyah N.",
    country: "Sweden",
    review:
      "I love how the classes focus not just on reading words, but understanding the rules of Makharij properly. Truly authentic teaching.",
  },
  {
    id: 13,
    name: "Hamza W.",
    country: "Malaysia",
    review:
      "Top-tier Quran academy! The teachers are punctual, encouraging, and create a very positive learning environment for students of all ages.",
  },
];

// constants/faqs.ts

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const UK_FAQS: FAQItem[] = [
  {
    id: "uk-1",
    category: "Pricing & Tuition",
    question: "How much does online Quran tuition cost in the UK?",
    answer:
      "Our online Quran tuition in the UK is billed monthly in GBP (£) with flexible plans depending on whether you choose 2, 3, or 5 classes per week, plus sibling discounts for families. Every student starts with a free 1-on-1 trial class with no payment details required.",
  },
  {
    id: "uk-2",
    category: "Adult Classes",
    question: "Do you offer online Quran classes for adults in the UK?",
    answer:
      "Yes, we offer dedicated 1-on-1 online Quran classes for adults across the UK. Whether you are starting from Noorani Qaida or refining your Tajweed, lessons are completely private, self-paced, and available with certified male or female tutors.",
  },
  {
    id: "uk-3",
    category: "Schedule & Timings",
    question:
      "What class timings are available for students in London and across the UK?",
    answer:
      "We offer flexible schedules aligned with UK (GMT/BST) school and work hours, including after-school slots between 4:00 PM and 9:00 PM as well as weekend morning and afternoon sessions for students in London, Birmingham, Manchester, and nationwide.",
  },
  {
    id: "uk-4",
    category: "Courses & Levels",
    question:
      "Are your online Quran classes suitable for complete beginners and young kids?",
    answer:
      "Absolutely. Children from age 4 and complete beginners start with interactive Noorani Qaida and basic Tajweed before progressing to fluent Quran recitation and Hifz, guided step-by-step by patient English-speaking tutors.",
  },
  {
    id: "uk-5",
    category: "Getting Started",
    question: "How do online Quran classes work and what equipment do we need?",
    answer:
      "Classes take place live 1-on-1 via Zoom or Microsoft Teams with screen-shared digital Mushaf and Qaida materials. All you need is a laptop, tablet, or smartphone with a stable internet connection and microphone.",
  },
  {
    id: "uk-6",
    category: "Flexibility",
    question:
      "Can we reschedule a missed class or choose a female Quran teacher?",
    answer:
      "Yes, you can request a qualified female Ustazah or male Qari when booking your trial. If you notify us a few hours in advance, any missed lesson can easily be rescheduled as a make-up session.",
  },
];

export const US_FAQS: FAQItem[] = [
  {
    id: "us-1",
    category: "Schedule & Timings",
    question:
      "What time zones do you cover for online Quran classes in the USA?",
    answer:
      "We schedule 1-on-1 lessons across all US time zones—Eastern (EST), Central (CST), Mountain (MST), and Pacific (PST)—with convenient weekday after-school evenings and Saturday/Sunday weekend slots.",
  },
  {
    id: "us-2",
    category: "Pricing & Tuition",
    question:
      "How much do online Quran classes cost per month in the United States?",
    answer:
      "Monthly tuition is billed transparently in USD ($) with packages for 2, 3, or 5 days per week, no long-term contracts, and family discounts for multiple siblings. You can experience a free 1-on-1 trial session before enrolling.",
  },
  {
    id: "us-3",
    category: "Adult Classes",
    question:
      "Do you provide 1-on-1 online Quran classes for adults in the US?",
    answer:
      "Yes, many of our US students are working professionals and college students learning Quran reading, Tajweed, or Tafseer at their own pace with private 1-on-1 male or female instructors.",
  },
  {
    id: "us-4",
    category: "Courses & Levels",
    question: "How do you keep kids engaged during online Quran lessons?",
    answer:
      "Our 30-minute interactive 1-on-1 sessions are tailored for children ages 4 and up, combining Noorani Qaida, practical Tajweed, daily Duas, and regular progress feedback for parents.",
  },
  {
    id: "us-5",
    category: "Getting Started",
    question: "What do we need to start a free trial class?",
    answer:
      "Simply book your preferred time slot on our website—no credit card is required for the trial. You only need a computer, iPad, or phone with Zoom or Microsoft Teams installed.",
  },
  {
    id: "us-6",
    category: "Flexibility",
    question:
      "Are female Quran teachers available for sisters and young children?",
    answer:
      "Yes, we have experienced, English-fluent female Quran tutors available for sisters and kids, and you can switch tutors or adjust your weekly schedule anytime.",
  },
];

export const UAE_FAQS: FAQItem[] = [
  {
    id: "uae-1",
    category: "Schedule & Timings",
    question: "Do your class timings fit UAE school and weekend schedules?",
    answer:
      "Yes, our classes are tailored around Gulf Standard Time (GST) for families in Dubai, Abu Dhabi, Sharjah, and across the Emirates, including afternoon after-school hours, evening sessions, and Friday–Sunday slots.",
  },
  {
    id: "uae-2",
    category: "Pricing & Tuition",
    question: "What are the monthly fees for online Quran classes in the UAE?",
    answer:
      "We offer affordable monthly packages in AED with flexible weekly frequencies (2, 3, or 5 classes per week) and sibling discounts. Every new student receives a free 1-on-1 trial lesson before choosing a plan.",
  },
  {
    id: "uae-3",
    category: "Courses & Languages",
    question: "What languages do your Quran and Arabic tutors speak?",
    answer:
      "Our certified tutors teach fluently in English, Arabic, and Urdu, making lessons accessible for both expat families and Arabic-speaking households across the UAE.",
  },
  {
    id: "uae-4",
    category: "Adult Classes",
    question: "Can adults in the UAE join private Tajweed or Hifz classes?",
    answer:
      "Yes, we provide personalized 1-on-1 Quran recitation, advanced Tajweed, and Hifz-ul-Quran programs for adults with flexible early-morning or late-evening GST slots.",
  },
  {
    id: "uae-5",
    category: "Getting Started",
    question: "How are the live 1-on-1 classes conducted?",
    answer:
      "Each student learns in a dedicated 1-on-1 live video session on Zoom or Microsoft Teams using interactive screen sharing, allowing the tutor to listen closely and correct pronunciation in real time.",
  },
  {
    id: "uae-6",
    category: "Flexibility",
    question: "What happens if we travel or miss a scheduled lesson?",
    answer:
      "With advance notice, missed classes can be rescheduled at no extra cost, and you can easily pause or adjust your class timings during school holidays or travel.",
  },
];

export const AUDIENCE_CARDS = [
  {
    id: "adults",
    audience: "adults",
    highlighted: true,
    badge: "Most popular",
    heading: "Online Quran Classes for Adults",
    tagline: "It's never too late to start.",
    desc: "Learn the Quran online from the very first letter, or refine your Tajweed with a certified tutor. 1-on-1 lessons fit around your work and family.",
    points: [
      "Start from zero, no experience needed",
      "1-on-1 only, no group pressure",
      "Evening and weekend timings",
      "Choose a male or female tutor",
    ],
    buttonText: "Book your free trial",
    buttonVariant: "filled",
    href: "/book-trial?audience=adults",
    imageAlt: "Adult learning Quran online with a tutor",
  },
  {
    id: "kids",
    audience: "kids",
    highlighted: false,
    badge: null,
    heading: "Online Quran Classes for Kids",
    tagline: "A gentle start for your child.",
    desc: "Give your child a patient, friendly introduction to Noorani Qaida and Quran reading. Short 1-on-1 online sessions fit around school, and you always know who is teaching.",
    points: [
      "Patient, encouraging tutors",
      "Short sessions that suit school days",
      "You choose a male or female tutor",
      "Learn safely from home",
    ],
    buttonText: "Book a free trial for your child",
    buttonVariant: "outline",
    href: "/book-trial?audience=kids",
    imageAlt: "Child learning Noorani Qaida online",
  },
  {
    id: "seniors",
    audience: "seniors",
    highlighted: false,
    badge: null,
    heading: "Online Quran Classes for Seniors",
    tagline: "Learn at your own pace.",
    desc: "Calm, unhurried online Quran tuition for older learners. Begin with the first letters, or improve your recitation, at a pace that feels comfortable.",
    points: [
      "Unhurried, step-by-step lessons",
      "Start from the very first letter",
      "Flexible timings",
      "Male or female tutor",
    ],
    buttonText: "Book a free trial",
    buttonVariant: "outline",
    href: "/book-trial?audience=seniors",
    imageAlt: "Senior learner reciting the Quran online",
  },
];
