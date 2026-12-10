import { createFileRoute } from "@tanstack/react-router";
import { redirectToThesisResources } from "@/lib/thesis/redirect-to-thesis-resources";

export const Route = createFileRoute("/resources/thesis")({
  beforeLoad: ({ location }) => redirectToThesisResources(location.searchStr),
});
