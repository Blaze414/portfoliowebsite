import { useEffect, useRef, useState } from "react";
import { IconCheck, IconCopy } from "@tabler/icons-react";

const CopyEmail = ({ email }: { email: string }) => {
  const [result, setResult] = useState<"Copied" | "Copy failed">();
  // VoiceOver skips a message identical to the last one, so every other message ends in a silent space.
  const [presses, setPresses] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let next: typeof result = "Copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      next = "Copy failed";
    }
    clearTimeout(timer.current);
    setResult(next);
    setPresses((n) => n + 1);
    timer.current = setTimeout(() => setResult(undefined), 2000);
  };

  const copied = result === "Copied";
  const icon = "col-start-1 row-start-1 transition duration-200 motion-reduce:scale-100";
  return (
    <span className="relative flex shrink-0">
      <button type="button" onClick={copy} aria-label="Copy email address" className="btn-line !px-4">
        <span className="grid">
          <IconCopy aria-hidden="true" className={`${icon} ${copied ? "scale-50 opacity-0" : ""}`} />
          <IconCheck aria-hidden="true" className={`${icon} text-primary ${copied ? "" : "scale-50 opacity-0"}`} />
        </span>
      </button>
      <span
        role="status"
        className={`pointer-events-none absolute bottom-full right-0 mb-2 max-[16rem]:static max-[16rem]:mb-0 max-[16rem]:ml-4 max-[16rem]:self-center whitespace-nowrap text-sm text-foreground transition-opacity duration-200 ${
          result ? "opacity-100" : "opacity-0"
        }`}
      >
        {result && result + (presses % 2 ? "" : "\u00A0")}
      </span>
    </span>
  );
};

export default CopyEmail;
