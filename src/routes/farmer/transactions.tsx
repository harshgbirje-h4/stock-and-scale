import { createFileRoute } from "@tanstack/react-router";
import FarmerTransactions from "@/pages/farmer/FarmerTransactions";

export const Route = createFileRoute("/farmer/transactions")({
  component: FarmerTransactions,
  head: () => ({
    meta: [
      { title: "My Transactions | Stock & Scale" },
      { name: "description", content: "Completed sales, final prices and payout records for your produce." },
      { property: "og:title", content: "My Transactions | Stock & Scale" },
      { property: "og:description", content: "Completed sales, final prices and payout records for your produce." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
