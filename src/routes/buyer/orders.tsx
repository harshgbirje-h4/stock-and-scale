import { createFileRoute } from "@tanstack/react-router";
import BuyerOrders from "@/pages/buyer/BuyerOrders";

export const Route = createFileRoute("/buyer/orders")({
  component: BuyerOrders,
  head: () => ({
    meta: [
      { title: "Orders & Contracts | Stock & Scale" },
      { name: "description", content: "Won lots, digital contracts and payment status for your mill." },
      { property: "og:title", content: "Orders & Contracts | Stock & Scale" },
      { property: "og:description", content: "Won lots, digital contracts and payment status for your mill." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
