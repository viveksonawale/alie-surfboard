export const MEGA_MENU_COLUMNS = [
  {
    title: "Foam Surfboards",
    href: "/surfboards/foam",
    items: [
      { label: "Soft-Top Beginners", href: "/surfboards/foam?style=beginner" },
      { label: "Funboards & Mid-Lengths", href: "/surfboards/foam?style=mid-length" },
      { label: "High-Volume Cruisers", href: "/surfboards/foam?style=cruiser" },
      { label: "All Foam Surfboards", href: "/surfboards/foam" },
    ],
  },
  {
    title: "Wooden Surfboards",
    href: "/surfboards/wooden",
    items: [
      { label: "Hollow Paulownia Longboards", href: "/surfboards/wooden?style=longboard", badge: "NEW" },
      { label: "Classic Twin-Fin Fish", href: "/surfboards/wooden?style=fish", badge: "BEST SELLER" },
      { label: "Hand-Shaped Single Fins", href: "/surfboards/wooden?style=single-fin" },
      { label: "Custom Commissions", href: "/contact?topic=custom-board" },
      { label: "All Wooden Surfboards", href: "/surfboards/wooden" },
    ],
  },
  {
    title: "Accessories",
    href: "/accessories",
    items: [
      { label: "Fins", href: "/accessories?category=fins" },
      { label: "Leashes", href: "/accessories?category=leashes" },
      { label: "Surf Bags", href: "/accessories?category=bags" },
      { label: "Wax & Traction", href: "/accessories?category=traction" },
      { label: "Wall Racks", href: "/accessories?category=racks" },
    ],
  },
];

export const MEGA_MENU_PROMO = {
  headline: "Not sure which board is right for you?",
  ctaLabel: "Explore All Boards",
  ctaHref: "/surfboards",
  imageSrc: "/images/decorative/mega-menu-promo.jpg",
  imageAlt: "Surfer carrying an Alie surfboard along the shoreline",
};

export const LEFT_NAV_LINKS = [
  { label: "Surfboards", href: "/surfboards", hasMegaMenu: true },
  { label: "Accessories", href: "/accessories" },
  { label: "About", href: "/about" },
];

export const RIGHT_NAV_LINKS = [{ label: "Contact", href: "/contact" }];

export const FOOTER_SHOP_LINKS = [
  { label: "All Surfboards", href: "/surfboards" },
  { label: "Foam Surfboards", href: "/surfboards/foam" },
  { label: "Wooden Surfboards", href: "/surfboards/wooden" },
  { label: "Accessories", href: "/accessories" },
  { label: "Cart", href: "/cart" },
];

export const FOOTER_COMPANY_LINKS = [
  { label: "Our Story", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Track Order", href: "/account/orders" },
  { label: "Account", href: "/account/profile" },
];

export const FOOTER_POLICY_LINKS = [
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const BRAND_CONTACT = {
  email: "support@aliesurboards.com",
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/alie.surfboards/",
    },
    {
      name: "X",
      href: "https://x.com/AlieSurfboards",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/aliesurfboards",
    },
  ],
};
