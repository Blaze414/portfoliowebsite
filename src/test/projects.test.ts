import { describe, expect, it } from "vitest";
import { caseStudies } from "@/data/caseStudies";
import { featuredProjects, projectGroups } from "@/data/projects";

const all = [...featuredProjects, ...projectGroups.flatMap((g) => g.projects)];

describe("project data", () => {
  it("has unique titles", () => {
    expect(new Set(all.map((p) => p.title)).size).toBe(all.length);
  });

  it("has a featured project for every case study", () => {
    const titles = featuredProjects.map((p) => p.title);
    expect(caseStudies.filter((c) => !titles.includes(c.project))).toEqual([]);
  });

  it("only links over https", () => {
    const urls = all.flatMap((p) => [p.github, p.site?.url]).filter(Boolean);
    expect(urls.filter((u) => new URL(u!).protocol !== "https:")).toEqual([]);
  });
});
