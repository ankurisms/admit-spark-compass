import { createFileRoute } from "@tanstack/react-router";
import { GmatTest } from "@/components/gmat-test";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tests/micro")({
  component: () => <GmatTest type="micro" />,
  head: () =>
    pageHead(
      "Free GMAT Micro Test | NailAdmits",
      "Take a free 10-question, 15-minute adaptive GMAT Micro test with an estimated 205–805 score, percentile, and full answer explanations.",
      "/tests/micro",
    ),
});
