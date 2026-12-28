/**
 * Single place for everything that still needs a real value from LMM.
 * Search the repo for "TODO(LMM)" to find every placeholder.
 */
export const site = {
  name: "LMM",
  legalName: "La'vitta Marketing Management",
  url: "https://www.lavittamm.com",
  // Connection call page, taken from the LMM 2027 proposal (the "Schedule A Connection Call" button).
  bookingUrl: "https://calendly.com/lavitamm/connection-call",
  // TODO(LMM): confirm public contact details
  email: "",
  instagram: "",
};

/** Open external booking pages in a new tab; keep in page anchors in the same tab. */
export const bookingLinkProps = site.bookingUrl.startsWith("http")
  ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
  : ({} as const);

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Team", href: "/#team" },
  { label: "Store", href: "/store" },
];
