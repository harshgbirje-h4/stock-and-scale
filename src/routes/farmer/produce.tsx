import { createFileRoute } from "@tanstack/react-router";
import FarmerProduce from "@/pages/farmer/FarmerProduce";

export const Route = createFileRoute("/farmer/produce")({
  component: FarmerProduce,
  head: () => ({
    meta: [
      { title: "My Produce | Stock & Scale" },
      { name: "description", content: "Every lot you have brought to a reviewer, with grade and bidding status." },
      { property: "og:title", content: "My Produce | Stock & Scale" },
      { property: "og:description", content: "Every lot you have brought to a reviewer, with grade and bidding status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
