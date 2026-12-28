import { Icons } from "@/components/icons";
import { House, Library } from "lucide-react";
import { CONFIG } from "./config";

export const DATA = {
  name: "Rishi Parmar",
  url: CONFIG.site.url,
  description: "I’m an emerging independent market research analyst focused on consumer tech. I study how buyers shortlist products, how retailers influence the final choice and what that means for smartphone brands in India.",
  ogImage: "/og_image.png",
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/#research", icon: Library, label: "Research" },
  ],
  contact: {
    social: {
      X: {
        name: "X",
        url: "https://x.com/RishiDecodes",
        icon: Icons.x,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rishiparmar01/",
        icon: Icons.linkedin,
        navbar: true,
      },
    },
  },
};
