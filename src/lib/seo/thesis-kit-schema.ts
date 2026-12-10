import {
  THESIS_KIT_AUTHOR,
  THESIS_KIT_HERO,
  THESIS_KIT_NAME,
  THESIS_KIT_PUBLISHER,
  THESIS_KIT_PUBLISHER_URL,
  THESIS_KIT_REPO_URL,
  THESIS_KIT_SCHEMA,
} from "@/config/thesis-kit";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

const SPDX_LICENSE_URL = "https://spdx.org/licenses/";

export function buildThesisKitSchema(kit: ThesisKitData, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    applicationCategory: THESIS_KIT_SCHEMA.applicationCategory,
    author: { "@type": "Person", name: THESIS_KIT_AUTHOR },
    datePublished: kit.release.publishedAt,
    description: THESIS_KIT_HERO.description,
    downloadUrl: kit.release.url,
    installUrl: `${url}#install`,
    isBasedOn: {
      "@type": "SoftwareSourceCode",
      codeRepository: THESIS_KIT_REPO_URL,
      license: `${SPDX_LICENSE_URL}${kit.license}.html`,
    },
    license: `${SPDX_LICENSE_URL}${kit.license}.html`,
    name: THESIS_KIT_NAME,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    operatingSystem: THESIS_KIT_SCHEMA.operatingSystem,
    publisher: {
      "@type": "Organization",
      name: THESIS_KIT_PUBLISHER,
      url: THESIS_KIT_PUBLISHER_URL,
    },
    softwareVersion: kit.version,
    url,
  };
}
