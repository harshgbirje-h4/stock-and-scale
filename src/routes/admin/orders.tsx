import { createFileRoute } from "@tanstack/react-router";
import AdminOrders from "@/pages/admin/AdminOrders";

export const Route = createFileRoute("/admin/orders")({
  component: AdminOrders,
  head: () => ({
    meta: [
      { title: "All Transactions | Stock & Scale" },
      { name: "description", content: "Completed trades across the platform with values and ledger references." },
      { property: "og:title", content: "All Transactions | Stock & Scale" },
      { property: "og:description", content: "Completed trades across the platform with values and ledger references." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
