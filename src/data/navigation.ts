export interface NavItem {
  label: string;
  to: string;
  /** Opens a document in a new tab rather than routing. */
  external?: boolean;
  /** Other paths that should mark this item active. */
  match?: string[];
}

export const primaryNav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/portfolio", match: ["/project/", "/work"] },
  { label: "About", to: "/about" },
  { label: "Lab", to: "/lab" },
  { label: "Contact", to: "/contact" },
  { label: "Resume", to: "/pdfs/Alex_chea_resume.pdf", external: true },
];
