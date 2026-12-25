import FileViewer from "@file-viewer/react";
import pdfRenderer from "@file-viewer/renderer-pdf";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { useTheme } from "next-themes";
import { useMemo, useState, type ReactNode } from "react";

const ResumeViewer = ({ url, fallback }: { url: string; fallback: ReactNode }) => {
  const [failed, setFailed] = useState(false);
  const { resolvedTheme } = useTheme();
  const options = useMemo(
    () => ({
      renderers: [pdfRenderer],
      rendererMode: "replace" as const,
      theme: resolvedTheme === "light" ? ("light" as const) : ("dark" as const),
      locale: "en-US" as const,
      // The dialog's scroll lock blocks scrolling inside a shadow root, and the scroll bar is styled in index.css.
      styleIsolation: "none" as const,
      toolbar: false,
      // shortcut: the résumé embeds its fonts, so no CJK, cMap or WASM files are hosted; add them before previewing other PDFs
      pdf: { workerUrl, navigation: false, cjkFontFallback: false },
    }),
    [resolvedTheme],
  );

  if (failed) return fallback;
  return (
    <FileViewer
      className="h-full w-full"
      url={url}
      filename="Al-Zadid-Yusuf-Resume.pdf"
      type="pdf"
      onStateChange={(state) => state.error && setFailed(true)}
      options={options}
    />
  );
};

export default ResumeViewer;
