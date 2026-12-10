import type { ReactNode } from "react";

interface ThesisKitInstallStepProps {
  children: ReactNode;
  title: string;
}

export function ThesisKitInstallStep({
  children,
  title,
}: ThesisKitInstallStepProps) {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="font-head text-base">{title}</h3>
      {children}
    </div>
  );
}
