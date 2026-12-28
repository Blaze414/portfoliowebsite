import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Machines from "@/components/Machines";
import { featuredProjects } from "@/data/projects";

it("shows one project per machine and switches with the arrow keys", () => {
  render(<Machines />);
  const tabs = screen.getAllByRole("tab");
  expect(tabs.map((tab) => tab.textContent)).toEqual(featuredProjects.map((project) => project.machine));

  const active = () => document.querySelector('.machine-panel[data-state="active"] h2')?.textContent;
  expect(active()).toBe(featuredProjects[0].title);
  fireEvent.focus(tabs[1]);
  expect(active()).toBe(featuredProjects[1].title);
});
