import { createFileRoute } from "@tanstack/react-router";
import { GmatTest } from "@/components/gmat-test";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tests/mini")({
  component: () => <GmatTest type="mini" />,
  head: () =>
    pageHead(
      "Free GMAT Mini Test | NailAdmits",
      "Take a free 24-question, 40-minute adaptive GMAT Mini test with section insights, an estimated score, and full answer explanations.",
      "/tests/mini",
    ),
});
