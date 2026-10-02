import { createFileRoute } from "@tanstack/react-router";
import NewListingWizard from "@/pages/reviewer/NewListingWizard";

export const Route = createFileRoute("/reviewer/new-listing")({
  component: NewListingWizard,
  head: () => ({
    meta: [
      { title: "New Lot Intake | Stock & Scale" },
      { name: "description", content: "Guided intake: weigh, photograph, grade and publish a verified produce lot." },
      { property: "og:title", content: "New Lot Intake | Stock & Scale" },
      { property: "og:description", content: "Guided intake: weigh, photograph, grade and publish a verified produce lot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
