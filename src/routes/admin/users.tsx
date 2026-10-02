import { createFileRoute } from "@tanstack/react-router";
import AdminUsers from "@/pages/admin/AdminUsers";

export const Route = createFileRoute("/admin/users")({
  component: AdminUsers,
  head: () => ({
    meta: [
      { title: "Users | Stock & Scale" },
      { name: "description", content: "Farmers, reviewers, mills and admins registered on the platform." },
      { property: "og:title", content: "Users | Stock & Scale" },
      { property: "og:description", content: "Farmers, reviewers, mills and admins registered on the platform." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
