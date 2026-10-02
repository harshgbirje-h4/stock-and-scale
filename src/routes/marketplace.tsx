import { createFileRoute } from "@tanstack/react-router";
import Marketplace from "@/pages/marketplace/Marketplace";

export const Route = createFileRoute("/marketplace")({
  component: Marketplace,
  head: () => ({
    meta: [
      { title: "Live Lot Marketplace | Stock & Scale" },
      { name: "description", content: "Browse verified, AI-graded produce lots with MSP-protected floor prices and live mill bidding." },
      { property: "og:title", content: "Live Lot Marketplace | Stock & Scale" },
      { property: "og:description", content: "Browse verified, AI-graded produce lots with MSP-protected floor prices and live mill bidding." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
