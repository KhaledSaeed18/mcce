import { Link } from "@tanstack/react-router";
import { ArrowRightIcon, MonitorIcon } from "lucide-react";
import { EditorPreview } from "@/components/marketing/editor-preview";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EDITOR_PATH } from "@/config/pdf-editor";
import { useEditorViewport } from "@/hooks/use-editor-viewport";

export function EditorFeatureTile() {
  const canEdit = useEditorViewport();
  return (
    <Card>
      <CardContent
        className="grid scroll-mt-28 grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 sm:gap-x-5 sm:px-6 lg:grid-cols-[auto_1fr_auto]"
        id="pdf-editor"
      >
        <EditorPreview />
        <h3 className="font-head text-lg sm:text-xl lg:self-end">
          Mark up any PDF
        </h3>
        <p className="text-muted-foreground col-span-2 max-w-xl text-sm leading-relaxed sm:col-span-1 sm:col-start-2 lg:self-start">
          Add notes and reorder pages in your browser, then save a copy.
        </p>
        <div className="col-span-2 sm:col-span-1 sm:col-start-2 lg:col-start-3 lg:row-span-2 lg:row-start-1">
          {canEdit ? (
            <Button
              className="min-h-11 text-sm"
              nativeButton={false}
              render={<Link to={EDITOR_PATH} />}
            >
              Open the editor <ArrowRightIcon aria-hidden="true" />
            </Button>
          ) : (
            <span className="inline-flex items-center gap-2 text-xs font-bold">
              <MonitorIcon aria-hidden="true" className="size-4" />
              Available on desktop
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
