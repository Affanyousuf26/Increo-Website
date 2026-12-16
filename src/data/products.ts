import type { ImageMetadata } from "astro";
import kibaImage from "../assets/kiba.png";
import scoutImage from "../assets/scout.png";
// Only a tiny pre-pixelated teaser of BRAWN ships until launch; the clean photo stays out of the repository.
import brawnImage from "../assets/brawn-teaser.png";

export interface Product {
  index: string;
  name: string;
  category: string;
  descriptor: string;
  features: readonly string[];
  code: string;
  image: ImageMetadata;
  imageAlt: string;
  /** Set for products not yet released: the image is shown pixelated with this status tag. */
  status?: string;
}

export interface UpcomingProduct {
  index: string;
  name: string;
  category: string;
  code: string;
  tagline: string;
  status: string;
}

export const products: Product[] = [
  {
    index: "01",
    name: "KIBA",
    category: "FPV Kamikaze",
    descriptor: "5″ / 7″ / 10″ / 13″ variants",
    features: ["5 km Kamikaze Range", "1800 TVL RGB Resolution", "640 × 512 Thermal Resolution"],
    code: "FPV",
    image: kibaImage,
    imageAlt: "KIBA FPV kamikaze drone",
  },
  {
    index: "02",
    name: "SCOUT",
    category: "AI — ISR Quadcopter",
    descriptor: "Day & Night Object Detection",
    features: ["Swarm Compatible", "Anti-Spoof GPS", "Swappable EO-IR Payload"],
    code: "ISR",
    image: scoutImage,
    imageAlt: "SCOUT AI ISR quadcopter",
  },
  {
    index: "03",
    name: "BRAWN",
    category: "Heavy Payload Logistics",
    descriptor: "Modular Design",
    features: ["AI Enabled Precision Landing", "Swappable Payload", "Delivery / Winch / Dropping Mechanism"],
    code: "LOG",
    image: brawnImage,
    imageAlt: "Pixelated preview of the BRAWN heavy payload drone",
    status: "Coming soon",
  },
];

/** Shown as the full-width banner below the product cards. */
export const omni: UpcomingProduct = {
  index: "04",
  name: "OMNI",
  category: "Swarm Autonomy Stack",
  code: "SWARM",
  tagline: "The ultimate swarm fleet",
  status: "Coming soon",
};
