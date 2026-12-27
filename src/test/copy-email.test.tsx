import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import CopyEmail from "@/components/CopyEmail";

afterEach(() => vi.unstubAllGlobals());

it.each([
  ["Copied", () => Promise.resolve()],
  ["Copy failed", () => Promise.reject(new Error("denied"))],
])("says %s", async (message, write) => {
  const writeText = vi.fn(write);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  render(<CopyEmail email="a@b.c" />);
  fireEvent.click(screen.getByRole("button", { name: "Copy email address" }));
  expect(await screen.findByText(message)).toBeInTheDocument();
  expect(writeText).toHaveBeenCalledWith("a@b.c");
});
