import { createFileRoute } from "@tanstack/react-router";
import BuyerDashboard from "@/pages/buyer/BuyerDashboard";

export const Route = createFileRoute("/buyer/dashboard")({
  component: BuyerDashboard,
  head: () => ({
    meta: [
      { title: "Mill Dashboard | Stock & Scale" },
      { name: "description", content: "Your bidding activity, wins and open contracts as a verified mill." },
      { property: "og:title", content: "Mill Dashboard | Stock & Scale" },
      { property: "og:description", content: "Your bidding activity, wins and open contracts as a verified mill." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
