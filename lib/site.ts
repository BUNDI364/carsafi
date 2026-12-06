// ✏️ EDIT THIS FILE to customise the whole website.

export const site = {
  name: "Carsafi",
  tagline: "Your car, safe in expert hands.",
  description:
    "Carsafi offers car washing, servicing, repairs and diagnostics. Book online in a minute and we will confirm on WhatsApp.",
  city: "Nairobi-Kenya", // ✏️ change to your real service location
  // WhatsApp number in international format, digits only (no + or spaces).
  // ✏️ Replace with the real business number before going live.
  whatsapp: "254768656248",
  phoneDisplay: "+254 768656248", // ✏️ shown on the page
  email: "jackbillyy597@gmail.com", // ✏️ replace
  hours: "Sunday–Friday: 7:30 AM – 6:00 PM",
};

export type Service = {
  id: string;
  icon: string;
  title: string;
  blurb: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "wash",
    icon: "🚿",
    title: "Car Wash & Detailing",
    blurb: "From a quick exterior wash to a full interior and exterior detail.",
    points: ["Exterior wash and dry", "Interior vacuum and wipe-down", "Polish and wax options"],
  },
  {
    id: "service",
    icon: "🛢️",
    title: "Servicing & Oil Change",
    blurb: "Regular servicing keeps your car reliable and your repair bills lower.",
    points: ["Engine oil and filter change", "Fluid and brake checks", "Service history notes"],
  },
  {
    id: "repairs",
    icon: "🔧",
    title: "Mechanical Repairs",
    blurb: "Honest diagnosis and repair of engine, suspension, brakes and more.",
    points: ["Brakes and suspension", "Clutch, gearbox and engine work", "Clear quote before we start"],
  },
  {
    id: "diagnostics",
    icon: "🖥️",
    title: "Diagnostics",
    blurb: "Warning light on? We find the cause before we recommend a fix.",
    points: ["Computer fault code scan", "Battery and charging check", "Written findings"],
  },
  {
    id: "tyres",
    icon: "🛞",
    title: "Tyres & Alignment",
    blurb: "Safer handling and longer tyre life with correct fitting and balance.",
    points: ["Tyre fitting and balancing", "Wheel alignment", "Puncture repair"],
  },
  {
    id: "body",
    icon: "🎨",
    title: "Body Work & Paint",
    blurb: "Dents, scratches and paint touch-ups handled with care.",
    points: ["Dent and scratch repair", "Paint touch-up", "Free damage assessment"],
  },
];

export const steps = [
  { n: "1", title: "Book online", text: "Choose a service and a day. It takes about a minute." },
  { n: "2", title: "We confirm", text: "We reply on WhatsApp to confirm the time and answer questions." },
  { n: "3", title: "Drop off your car", text: "Bring it in. We check it and agree a clear quote before any work starts." },
  { n: "4", title: "Pick up and drive", text: "We message you when it is ready. No surprises on the bill." },
];

export const faqs = [
  {
    q: "Do I need an appointment?",
    a: "Booking helps us give you a time slot and avoid waiting, but ask us on WhatsApp if you need urgent help.",
  },
  {
    q: "Will you quote me before starting work?",
    a: "Yes. We inspect the car, explain the problem, and agree the price with you first.",
  },
  {
    q: "How do I pay?",
    a: "Tell us your preferred payment method when we confirm your booking.",
  },
];
