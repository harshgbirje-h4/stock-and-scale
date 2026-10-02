import { createFileRoute } from "@tanstack/react-router";
import FindGradingBox from "@/pages/farmer/FindGradingBox";

export const Route = createFileRoute("/farmer/find-box")({
  component: FindGradingBox,
});
