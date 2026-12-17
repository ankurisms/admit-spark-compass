const SITE_URL = "https://nailadmits.com";

const DEFAULT_OG_IMAGE = `${SITE_URL}/images/ankur-bhatia.jpg`;

export const DEFAULT_DESCRIPTION =
  "One-to-one admissions consulting, application reviews, interview preparation, and free GMAT diagnostics with Ankur Bhatia.";

export function pageHead(title: string, description: string, path: string) {
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },

      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:site_name", content: "NailAdmits" },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      {
        property: "og:image:alt",
        content: "NailAdmits - MBA Admissions Consulting",
      },

      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
}
