import { createFileRoute } from "@tanstack/react-router";
import AdminDashboard from "@/pages/admin/AdminDashboard";

export const Route = createFileRoute("/admin/dashboard")({
  component: AdminDashboard,
  head: () => ({
    meta: [
      { title: "Admin Console | Stock & Scale" },
      { name: "description", content: "Platform-wide oversight of grading integrity, trades and ledger health." },
      { property: "og:title", content: "Admin Console | Stock & Scale" },
      { property: "og:description", content: "Platform-wide oversight of grading integrity, trades and ledger health." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
