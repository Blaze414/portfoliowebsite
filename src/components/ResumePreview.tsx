import { Download, ExternalLink } from "lucide-react";
import { lazy, Suspense, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const RESUME = "/Al-Zadid-Yusuf-Resume.pdf";

const Message = ({ children }: { children: ReactNode }) => (
  <p role="status" className="grid h-full place-items-center p-6 text-center text-muted-foreground">
    {children}
  </p>
);

const failed = <Message>The preview could not load. Use Download or Open file instead.</Message>;

const ResumeViewer = lazy(() => import("./ResumeViewer").catch(() => ({ default: () => failed })));

const action =
  "inline-flex items-center gap-2 px-3 py-2.5 border border-border rounded-sm text-sm font-medium hover:border-primary hover:text-primary transition-colors duration-200";

/** A normal link to the PDF that opens a preview on a plain click, so new-tab clicks still work. */
const ResumePreview = ({ className, children }: { className: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);

  const preview = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(true);
  };

  /** The viewer has no link-target option, so set it as the link is clicked. Email links stay as they are. */
  const openInNewTab = (event: MouseEvent) => {
    const target = (event.target as Element).closest<HTMLAnchorElement>('a[href^="http"]');
    if (!target) return;
    target.target = "_blank";
    target.rel = "noopener noreferrer";
  };

  return (
    <>
      <a ref={link} href={RESUME} onClick={preview} aria-haspopup="dialog" className={className}>
        {children}
      </a>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            link.current?.focus({ preventScroll: true });
          }}
          className="flex h-[100dvh] max-w-4xl flex-col gap-0 p-0 sm:h-[92dvh] sm:rounded-sm [&>button]:right-2 [&>button]:top-3 [&>button]:p-3"
        >
          <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-border py-3 pl-4 pr-14 sm:pl-6">
            <DialogTitle className="mr-auto font-display text-2xl font-bold">Résumé</DialogTitle>
            <DialogDescription className="sr-only">Preview of Al Zadid Yusuf's résumé</DialogDescription>
            <a href={RESUME} download className={action}>
              <Download className="w-4 h-4" aria-hidden="true" />
              Download
            </a>
            <a href={RESUME} target="_blank" rel="noopener noreferrer" className={action}>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Open file
            </a>
          </header>
          <div className="min-h-0 flex-1" onClickCapture={openInNewTab}>
            <Suspense fallback={<Message>Opening preview…</Message>}>
              <ResumeViewer url={RESUME} fallback={failed} />
            </Suspense>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ResumePreview;
