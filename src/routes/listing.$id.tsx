import { createFileRoute } from "@tanstack/react-router";
import ListingDetails from "@/pages/marketplace/ListingDetails";

export const Route = createFileRoute("/listing/$id")({
  component: ListingDetails,
  head: () => ({
    meta: [
      { title: "Lot Details | Stock & Scale" },
      { name: "description", content: "Full quality report, pricing breakdown and live bid history for a verified produce lot." },
      { property: "og:title", content: "Lot Details | Stock & Scale" },
      { property: "og:description", content: "Full quality report, pricing breakdown and live bid history for a verified produce lot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
