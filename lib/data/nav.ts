export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: "Collections", href: "/products" },
  { label: "Wall Panels", href: "/wall-panels" },
  { label: "Design Studio", href: "/design-studio" },
  { label: "Projects", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  explore: [
    { label: "Collections", href: "/products" },
    // { label: "Products", href: "/products" },
    { label: "Gallery", href: "/gallery" },
    // { label: "Craftsmanship", href: "/craftsmanship" },
  ],
  company: [
    { label: "About", href: "/about" },
    // { label: "Sustainability", href: "/sustainability" },
    { label: "Contact", href: "/contact" },
  ],
  trade: [
    { label: "Request Samples", href: "/samples" },
    { label: "Floor Care", href: "/care" },  ],
};
