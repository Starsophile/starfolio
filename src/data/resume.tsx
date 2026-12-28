import { Icons } from "@/components/icons";
import { House, Library, Mail } from "lucide-react";
import { CONFIG } from "./config";

const email = "contact@rishidecodes.me";

export const DATA = {
  name: "Rishi Parmar",
  url: CONFIG.site.url,
  description: "Independent research on India's smartphone market: portfolio strategy, pricing, cameras and supply chain, by Rishi Parmar.",
  ogImage: "/og_image.png",
  navbar: [
    { href: "/", icon: House, label: "Home" },
    { href: "/mywork", icon: Library, label: "My Work" },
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
        url: "https://www.linkedin.com/in/rishiparmar01",
        icon: Icons.linkedin,
        navbar: true,
      },
    },
  },
};
