import { createFileRoute } from "@tanstack/react-router";
import GradingBoxManagement from "@/pages/admin/GradingBoxManagement";

export const Route = createFileRoute("/admin/grading-boxes")({
  component: GradingBoxManagement,
});
