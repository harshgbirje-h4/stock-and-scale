import { createFileRoute } from "@tanstack/react-router";
import FarmerDashboard from "@/pages/farmer/FarmerDashboard";

export const Route = createFileRoute("/farmer/dashboard")({
  component: FarmerDashboard,
  head: () => ({
    meta: [
      { title: "Farmer Dashboard | Stock & Scale" },
      { name: "description", content: "Track your lots, live bids and payouts in one place." },
      { property: "og:title", content: "Farmer Dashboard | Stock & Scale" },
      { property: "og:description", content: "Track your lots, live bids and payouts in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
