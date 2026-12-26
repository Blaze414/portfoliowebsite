import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import defaults from "tailwindcss/defaultTheme";
import tailwind from "../../tailwind.config";

const css = readFileSync("src/index.css", "utf8");
const tokens = readFileSync("DESIGN.md", "utf8").split("\n---\n")[0];

/** One top-level group of simple `name: value` tokens from DESIGN.md. */
const group = (name: string) => {
  const block = tokens.match(new RegExp(`^${name}:\\n((?: .*\\n)+)`, "m"))![1];
  return Object.fromEntries([...block.matchAll(/^ {2}"?([\w.-]+)"?: "?([^"\n]+)"?$/gm)].map((m) => [m[1], m[2]]));
};

const cssVar = (name: string, from = css) => from.match(new RegExp(`--${name}: ([^;]+);`))![1];
const px = (rem: string) => `${parseFloat(rem) * 16}px`;

const hex = (hsl: string) => {
  const [h, s, l] = hsl.split(" ").map(parseFloat);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const c = l / 100 - (s / 100) * Math.min(l / 100, 1 - l / 100) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(c * 255).toString(16).padStart(2, "0");
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
};

describe("DESIGN.md matches the live styles", () => {
  it("has the same colours", () => {
    const names = {
      primary: "primary",
      "on-primary": "primary-foreground",
      background: "background",
      "on-background": "foreground",
      surface: "card",
      "on-surface": "card-foreground",
      "on-surface-variant": "muted-foreground",
      outline: "border",
    };
    const dark = css.slice(css.indexOf(".dark {"));
    const expected = Object.entries(group("colors")).map(([token]) => {
      const variable = names[token.replace("light-", "") as keyof typeof names];
      return [token, hex(cssVar(variable, token.startsWith("light-") ? css : dark))];
    });
    expect(group("colors")).toEqual(Object.fromEntries(expected));
  });

  it("has the same sizes", () => {
    const { gutter, column, control, section, grid, "section-compact": compact } = group("spacing");
    expect({ gutter, column, control, compact, section, grid }).toEqual({
      gutter: px(cssVar("gutter")),
      column: px(cssVar("column")),
      control: px(cssVar("control")),
      compact: px(cssVar("section")),
      section: px(cssVar("section", css.slice(css.indexOf("@media (min-width: 48rem)")))),
      grid: css.match(/background-size: (\S+)/)![1],
    });
    expect(group("rounded").sm).toBe(px(cssVar("radius")));
    expect(new Set(Object.values(tailwind.theme.extend.borderRadius))).toEqual(new Set(["var(--radius)"]));
  });
});

describe("heading classes", () => {
  it.each(["page", "section", "statement", "group", "subgroup"])("type-%s has the size in DESIGN.md", (role) => {
    const classes = css.match(new RegExp(`\\.type-${role} \\{\\s*@apply ([^;]+);`))![1];
    const size = classes.match(/text-\d?xl/g)!.at(-1)!.replace("text-", "") as keyof typeof defaults.fontSize;
    expect(tokens).toMatch(new RegExp(`^  ${role}:\\n.*\\n    fontSize: ${px(defaults.fontSize[size][0])}$`, "m"));
  });

  it("type-tech has the size in DESIGN.md", () => {
    const size = css.match(/\.type-tech \{[^}]*font-size: ([^;]+);/)![1];
    expect(tokens).toMatch(new RegExp(`^  tech:\\n.*\\n    fontSize: ${px(size)}$`, "m"));
  });
});

describe("pages stay inside the design system", () => {
  const files = ["src/components", "src/pages"].flatMap((dir) =>
    readdirSync(dir).filter((f) => f.endsWith(".tsx")).map((f) => `${dir}/${f}`)
  );
  const steps = new Set(["0", "px", "auto", ...Object.keys(group("spacing")).filter((k) => /^\d/.test(k))]);

  it.each(files)("%s", (file) => {
    const code = readFileSync(file, "utf8");
    const oneOffs = code.match(/\b(?:text|rounded|leading|tracking)-\[[^\]]+\]|\bborderRadius\b|-\[#[0-9a-f]+\]|\bduration-(?!200\b)\d+/gi) ?? [];
    // Negative margins are optical corrections, so they are not matched.
    const spacing = [...code.matchAll(/(?<=[\s"'`:])(?:[pm][xytrbl]?|gap(?:-[xy])?|space-[xy])-(\[[^\]]+\]|[\w.]+)(?=[\s"'`])/g)];
    expect([...oneOffs, ...spacing.filter((m) => !steps.has(m[1])).map((m) => m[0])]).toEqual([]);
  });
});
