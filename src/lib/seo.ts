const SITE_URL = "https://nailadmits.com";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-default.png`;

export const SOCIAL_DESCRIPTION =
  "Admissions consulting for top global schools. Free diagnostic GMAT tests and quick profile evaluation.";

export const DEFAULT_DESCRIPTION =
  "One-to-one admissions consulting, application reviews, interview preparation, and free GMAT diagnostics with Ankur Bhatia.";

export function pageHead(
  title: string,
  description: string,
  path: string,
  options: { socialDescription?: string } = {},
) {
  const canonicalUrl = `${SITE_URL}${path}`;
  const socialDescription = options.socialDescription ?? description;

  return {
    meta: [
      { title },
      { name: "description", content: description },

      { property: "og:title", content: title },
      { property: "og:description", content: socialDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:site_name", content: "NailAdmits" },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "NailAdmits banner featuring Ankur Bhatia and the tagline “Nail the story. Win the admit.”",
      },

      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: socialDescription },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
}
