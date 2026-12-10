interface PageImage {
  alt: string;
  url: string;
}

interface PageMetaInput {
  description: string;
  /** Replaces the site's social image; the root route's size tags still apply. */
  image?: PageImage;
  robots?: string;
  title: string;
  url: string;
}

/** Full head meta array for a route: title, description, and matching Open Graph / Twitter tags. */
export function buildPageMeta({
  description,
  image,
  robots,
  title,
  url,
}: PageMetaInput) {
  const meta = [
    { title },
    { content: description, name: "description" },
    { content: title, property: "og:title" },
    { content: description, property: "og:description" },
    { content: url, property: "og:url" },
    { content: title, name: "twitter:title" },
    { content: description, name: "twitter:description" },
  ];

  if (image) {
    meta.push(
      { content: image.url, property: "og:image" },
      { content: image.alt, property: "og:image:alt" },
      { content: image.url, name: "twitter:image" },
      { content: image.alt, name: "twitter:image:alt" }
    );
  }

  if (robots) {
    meta.push({ content: robots, name: "robots" });
  }

  return meta;
}
