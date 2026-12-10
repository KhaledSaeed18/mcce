import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ThesisSectionBar } from "@/components/thesis/thesis-section-bar";

export const Route = createFileRoute("/thesis")({
  component: ThesisLayout,
});

function ThesisLayout() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 p-4 py-8 sm:p-6 sm:py-14">
      <ThesisSectionBar />
      <Outlet />
    </main>
  );
}
