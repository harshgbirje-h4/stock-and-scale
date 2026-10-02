import { createFileRoute } from "@tanstack/react-router";
import ContractView from "@/pages/shared/ContractView";

export const Route = createFileRoute("/contract/$transactionId")({
  component: ContractView,
  head: () => ({
    meta: [
      { title: "Digital Contract | Stock & Scale" },
      { name: "description", content: "Tamper-evident digital sale contract with SHA-256 ledger hash for a completed trade." },
      { property: "og:title", content: "Digital Contract | Stock & Scale" },
      { property: "og:description", content: "Tamper-evident digital sale contract with SHA-256 ledger hash for a completed trade." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
