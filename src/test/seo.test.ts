import { describe, expect, it } from "vitest";
import { pageHead, SOCIAL_DESCRIPTION } from "@/lib/seo";

describe("pageHead social metadata", () => {
  it("uses the shared social description while preserving page metadata", () => {
    const title = "Example page | NailAdmits";
    const description = "Page-specific search description.";
    const head = pageHead(title, description, "/example");

    expect(head.meta).toContainEqual({ name: "description", content: description });
    expect(head.meta).toContainEqual({ property: "og:title", content: title });
    expect(head.meta).toContainEqual({
      property: "og:description",
      content: SOCIAL_DESCRIPTION,
    });
    expect(head.meta).toContainEqual({ name: "twitter:title", content: title });
    expect(head.meta).toContainEqual({
      name: "twitter:description",
      content: SOCIAL_DESCRIPTION,
    });
    expect(
      head.meta.filter((tag) => "property" in tag && tag.property === "og:description"),
    ).toHaveLength(1);
    expect(
      head.meta.filter((tag) => "name" in tag && tag.name === "twitter:description"),
    ).toHaveLength(1);
    expect(head.links).toEqual([{ rel: "canonical", href: "https://nailadmits.com/example" }]);
  });
});
