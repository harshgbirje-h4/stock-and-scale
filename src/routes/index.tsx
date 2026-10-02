import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/pages/LandingPage";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "Stock & Scale — Fair Grading, Fair Bidding, Fair Price" },
      {
        name: "description",
        content:
          "A farmer-to-mill marketplace with AI-verified grading, quality-adjusted MSP floor prices, live mill bidding and tamper-evident trade records.",
      },
      { property: "og:title", content: "Stock & Scale — Fair Grading, Fair Bidding, Fair Price" },
      {
        property: "og:description",
        content:
          "Verified grading, competitive mill bidding and MSP protection on every lot — from field to mill.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
