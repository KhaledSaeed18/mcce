import { createFileRoute } from "@tanstack/react-router";
import { ThesisKitPage } from "@/components/thesis-kit/thesis-kit-page";
import { buildThesisKitHead } from "@/lib/seo/thesis-head";
import { readThesisKit } from "@/lib/thesis-kit/read";

export const Route = createFileRoute("/thesis/kit")({
  component: ThesisKitRoute,
  head: buildThesisKitHead,
  loader: readThesisKit,
});

function ThesisKitRoute() {
  return <ThesisKitPage kit={Route.useLoaderData()} />;
}
