import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import App from "@/App";
import ResumePreview from "@/components/ResumePreview";

const broken = vi.hoisted(() => () => {
  throw new Error("broken on purpose");
});
vi.mock("@/components/ResumeViewer", () => ({ default: broken }));
vi.mock("@/components/CustomCursor.tsx", () => ({ default: broken }));
vi.mock("@/pages/Index.tsx", () => ({ default: broken }));

afterEach(() => vi.restoreAllMocks());

it("keeps the résumé links when the preview breaks", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  render(<ResumePreview className="">Résumé</ResumePreview>);
  fireEvent.click(screen.getByText("Résumé"));
  expect(await screen.findByText(/preview could not load/)).toBeInTheDocument();
  expect(screen.getByText("Download")).toBeInTheDocument();
});

it("shows a message instead of a blank page", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  render(<App />, { wrapper: MemoryRouter });
  expect(screen.getByText("This page didn't load")).toBeInTheDocument();
});

it("shows the page when only the decoration breaks", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  render(<MemoryRouter initialEntries={["/work/ps5-themes"]}><App /></MemoryRouter>);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("PS5 Themes");
});
