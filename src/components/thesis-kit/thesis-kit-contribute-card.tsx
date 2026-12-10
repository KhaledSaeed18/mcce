import { TextLink } from "@/components/text-link";
import { Card, CardContent } from "@/components/ui/card";
import {
  THESIS_KIT_CONTRIBUTE_LINKS,
  THESIS_KIT_CONTRIBUTE_NOTE,
  THESIS_KIT_CONTRIBUTE_TITLE,
} from "@/config/thesis-kit";

export function ThesisKitContributeCard() {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-2">
        <h3 className="font-head text-sm">{THESIS_KIT_CONTRIBUTE_TITLE}</h3>
        <p className="text-muted-foreground text-sm">
          {THESIS_KIT_CONTRIBUTE_NOTE}
        </p>
        <ul className="flex flex-col gap-1 text-sm">
          {THESIS_KIT_CONTRIBUTE_LINKS.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href}>{link.label}</TextLink>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
