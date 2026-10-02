import { createFileRoute } from "@tanstack/react-router";
import AdminTrades from "@/pages/admin/AdminTrades";

export const Route = createFileRoute("/admin/trades")({
  component: AdminTrades,
  head: () => ({
    meta: [
      { title: "All Listings | Stock & Scale" },
      { name: "description", content: "Every lot on the platform with grade, floor price and bidding state." },
      { property: "og:title", content: "All Listings | Stock & Scale" },
      { property: "og:description", content: "Every lot on the platform with grade, floor price and bidding state." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
