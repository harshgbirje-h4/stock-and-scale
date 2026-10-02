import { createFileRoute } from "@tanstack/react-router";
import MyBids from "@/pages/buyer/MyBids";

export const Route = createFileRoute("/buyer/my-bids")({
  component: MyBids,
  head: () => ({
    meta: [
      { title: "My Bids | Stock & Scale" },
      { name: "description", content: "Every bid you have placed, with live outbid and acceptance status." },
      { property: "og:title", content: "My Bids | Stock & Scale" },
      { property: "og:description", content: "Every bid you have placed, with live outbid and acceptance status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
