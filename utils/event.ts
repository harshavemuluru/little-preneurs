// Everything event-specific lives here, so the next edition is a one-file change.
// `slug` is stored on every registration (entries.event) and keeps each
// event's guest list apart: change it for every new event.
export const EVENT = {
  slug: "kfest-asia-2027",
  name: "K-Fest Asia",
  edition: "Third Edition · Seoulful × Late Checkout",
  editionShort: "Third Edition",
  presenter: "Seoulful Pop Up × Late Checkout",
  dateLong: "Tuesday, 26 January 2027",
  dateShort: "26 January",
  hours: "11 AM – 11 PM",
  venue: "Akan",
  city: "Hyderabad",
  home: "/seoulful",
  logo: { src: "/assets/img/kfest-logo.webp", width: 655, height: 365 },
  ticketUrl: "https://in.bookmyshow.com/events/seoulful-pop-up-x-late-checkout-k-fest-asia/etgoyi1138",
  priceFrom: "₹249",
  // Flip to false to close the public form. This also controls whether the
  // public (unauthenticated) create endpoint is reachable — see proxy.ts.
  // Staff can always register from /staff/onboard.
  registrationOpen: true,
  closedTitle: "The guest list is closed.",
  closedNote: "Tickets are on BookMyShow, or message us and we'll help you from there.",
  guestInvite: "Add a guest to the list.",
  stallInvite: "Add a stall or brand.",
  // True when stalls are run by children (Littlepreneurs): the stall form then
  // also asks for the table type and each child's name and age.
  kidsStalls: false as boolean,
  categories: [
    "Food & beverages",
    "Fashion & hanbok",
    "K-beauty & skincare",
    "Jewellery & accessories",
    "K-pop merch & collectibles",
    "Stationery & gifting",
    "Art & craft",
    "Workshops & experiences",
    "Other",
  ],
  instagram: "@seoulfulpopup",
  contact: { name: "Late Checkout", phone: "+91 83634 92358", tel: "+918363492358", whatsapp: "918363492358" },
} as const;

export const CHILD_AGE = { min: 4, max: 16 } as const;

// Every event with registrations in the database, newest first.
export const EVENTS: { slug: string; label: string }[] = [
  { slug: EVENT.slug, label: EVENT.name },
  { slug: "littlepreneurs-s2", label: "Littlepreneurs S2" },
];

export const eventLabel = (slug: string | null | undefined) => EVENTS.find((e) => e.slug === slug)?.label ?? slug ?? "another event";

export const stallEnquiryUrl = `https://wa.me/${EVENT.contact.whatsapp}?text=${encodeURIComponent(
  `Hi! I'd like to book a stall at ${EVENT.name} (${EVENT.dateShort}, ${EVENT.venue}). My brand is: `
)}`;
