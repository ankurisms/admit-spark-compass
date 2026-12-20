import { describe, expect, it } from "vitest";
import { pageHead, SOCIAL_DESCRIPTION } from "@/lib/seo";
import { Route as RootRoute } from "@/routes/__root";
import { Route as AboutRoute } from "@/routes/about";
import { Route as HomeRoute } from "@/routes/index";
import { Route as PricingRoute } from "@/routes/pricing";
import { Route as ProfileEvaluationRoute } from "@/routes/profile-evaluation";

describe("pageHead social metadata", () => {
  it("uses the route description for social metadata while preserving page metadata", () => {
    const title = "Example page | NailAdmits";
    const description = "Page-specific search description.";
    const head = pageHead(title, description, "/example");

    expect(head.meta).toContainEqual({ name: "description", content: description });
    expect(head.meta).toContainEqual({ property: "og:title", content: title });
    expect(head.meta).toContainEqual({
      property: "og:description",
      content: description,
    });
    expect(head.meta).toContainEqual({ name: "twitter:title", content: title });
    expect(head.meta).toContainEqual({
      name: "twitter:description",
      content: description,
    });
    expect(
      head.meta.filter((tag) => "property" in tag && tag.property === "og:description"),
    ).toHaveLength(1);
    expect(
      head.meta.filter((tag) => "name" in tag && tag.name === "twitter:description"),
    ).toHaveLength(1);
    expect(head.links).toEqual([{ rel: "canonical", href: "https://nailadmits.com/example" }]);
  });

  it("supports an explicit social description override", () => {
    const description = "Page-specific search description.";
    const socialDescription = "Custom social description.";
    const head = pageHead("Example page | NailAdmits", description, "/example", {
      socialDescription,
    });

    expect(head.meta).toContainEqual({ name: "description", content: description });
    expect(head.meta).toContainEqual({
      property: "og:description",
      content: socialDescription,
    });
    expect(head.meta).toContainEqual({
      name: "twitter:description",
      content: socialDescription,
    });
  });
});

describe("route social metadata", () => {
  it.each([
    [
      "home",
      HomeRoute,
      "Global MBA, MiM, and MiF admissions consulting with Ankur Bhatia. Application prep, interview coaching, free GMAT tests, and profile evaluation.",
    ],
    [
      "about",
      AboutRoute,
      "Meet Ankur Bhatia, HHL full-time MBA and founder of NailAdmits, helping candidates build thoughtful applications for leading global schools.",
    ],
    [
      "pricing",
      PricingRoute,
      "Simple NailAdmits pricing: application prep for 1, 3, or 5 schools, interview prep for up to five mocks, and custom admissions support.",
    ],
    [
      "profile evaluation",
      ProfileEvaluationRoute,
      "Get a private MBA or MiM profile-fit evaluation with target-tier benchmarks, four pillar indicators, practical next steps, and tailored support.",
    ],
  ])("uses the %s route description for OG and Twitter metadata", (_name, route, description) => {
    const head = route.options.head?.();

    expect(head?.meta).toContainEqual({ property: "og:description", content: description });
    expect(head?.meta).toContainEqual({ name: "twitter:description", content: description });
  });
});

describe("root social metadata fallback", () => {
  it("keeps the shared description for routes without route-level metadata", () => {
    const head = RootRoute.options.head?.();

    expect(head?.meta).toContainEqual({
      property: "og:description",
      content: SOCIAL_DESCRIPTION,
    });
    expect(head?.meta).toContainEqual({
      name: "twitter:description",
      content: SOCIAL_DESCRIPTION,
    });
  });
});
