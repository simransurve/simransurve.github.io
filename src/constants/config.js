// Message already typed in WhatsApp when a visitor taps a booking button
const BOOKING_MESSAGE = `Hello Simran, I would like to book a session.

*Name:*
*Age:*
*City:*
*Session for:* (Individual / Couple / Family / Assessment / Career)
*Session type:* (Online / Pune clinic)
*Preferred day and time:*
*What I would like help with (optional):*

Thank you!`;

export const CONTACT_INFO = {
  email: "simransurve15@gmail.com",
  phone: "+91 9309145700",
  phoneRaw: "+919309145700",
  booking: `https://wa.me/919309145700?text=${encodeURIComponent(BOOKING_MESSAGE)}`,
  linkedin:
    "https://www.linkedin.com/in/simran-surve-5a95301a5/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B%2FqxP5qspSFyeQZ01%2BwNkxA%3D%3D",
  instagram: "https://www.instagram.com/therapy_withsimran/",
};

export const THERAPIST_INFO = {
  name: "SIMRAN SURVE",
  title: "Psychotherapist & Counsellor",
  credentials: "Clinical Psychology • 8+ Years Experience",
  bio: "Professional Online Therapy for Meaningful Change",
  features: [
    "✓ Confidential & Secure",
    "✓ Flexible Scheduling",
    "✓ Global Clients",
  ],
  qualifications: [
    "MSc in Clinical Psychology from [University Name]",
    "Registered member of [Professional Body]",
    "Specialized training in CBT, Psychodynamic, and Humanistic therapy",
    "GDPR & HIPAA compliant practice",
  ],
};

export const SERVICES = [
  {
    id: 1,
    area: "assessments",
    title: "Psychometric Testing",
    description:
      "Start your journey with scientifically validated psychological assessments to understand your personality traits, cognitive abilities, emotional intelligence, and behavioral patterns. Detailed reports provide actionable insights for personal growth and effective treatment planning.",
  },
  {
    id: 2,
    area: "assessments",
    title: "Psychological Assessment & Diagnosis",
    description:
      "Gain deep insights into your mind with comprehensive, evidence-based assessments that guide accurate diagnosis and personalized treatment strategies.",
  },
  {
    id: 3,
    area: "individuals",
    title: "Individual Therapy & Counselling",
    description:
      "A safe, judgment-free space to share, heal, and grow. Work through your thoughts, emotions, and challenges with personalized one-on-one support tailored to your needs.",
  },
  {
    id: 4,
    area: "individuals",
    title: "Trauma & Inner Child Healing",
    description:
      "Heal past wounds, rebuild emotional safety, and reconnect with your true self through guided therapy that addresses deep-rooted patterns and childhood experiences.",
  },
  {
    id: 5,
    area: "couples",
    title: "Pre-Marital Counselling",
    description:
      "Build a strong foundation before marriage by understanding expectations, improving communication, and aligning on shared life goals.",
  },
  {
    id: 6,
    area: "couples",
    title: "Couple's Therapy",
    description:
      "Improve communication, rebuild trust, and strengthen your relationship with guided support for both partners.",
  },
  {
    id: 7,
    area: "couples",
    title: "Marriage Counselling",
    description:
      "Navigate conflicts, reconnect emotionally, and build a stronger, healthier marriage with professional guidance through challenging phases.",
  },
  {
    id: 8,
    area: "couples",
    title: "Family Counselling",
    description:
      "Resolve family conflicts, improve communication patterns, and create a more supportive and harmonious family environment for all members.",
  },
  {
    id: 9,
    area: "individuals",
    title: "Group Therapy & Support Groups",
    description:
      "Connect with others facing similar challenges, share experiences, and heal together in a safe and understanding community environment.",
  },
  {
    id: 10,
    area: "career",
    title: "Career Counselling",
    description:
      "Discover your strengths, explore career options aligned with your values, and build a clear, confident path toward professional fulfillment.",
  },
  {
    id: 11,
    area: "career",
    title: "Corporate Wellness Training",
    description:
      "Improve workplace wellbeing and productivity with programs on stress management, leadership development, and healthy team dynamics.",
  },
  {
    id: 12,
    area: "career",
    title: "Mental Health Awareness Programs",
    description:
      "Workshops and sessions for schools and organizations to promote mental health awareness, reduce stigma, and build supportive communities.",
  },
];

// The four groups used in the hero and services sections
export const HELP_AREAS = [
  {
    id: "couples",
    icon: "heart",
    title: "Couples & Family",
    description: "Pre-marital, couple, marriage & family counselling",
  },
  {
    id: "individuals",
    icon: "person",
    title: "Individuals",
    description: "Therapy, trauma & inner child healing, group support",
  },
  {
    id: "assessments",
    icon: "clipboard",
    title: "Assessments",
    description: "Psychometric testing & psychological assessment",
  },
  {
    id: "career",
    icon: "briefcase",
    title: "Career & Workplace",
    description: "Career counselling, corporate wellness, awareness talks",
  },
];

export const AVAILABILITY = {
  hours: "10 AM - 6 PM (IST)",
  days: "All Days"
};

export const COPY_YEAR = new Date().getFullYear();
