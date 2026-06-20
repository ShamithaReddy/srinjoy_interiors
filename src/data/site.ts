// Central content for Srinjoy Interiors. All copy is original.
// Testimonials are clearly labelled as illustrative placeholders.

export const SITE = {
  name: "Srinjoy Interiors",
  legalName: "Srinjoy Interior Design Studio",
  tagline: "Designing homes that grow with you",
  description:
    "Srinjoy Interiors is a full-home interior design studio. We take a home from the first sketch to the final styling, and we keep the whole process calm and clear.",
  url: "https://www.srinjoy-interiors.example",
  email: "hello@srinjoy-interiors.example",
  phonePrimary: "+91 90000 12345",
  phoneSecondary: "+91 90000 67890",
  cities: ["Hyderabad", "Bengaluru"],
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
    pinterest: "https://pinterest.com/",
  },
};

export const NAV = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Collections", href: "/collections" },
  { label: "Services", href: "/services" },
  { label: "Why Srinjoy", href: "/why-srinjoy" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const STATS = [
  { value: "1,200+", label: "Homes designed", note: "Built around how people actually live." },
  { value: "2.4M+", label: "Sq. ft. delivered", note: "Planned with care and finished properly." },
  { value: "12+ Years", label: "Of full-home work", note: "Experience you can lean on." },
  { value: "60+", label: "In-house specialists", note: "Designers, planners and makers." },
  { value: "75-Day", label: "Delivery promise", note: "Clear timelines, no guesswork." },
  { value: "10-Year", label: "Workmanship warranty", note: "Built to last, backed for years." },
];

export const PHILOSOPHY = [
  { title: "Daily Rhythms", body: "Rooms that suit your day, from the early morning light to a quiet evening." },
  { title: "Pet-Friendly Living", body: "Scratch-resistant surfaces and tough fabrics that hold up to paws and play." },
  { title: "Senior-Safe Comfort", body: "Clear layouts and steady, slip-aware flooring so moving around feels safe." },
  { title: "Built Around You", body: "Layouts based on how your family actually gathers and moves through the day." },
  { title: "Family-First Detail", body: "Proportions and finishes that fit your habits, not the other way around." },
];

export const SERVICES = [
  {
    slug: "full-home",
    title: "Full-Home Interiors",
    summary: "We design and build your entire home with one team and one timeline, so nothing falls through the cracks.",
    points: ["Space planning & 3D design", "Custom joinery & loose furniture", "Lighting, décor & styling", "On-site execution & handover"],
    media: "/media/room-living.svg",
  },
  {
    slug: "modular-kitchens",
    title: "Modular Kitchens",
    summary: "Hard-working kitchens with durable finishes and storage planned around how you actually cook.",
    points: ["Work-triangle planning", "Moisture-resistant cabinetry", "Smart corner & pantry storage", "Countertop & backsplash selection"],
    media: "/media/room-kitchen.svg",
  },
  {
    slug: "wardrobes-storage",
    title: "Wardrobes & Storage",
    summary: "Custom wardrobes and built-ins that keep clutter down and give everything a place.",
    points: ["Walk-in & sliding systems", "Internal organisation", "Integrated lighting", "Made-to-measure builds"],
    media: "/media/room-bedroom.svg",
  },
  {
    slug: "renovation",
    title: "Renovation & Remodel",
    summary: "We rework existing homes with as little disruption as possible: new layouts, surfaces and services.",
    points: ["Layout reconfiguration", "Surface & finish renewal", "Electrical & plumbing updates", "Phased, low-dust execution"],
    media: "/media/room-foyer.svg",
  },
  {
    slug: "styling",
    title: "Styling & Décor",
    summary: "The finishing layer of textiles, art, lighting and small objects that make a house feel like yours.",
    points: ["Soft-furnishing selection", "Art & accessory sourcing", "Lighting moods", "Seasonal refreshes"],
    media: "/media/room-study.svg",
  },
  {
    slug: "consultation",
    title: "Design Consultation",
    summary: "Not ready for a full project? Start with one consultation and walk away with a clear plan.",
    points: ["On-site or virtual", "Layout & material guidance", "Budget framework", "Prioritised next steps"],
    media: "/media/room-dining.svg",
  },
];

export const COLLECTIONS = [
  {
    slug: "modern-zen",
    name: "Modern Zen",
    media: "/media/collection-modern-zen.svg",
    blurb: "Clean lines, soft light and uncluttered corners that make for slower mornings.",
    forWhom: "For people who want calm and clarity at home, with natural materials and a bit of restraint.",
  },
  {
    slug: "warm-minimal",
    name: "Warm Minimal",
    media: "/media/collection-warm-minimal.svg",
    blurb: "Pared-back rooms warmed by texture, timber and a gentle, sunlit palette.",
    forWhom: "For minimalists who still want their home to feel soft, lived-in and welcoming.",
  },
  {
    slug: "art-deco-revival",
    name: "Art Deco Revival",
    media: "/media/collection-art-deco.svg",
    blurb: "Bold geometry, deep tones and confident metallics for rooms with real presence.",
    forWhom: "For homeowners drawn to symmetry, drama and a touch of glamour.",
  },
  {
    slug: "industrial-calm",
    name: "Industrial Calm",
    media: "/media/collection-industrial-calm.svg",
    blurb: "Concrete, metal and wood, softened into something you would actually want to live in.",
    forWhom: "For those who like honest materials balanced with everyday comfort.",
  },
  {
    slug: "earthen",
    name: "Earthen",
    media: "/media/collection-earthen.svg",
    blurb: "Terracotta, clay and sun-baked neutrals that bring grounded warmth indoors.",
    forWhom: "For people who want a home that feels rooted, tactile and calm.",
  },
];

export type Project = {
  slug: string;
  title: string;
  city: "Hyderabad" | "Bengaluru";
  area: string;
  typology: "2BHK" | "3BHK" | "4BHK" | "Villa";
  room: "Living Room" | "Kitchen" | "Bedroom" | "Dining" | "Foyer" | "Study";
  sqft: string;
  media: string;
  collection: string;
};

export const PROJECTS: Project[] = [
  { slug: "kondapur-calm-3bhk", title: "A Calm 3BHK in Kondapur", city: "Hyderabad", area: "Kondapur", typology: "3BHK", room: "Living Room", sqft: "1,650", media: "/media/room-living.svg", collection: "Modern Zen" },
  { slug: "gachibowli-warm-kitchen", title: "Warm Kitchen, Gachibowli", city: "Hyderabad", area: "Gachibowli", typology: "3BHK", room: "Kitchen", sqft: "1,480", media: "/media/room-kitchen.svg", collection: "Warm Minimal" },
  { slug: "jubilee-hills-villa", title: "Jubilee Hills Villa", city: "Hyderabad", area: "Jubilee Hills", typology: "Villa", room: "Dining", sqft: "3,600", media: "/media/room-dining.svg", collection: "Art Deco Revival" },
  { slug: "hsr-bedroom-retreat", title: "Bedroom Retreat, HSR", city: "Bengaluru", area: "HSR Layout", typology: "2BHK", room: "Bedroom", sqft: "1,150", media: "/media/room-bedroom.svg", collection: "Earthen" },
  { slug: "indiranagar-foyer", title: "Foyer Statement, Indiranagar", city: "Bengaluru", area: "Indiranagar", typology: "4BHK", room: "Foyer", sqft: "2,200", media: "/media/room-foyer.svg", collection: "Modern Zen" },
  { slug: "whitefield-study", title: "A Quiet Study, Whitefield", city: "Bengaluru", area: "Whitefield", typology: "3BHK", room: "Study", sqft: "1,720", media: "/media/room-study.svg", collection: "Industrial Calm" },
  { slug: "banjara-living", title: "Banjara Hills Living Room", city: "Hyderabad", area: "Banjara Hills", typology: "4BHK", room: "Living Room", sqft: "2,450", media: "/media/room-living-2.svg", collection: "Earthen" },
  { slug: "koramangala-bedroom", title: "Bedroom in Koramangala", city: "Bengaluru", area: "Koramangala", typology: "2BHK", room: "Bedroom", sqft: "1,080", media: "/media/room-bedroom-2.svg", collection: "Industrial Calm" },
];

export const PROCESS = [
  { step: "01", title: "Say hello", body: "A relaxed first chat to get to know you, your home and how you live." },
  { step: "02", title: "Plan together", body: "Meet your designer and agree on the direction for your space." },
  { step: "03", title: "See it come alive", body: "Layouts, materials and 3D views bring the whole home into focus." },
  { step: "04", title: "We build it", body: "A managed, low-disruption build turns the design into the real thing." },
  { step: "05", title: "Move in", body: "Final handover, styling, and support after you have settled in." },
];

export const DIFFERENTIATORS = [
  { title: "Personal over trendy", body: "We design around people, not passing patterns. Every layout and finish is tailored to your life, so the home still feels right years later." },
  { title: "Function-first planning", body: "There is a lot of planning behind the look. Ergonomics, storage and materials that hold up over time all sit underneath the design." },
  { title: "One accountable team", body: "Design and build sit under one roof, which means clearer timelines, fewer hand-offs and a single person to call." },
];

// NOTE: Illustrative placeholder testimonials. Replace with verified client quotes before launch.
export const TESTIMONIALS = [
  { quote: "From the first sketch to the last cushion, they really listened. The process stayed calm and we love how it turned out.", name: "Placeholder Client A", detail: "3BHK · Hyderabad" },
  { quote: "They got how we actually live. The kitchen alone changed our mornings, and they stuck to the timeline they gave us.", name: "Placeholder Client B", detail: "Villa · Bengaluru" },
  { quote: "Every corner has a reason behind it. It looks great and it works hard, which is exactly what we asked for.", name: "Placeholder Client C", detail: "4BHK · Hyderabad" },
  { quote: "Having one point of contact made it stress-free. We always knew what was happening and why.", name: "Placeholder Client D", detail: "2BHK · Bengaluru" },
];

export const FAQS = [
  { q: "What does Srinjoy Interiors include in its design services?", a: "Everything: space planning, design development, material selection, custom furniture, lighting, décor and the on-site work. Our team handles the details so the whole home comes together properly." },
  { q: "Do you design full homes or individual rooms?", a: "Full-home interiors are our main focus. Where the scope makes sense, we also take on key individual rooms. Either way, we make sure the design feels finished and complete." },
  { q: "How does the design process work?", a: "Your designer stays with you the whole way: getting to know how you live, shaping the concept, showing layouts and 3D views, picking materials and running the build. It is structured and easy to follow." },
  { q: "What is a typical project timeline?", a: "Once designs are approved, most full-home projects move into a roughly 75-day build phase. Timelines vary with design complexity, material choices and site conditions." },
  { q: "How much do interiors cost?", a: "Cost depends on home size, material preferences and scope. We set a clear budget with you early on, so there are no surprises later." },
  { q: "Do you offer custom furniture and built-in storage?", a: "Yes. We design custom kitchens, wardrobes and storage systems, along with loose furniture that fits the rest of the home." },
  { q: "Which cities do you work in?", a: "We currently offer full-home interior design in Hyderabad and Bengaluru, with in-house design and execution teams in both." },
  { q: "How do I get started?", a: "Book a consultation with our team. Share a few basic details about your home and we will take you through the next steps." },
];

export const TIMELINE = [
  { year: "2013", text: "Srinjoy Interiors is founded on a simple idea: a home should change along with the people living in it." },
  { year: "2016", text: "We open our first dedicated design studio and grow our in-house build team." },
  { year: "2019", text: "After crossing 500 delivered homes, we put our 75-day delivery promise in writing." },
  { year: "2022", text: "We expand into Bengaluru and bring the full-home approach to a second city." },
  { year: "2024", text: "We launch our Collections: five design styles for modern Indian homes." },
  { year: "2026", text: "We introduce LifeGrowth design, homes planned to adapt as life changes." },
];

export const TEAM = [
  { name: "Anika Sharma", role: "Principal Designer", media: "/media/team-anika.svg", bio: "Two decades of full-home work, with a soft spot for light, proportion and the small details that make a room feel personal." },
  { name: "Rohan Mehta", role: "Head of Execution", media: "/media/team-rohan.svg", bio: "Runs on-site delivery with a builder's eye, keeping timelines steady and quality high." },
  { name: "Meera Iyer", role: "Design Director", media: "/media/team-meera.svg", bio: "Leads our LifeGrowth approach, pairing design instinct with how families really use their homes." },
  { name: "Dev Anand", role: "Head of Studio", media: "/media/team-dev.svg", bio: "Builds the systems and culture that let designers do their best work." },
];

export const JOURNAL = [
  { slug: "designing-with-light", title: "Designing With Light: A Room-by-Room Guide", excerpt: "How natural and layered light changes the way a home feels, and a few simple ways to plan for it.", date: "2026-05-18", readMins: 6, media: "/media/journal-light.svg", category: "Guides" },
  { slug: "colour-that-lasts", title: "Choosing Colour That Lasts Beyond the Trend Cycle", excerpt: "A simple way to pick colours you will still like in five years, starting from undertones rather than trends.", date: "2026-04-02", readMins: 5, media: "/media/journal-color.svg", category: "Inspiration" },
  { slug: "small-spaces-big-living", title: "Small Spaces, Big Living: Storage Without the Clutter", excerpt: "Custom joinery, dual-purpose furniture and the planning that makes compact homes feel bigger.", date: "2026-02-21", readMins: 7, media: "/media/journal-small-space.svg", category: "Guides" },
];

export const STUDIOS = [
  { city: "Hyderabad", area: "Banjara Hills", address: "Road No. 12, Banjara Hills, Hyderabad 500034", phone: "+91 90000 12345", map: "https://maps.google.com/" },
  { city: "Hyderabad", area: "Kondapur", address: "Near Botanical Garden Road, Kondapur, Hyderabad 500084", phone: "+91 90000 12345", map: "https://maps.google.com/" },
  { city: "Bengaluru", area: "HSR Layout", address: "27th Main, Sector 2, HSR Layout, Bengaluru 560102", phone: "+91 90000 67890", map: "https://maps.google.com/" },
  { city: "Bengaluru", area: "Indiranagar", address: "100 Feet Road, Indiranagar, Bengaluru 560038", phone: "+91 90000 67890", map: "https://maps.google.com/" },
];

export const PARTNERS = ["Häfele", "Hettich", "Asian Paints", "Saint-Gobain", "Jaquar", "Philips", "Greenlam", "Kohler"];

export const PRESS = [
  { title: "Srinjoy Interiors named a studio to watch in South India", outlet: "Design Quarterly (illustrative)", href: "#" },
  { title: "Inside the studio rethinking the 75-day home delivery", outlet: "Home & Living (illustrative)", href: "#" },
  { title: "Five design languages for the modern Indian home", outlet: "The Interior Edit (illustrative)", href: "#" },
];
