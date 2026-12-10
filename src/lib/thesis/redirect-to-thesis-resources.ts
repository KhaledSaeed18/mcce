import { redirect } from "@tanstack/react-router";
import { THESIS_RESOURCES_PATH } from "@/config/thesis";

/**
 * The page lived at /resources/thesis until the thesis got its own section.
 * The raw query is carried over so filters and tracking parameters survive;
 * the fragment never reaches the server, and browsers keep it on their own.
 */
export function redirectToThesisResources(searchStr: string): never {
  throw redirect({
    href: `${THESIS_RESOURCES_PATH}${searchStr}`,
    statusCode: 301,
  });
}
