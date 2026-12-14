export const OPEN_GRAPH_DESCRIPTION = "Admissions consulting for top global schools. Free diagnostic GMAT tests and quick profile evaluation.";

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: OPEN_GRAPH_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
