import { createFileRoute } from "@tanstack/react-router";
import NewListingWizard from "@/pages/reviewer/NewListingWizard";

export const Route = createFileRoute("/farmer/grading-box")({
  component: NewListingWizard,
});
