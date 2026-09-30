// Centralized site configuration for production domain & metadata
// Set this to your confirmed production domain before launch, or configure via VITE_SITE_URL
export const PRODUCTION_URL =
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_SITE_URL) ||
  "https://mitesh-lathiya.com";

export const siteConfig = {
  name: "Mitesh Lathiya",
  title: "Mitesh Lathiya — Full Stack Developer",
  description:
    "Mitesh Lathiya is a full stack developer building scalable web applications, backend systems and digital products with Laravel, PHP, Node.js and React.",
  url: PRODUCTION_URL,
  ogImage: `${PRODUCTION_URL}/og-image.png`,
  links: {
    linkedin: "https://linkedin.com/in/mitesh-lathiya-4752a118",
  },
};
