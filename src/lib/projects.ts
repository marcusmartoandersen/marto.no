export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  longDescription: string;
  coverImage: string;
  images: string[];
  tags: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "brand-identity-one",
    title: "Brand Identity — Studio One",
    category: "Branding",
    year: "2024",
    description: "A complete visual identity for a contemporary architecture studio.",
    longDescription:
      "Full brand system including logo, typography, colour palette, stationery, and digital guidelines for a Scandinavian architecture practice. The goal was a refined, minimal aesthetic that would age well across both print and screen.",
    coverImage: "/images/projects/brand-identity-one-cover.jpg",
    images: [
      "/images/projects/brand-identity-one-1.jpg",
      "/images/projects/brand-identity-one-2.jpg",
    ],
    tags: ["Branding", "Identity", "Print"],
  },
  {
    slug: "ecommerce-redesign",
    title: "E-Commerce Redesign — Norde",
    category: "UI/UX",
    year: "2024",
    description: "A ground-up redesign of a Nordic outdoor gear store.",
    longDescription:
      "Redesigned the full shopping experience — from landing page to checkout — with a focus on performance, clarity, and conversion. Introduced a dark-mode-first design language and a modular component library used by the engineering team.",
    coverImage: "/images/projects/ecommerce-cover.jpg",
    images: [
      "/images/projects/ecommerce-1.jpg",
      "/images/projects/ecommerce-2.jpg",
    ],
    tags: ["UI Design", "UX Research", "E-Commerce"],
  },
  {
    slug: "editorial-layout",
    title: "Editorial — Forma Magazine",
    category: "Editorial",
    year: "2023",
    description: "Art direction and layout design for a quarterly design publication.",
    longDescription:
      "Designed a six-issue series of a print and digital design magazine. Each issue had a distinct theme while maintaining a cohesive grid system and typographic language. Collaborated with photographers and illustrators across Europe.",
    coverImage: "/images/projects/editorial-cover.jpg",
    images: [
      "/images/projects/editorial-1.jpg",
      "/images/projects/editorial-2.jpg",
    ],
    tags: ["Editorial", "Print", "Art Direction"],
  },
  {
    slug: "app-design",
    title: "Mobile App — Sova Sleep",
    category: "UI/UX",
    year: "2023",
    description: "Sleep tracking app with a calm, distraction-free interface.",
    longDescription:
      "Designed the complete UI and interaction flow for a sleep wellness app. Prioritised accessibility and a low-stimulus visual environment appropriate for bedtime use. Delivered a full design system in Figma including motion specs.",
    coverImage: "/images/projects/app-cover.jpg",
    images: [
      "/images/projects/app-1.jpg",
      "/images/projects/app-2.jpg",
    ],
    tags: ["Mobile", "UI Design", "Design System"],
    link: "https://example.com",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
