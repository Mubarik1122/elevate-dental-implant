export const brand = {
  name: "Elevate Dental Implant Centre",
  shortName: "Elevate",
  tagline: "Precision implant dentistry across British Columbia’s Lower Mainland.",
  email: "info@elevatedentalimplant.ca",
  phone: "604-533-0086",
  phoneHref: "tel:+16045330086",
};

export const navLinks = [
  { label: "Implants", href: "#implants" },
  { label: "Process", href: "#process" },
  { label: "Doctors", href: "#doctors" },
  { label: "Locations", href: "#locations" },
  { label: "FAQ", href: "#faq" },
];

export const heroSlides = [
  {
    id: "elevate",
    image: "/assets/hero/hero-bg-new.jpg",
    eyebrow: "Elevate Dental Implant Centre",
    title: "Implant care,",
    accent: "elevated.",
    description:
      "Precision implant dentistry across British Columbia’s Lower Mainland — premium results at three clinics you already trust.",
    cta: { label: "Book a Free Consultation", href: "#book" },
    secondary: { label: "Explore Implants", href: "#implants" },
  },
  {
    id: "restore",
    image: "/assets/misc/consulting.webp",
    eyebrow: "Elevate Dental Implant Centre",
    title: "Restore more",
    accent: "than a smile.",
    description:
      "From single-tooth implants to full-mouth rehabilitation — planned with clarity, delivered with clinical calm.",
    cta: { label: "Start Your Consultation", href: "#book" },
    secondary: { label: "See Our Process", href: "#process" },
  },
  {
    id: "centres",
    image: "/assets/locations/langley.png",
    eyebrow: "Elevate Dental Implant Centre",
    title: "Three centres.",
    accent: "One standard.",
    description:
      "Latimer, Nordel Crossing, and New Smile — united under Elevate for implant care across the Lower Mainland.",
    cta: { label: "Find a Centre", href: "#locations" },
    secondary: { label: "Book Now", href: "#book" },
  },
  {
    id: "doctors",
    image: "/assets/team/team-group.png",
    eyebrow: "Elevate Dental Implant Centre",
    title: "Guided by",
    accent: "trusted doctors.",
    description:
      "Experienced clinicians who listen first, plan precisely, and restore lasting confidence — not just teeth.",
    cta: { label: "Meet Our Doctors", href: "#doctors" },
    secondary: { label: "Book Consultation", href: "#book" },
  },
];

export const services = [
  {
    id: "single",
    number: "01",
    title: "Single Tooth Implants",
    tag: "Precision replacement",
    description:
      "Replace one missing tooth with a titanium implant and custom crown that looks, feels, and functions like your natural tooth.",
    image: "/assets/misc/consulting.webp",
  },
  {
    id: "multiple",
    number: "02",
    title: "Multiple Implants",
    tag: "Strategic restoration",
    description:
      "Restore several missing teeth with strategically placed implants — no bridges that compromise healthy neighbouring teeth.",
    image: "/assets/locations/surrey.png",
  },
  {
    id: "full-arch",
    number: "03",
    title: "Full-Arch Rehabilitation",
    tag: "All-on-X · Full mouth",
    description:
      "All-on-X and full-mouth solutions for patients seeking a permanent, confident smile — often completed in fewer visits.",
    image: "/assets/locations/langley.png",
  },
  {
    id: "bone",
    number: "04",
    title: "Bone Grafting & Sinus Lift",
    tag: "Foundation first",
    description:
      "Rebuild the foundation when bone volume is limited, so implant placement is stable, predictable, and long-lasting.",
    image: "/assets/locations/new-westminster.png",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Private Consultation",
    detail:
      "Digital imaging, clinical assessment, and a clear conversation about goals, timelines, and investment.",
    duration: "60 min",
  },
  {
    step: "02",
    title: "Custom Treatment Plan",
    detail:
      "A precise surgical and restorative plan tailored to your anatomy — shared in plain language, not jargon.",
    duration: "Mapped for you",
  },
  {
    step: "03",
    title: "Guided Placement",
    detail:
      "Implants placed with meticulous care in a modern clinical environment across our three BC centres.",
    duration: "Day of surgery",
  },
  {
    step: "04",
    title: "Final Restoration",
    detail:
      "Your custom crown, bridge, or full-arch prosthesis is seated — natural aesthetics, lasting function.",
    duration: "Your new smile",
  },
];

export const doctors = [
  {
    name: "Dr. Brian Jung",
    role: "General Dentist",
    location: "Surrey · Nordel Crossing",
    image: "/assets/team/dr-brian-jung.jpg",
    bio: "Focused on thoughtful, patient-centred care — from foundational dentistry to implant pathways.",
    experience: "15+ years",
    focus: ["Family dentistry", "Implant pathways", "Patient education"],
    highlight: "Known for calm chairside manner and clear treatment planning.",
  },
  {
    name: "Dr. Niloufar Koohestanian",
    role: "Cosmetic Dentist",
    location: "New Westminster · New Smile",
    image: "/assets/team/dr-niloufar-koohestanian.jpg",
    bio: "Combines clinical precision with aesthetic sensibility for natural, confident smile outcomes.",
    experience: "Decade+ clinical",
    focus: ["Smile design", "Cosmetic dentistry", "Implant aesthetics"],
    highlight: "Blends artistry and precision for natural-looking restorations.",
  },
];

export const experienceStats = [
  { value: "15+", label: "Years of clinical excellence" },
  { value: "10k+", label: "Patients cared for" },
  { value: "3", label: "BC treatment centres" },
  { value: "4.9", label: "Average patient rating" },
];

export const locations = [
  {
    id: "langley",
    clinic: "Latimer Dental & Implant",
    city: "Langley",
    address: "20020 84 Ave A105, Langley Twp, BC V2Y 5K9",
    phone: "604-533-0086",
    phoneHref: "tel:+16045330086",
    image: "/assets/locations/langley.png",
    hours: [
      "Tue 9:00 AM – 5:00 PM",
      "Wed–Thu 11:00 AM – 7:00 PM",
      "Fri–Sat 9:00 AM – 5:00 PM",
    ],
  },
  {
    id: "surrey",
    clinic: "Nordel Crossing Dental Centre",
    city: "Surrey",
    address: "12080 Nordel Way #205, Surrey, BC V3W 1P6",
    phone: "604-594-3344",
    phoneHref: "tel:+16045943344",
    image: "/assets/locations/surrey.png",
    hours: [
      "Mon–Tue 9:00 AM – 6:00 PM",
      "Wed–Thu 11:00 AM – 8:00 PM",
      "Fri–Sat 9:00 AM – 4:00 PM",
    ],
  },
  {
    id: "new-westminster",
    clinic: "New Smile Dental & Implant",
    city: "New Westminster",
    address: "42 6th St #105, New Westminster, BC V3L 2Z2",
    phone: "604-521-9988",
    phoneHref: "tel:+16045219988",
    image: "/assets/locations/new-westminster.png",
    hours: ["Mon–Sat 9:00 AM – 5:00 PM"],
  },
];

export const testimonials = [
  {
    quote:
      "The team made my implant procedure so comfortable. My new smile looks completely natural — I wish I had done this years ago.",
    name: "Jennifer M.",
    detail: "Dental Implants · Langley",
  },
  {
    quote:
      "From consultation to final crown, everything was explained clearly. Professional, calm, and genuinely attentive.",
    name: "David R.",
    detail: "Single Implant · Surrey",
  },
  {
    quote:
      "I was nervous about full-mouth work. Elevate’s doctors walked me through every step. The result exceeded what I expected.",
    name: "Amrita S.",
    detail: "Full-Arch · New Westminster",
  },
];

export const faqs = [
  {
    q: "How long do dental implants last?",
    a: "With proper care, the implant fixture itself is designed to last a lifetime. The crown or prosthesis may need renewal after 10–15 years due to normal wear.",
  },
  {
    q: "Am I a candidate for dental implants?",
    a: "Most adults with healthy gums and adequate bone are candidates. If bone volume is limited, grafting or alternative protocols can often still make implants possible. A consultation with imaging confirms your options.",
  },
  {
    q: "Do you offer payment plans and insurance billing?",
    a: "Yes. We bill most major dental insurance plans and offer flexible financing options so treatment can fit your budget without surprises.",
  },
  {
    q: "How many visits does implant treatment take?",
    a: "A single implant typically involves consultation, placement, healing, and final restoration. Full-arch cases may consolidate steps. Your timeline is mapped clearly before treatment begins.",
  },
  {
    q: "Which location should I book?",
    a: "Implant consultations are available at Latimer (Langley), Nordel Crossing (Surrey), and New Smile (New Westminster). Choose the centre most convenient — care standards are consistent across all three.",
  },
];

export const trustStats = [
  { value: "15+", label: "Years of excellence" },
  { value: "4.9", label: "Average patient rating" },
  { value: "3", label: "Lower Mainland centres" },
  { value: "500+", label: "Patient reviews" },
];
