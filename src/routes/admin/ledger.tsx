import { createFileRoute } from "@tanstack/react-router";
import LedgerVerification from "@/pages/admin/LedgerVerification";

export const Route = createFileRoute("/admin/ledger")({
  component: LedgerVerification,
  head: () => ({
    meta: [
      { title: "Ledger Verification | Stock & Scale" },
      { name: "description", content: "Re-run SHA-256 chain verification across every recorded transaction." },
      { property: "og:title", content: "Ledger Verification | Stock & Scale" },
      { property: "og:description", content: "Re-run SHA-256 chain verification across every recorded transaction." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
