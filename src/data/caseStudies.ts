// vite.config.ts also reads this file, so it must not import images or use the "@" alias.

export interface CaseStudy {
  /** The page is served at /work/<slug>. */
  slug: string;
  /** Matches a featured project's title. */
  project: string;
  tagline: string;
  /** Shown in search results and link previews. */
  description: string;
  sections: { title: string; paragraphs: string[]; link?: { text: string; href: string } }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "ps5-themes",
    project: "PS5 Themes",
    tagline: "Customising a console without modifying its system files",
    description:
      "How I built a PS5 theme manager that never writes to the console's system files, and tracked down a race that stopped it waking from rest mode.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Early PS5 theme tools wrote to the console's system files, where one bad write could leave it unable to start.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "A plugin written in C, with a browser-based manager and a native PS5 app. It changes backgrounds, icons, fonts, sounds and music on jailbroken consoles.",
        ],
      },
      {
        title: "The key decision",
        paragraphs: [
          "The plugin never writes to the system. It mounts read-only folders over the originals, so removing a theme just means unmounting them.",
          "The cost is that each overlay needs a full copy of its folder, and some changes only appear after rest mode.",
        ],
      },
      {
        title: "The hardest part",
        paragraphs: [
          "Sometimes the console wouldn't wake from rest mode. Kernel logs pointed to a race: the home screen could close in about 100 ms, while removing around 100 icon overlays could take longer. If the system got there first, its cleanup could reach real folders.",
          "Making the removal faster wasn't enough. I found an earlier shutdown signal and used that instead. In the first test, it arrived 7 seconds before the home screen closed, and the icons were out in 123 ms.",
        ],
      },
      {
        title: "The result",
        paragraphs: [
          "More than 50 GitHub stars and about 5,000 release downloads. The 93 end-to-end tests run on every push, and each problem found on a console gets its own test.",
          "Another open-source PS5 theme manager, ProsperoThemes, ported the project's ATRAC9 audio encoder to C# for its home music feature, and credits it.",
        ],
        link: { text: "See the credit in ProsperoThemes", href: "https://github.com/Darkatek7/ProsperoThemes#license" },
      },
      {
        title: "What's still open",
        paragraphs: [
          "It has been tested on one firmware version, and the rest-mode fix needs confirming on more consoles.",
        ],
      },
    ],
  },
  {
    slug: "hr-onboarding",
    project: "HR Onboarding",
    tagline: "One set of access rules for two apps",
    description:
      "How I built a proof-of-concept HR platform with a desktop workspace and a phone app that share one backend, with access rules enforced in the database.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "HR records are sensitive, and people use them in different ways. Managers need a dense desktop workspace, while employees need a quick phone app. Both must follow the same access rules.",
        ],
      },
      {
        title: "What I built",
        paragraphs: [
          "A proof of concept with a Next.js desktop app and an Expo mobile app that share one TypeScript package and one Supabase backend. They cover onboarding, training, documents, pay records and Australian employment record-keeping.",
        ],
      },
      {
        title: "The key decision",
        paragraphs: [
          "I put the security boundary in the database. All 40 tables use row-level security, so a request that skips the interface still meets the same rules. The checks in the apps are only there to make them easier to use.",
        ],
      },
      {
        title: "The hardest part",
        paragraphs: [
          "Row-level security controls which rows someone can change, but not which columns. A policy meant to let employees update their training progress also let them mark their own required training as verified. I added a database trigger that protects every other field.",
          "Login limits had a similar gap. My first version ran in the web app, so it didn't cover the phone app. I moved it into the authentication service, where every password attempt passes through it.",
        ],
      },
      {
        title: "The result",
        paragraphs: [
          "An end-to-end suite of 628 assertions runs against a real database, including attempts to read another company's data and use tampered tokens.",
        ],
      },
      {
        title: "What I'd do next",
        paragraphs: ["Add multi-factor authentication, the largest remaining security gap."],
      },
    ],
  },
];
