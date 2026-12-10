import { JsonLd } from "@/components/seo/json-ld";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { THESIS_KIT_FAQ, THESIS_KIT_SCHEMA } from "@/config/thesis-kit";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";
import { THESIS_GUIDE_URL, THESIS_KIT_URL } from "@/lib/seo/thesis-head";
import { buildThesisKitSchema } from "@/lib/seo/thesis-kit-schema";
import type { ThesisKitData } from "@/lib/thesis-kit/types";

interface ThesisKitJsonLdProps {
  kit: ThesisKitData;
}

export function ThesisKitJsonLd({ kit }: ThesisKitJsonLdProps) {
  return (
    <>
      <JsonLd data={buildThesisKitSchema(kit, THESIS_KIT_URL)} />
      <JsonLd data={buildFaqSchema(THESIS_KIT_FAQ)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: SITE_NAME, url: SITE_URL },
          { name: "Thesis", url: THESIS_GUIDE_URL },
          { name: THESIS_KIT_SCHEMA.breadcrumb, url: THESIS_KIT_URL },
        ])}
      />
    </>
  );
}
