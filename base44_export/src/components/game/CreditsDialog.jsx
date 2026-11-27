import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CREDITS } from "@/game/data/credits.js";
import { t } from "@/game/data/localization.js";

/* The title screen's credits: who made it, the engine's licence, and the full MIT text. */
export default function CreditsDialog({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading">{t("credits.title")}</DialogTitle>
          <DialogDescription>{CREDITS.made}</DialogDescription>
        </DialogHeader>
        <div className="space-y-1 text-sm">
          <p className="font-medium">{CREDITS.engine}</p>
          <p className="text-muted-foreground">{CREDITS.original}</p>
        </div>
        <pre className="max-h-52 overflow-auto whitespace-pre-wrap rounded-md border border-border bg-muted/40 p-3 text-[10px] leading-relaxed text-muted-foreground">
          {CREDITS.license}
        </pre>
        <DialogClose asChild>
          <Button variant="outline" className="w-full">
            {t("credits.close")}
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}