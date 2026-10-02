import { createFileRoute } from "@tanstack/react-router";
import Login from "@/pages/auth/Login";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({
    meta: [
      { title: "Demo Login | Stock & Scale" },
      { name: "description", content: "Sign in as a Farmer, Reviewer, Mill or Admin to explore the Stock & Scale grading-to-payout journey." },
      { property: "og:title", content: "Demo Login | Stock & Scale" },
      { property: "og:description", content: "Sign in as a Farmer, Reviewer, Mill or Admin to explore the Stock & Scale grading-to-payout journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
