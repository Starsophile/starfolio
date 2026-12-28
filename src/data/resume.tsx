import { Icons } from "@/components/icons";
import { House, Library, Mail } from "lucide-react";
import { CONFIG } from "./config";

const email = "contact@rishidecodes.me";

export const DATA = {
  name: "Rishi Parmar",
  url: CONFIG.site.url,
  description: "Independent smartphone market research by Rishi Parmar — exploring consumer demand, competitive dynamics, and product strategy.",
  ogImage: "/og_image.png",
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/#research", icon: Library, label: "Research" },
  ],
  contact: {
    email,
    social: {
      Email: { name: "Email", url: `mailto:${email}`, icon: Mail, navbar: true },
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
